export type Language = 'en' | 'ar';

export type DirectoryCategory =
  | 'all'
  | 'fashion'
  | 'beauty'
  | 'department'
  | 'dining'
  | 'entertainment';

export type MallFloor = 'all' | 'Ground' | 'Level 1' | 'Level 2' | 'Level 3' | 'Level 4';

export interface DirectoryItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: Exclude<DirectoryCategory, 'all'>;
  categoryLabelEn: string;
  categoryLabelAr: string;
  floor: Exclude<MallFloor, 'all'>;
  wingEn: string;
  wingAr: string;
  parkingZone: string;
  hours: string;
  phone: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  featured?: boolean;
}

export interface DirectoryFilterState {
  query: string;
  category: DirectoryCategory;
  floor: MallFloor;
}

export interface ContactFormInput {
  inquiryType: 'general' | 'leasing' | 'concierge' | 'lost_found';
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterDirectory(
  items: DirectoryItem[],
  filter: DirectoryFilterState
): DirectoryItem[] {
  const normalizedQuery = filter.query.trim().toLowerCase();

  return items.filter((item) => {
    if (filter.category !== 'all' && item.category !== filter.category) {
      return false;
    }

    if (filter.floor !== 'all' && item.floor !== filter.floor) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.nameEn,
      item.nameAr,
      item.categoryLabelEn,
      item.categoryLabelAr,
      item.wingEn,
      item.wingAr,
      item.floor,
      item.descriptionEn,
      item.descriptionAr,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function validateContactForm(
  input: ContactFormInput,
  lang: Language = 'en'
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const isAr = lang === 'ar';

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = isAr
      ? 'يرجى إدخال الاسم الكامل (حرفين على الأقل).'
      : 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input.email.trim() || !emailRegex.test(input.email.trim())) {
    errors.email = isAr
      ? 'يرجى إدخال بريد إلكتروني صحيح.'
      : 'Please enter a valid email address.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (input.phone.trim() && digitsOnly.length < 7) {
    errors.phone = isAr
      ? 'يرجى إدخال رقم هاتف صحيح مكون من 7 أرقام على الأقل.'
      : 'Please provide a valid phone number (at least 7 digits).';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = isAr
      ? 'يرجى كتابة رسالتك بالتفصيل (10 أحرف على الأقل).'
      : 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatFloorLabel(floor: Exclude<MallFloor, 'all'>, lang: Language): string {
  if (lang === 'en') return floor;
  const map: Record<Exclude<MallFloor, 'all'>, string> = {
    Ground: 'الطابق الأرضي',
    'Level 1': 'الطابق الأول',
    'Level 2': 'الطابق الثاني',
    'Level 3': 'الطابق الثالث',
    'Level 4': 'الطابق الرابع',
  };
  return map[floor];
}

export function createTicketReference(seed = Date.now(), prefix = 'CCD'): string {
  const suffix = String(Math.abs(seed) % 10000).padStart(4, '0');
  return `${prefix}-${suffix}`;
}

export function getMallOpenStatus(
  dohaHour24: number,
  dayOfWeek: number // 0 = Sun, 5 = Fri, 6 = Sat
): {
  isOpen: boolean;
  todayHoursEn: string;
  todayHoursAr: string;
} {
  // Thu (4) & Sat (6): 10:00 AM - 12:00 AM
  if (dayOfWeek === 4 || dayOfWeek === 6) {
    return {
      isOpen: dohaHour24 >= 10 && dohaHour24 <= 23,
      todayHoursEn: '10:00 AM – 12:00 AM',
      todayHoursAr: '١٠:٠٠ صباحاً – ١٢:٠٠ منتصف الليل',
    };
  }

  // Fri (5): 10:00 AM - 11:00 AM, 1:00 PM - 12:00 AM
  if (dayOfWeek === 5) {
    const isOpen = (dohaHour24 >= 10 && dohaHour24 < 11) || (dohaHour24 >= 13 && dohaHour24 <= 23);
    return {
      isOpen,
      todayHoursEn: '10:00 – 11:00 AM · 1:00 PM – 12:00 AM',
      todayHoursAr: '١٠:٠٠ – ١١:٠٠ صباحاً · ١:٠٠ – ١٢:٠٠ منتصف الليل',
    };
  }

  // Sun (0) - Wed (3): 10:00 AM - 10:00 PM
  return {
    isOpen: dohaHour24 >= 10 && dohaHour24 < 22,
    todayHoursEn: '10:00 AM – 10:00 PM',
    todayHoursAr: '١٠:٠٠ صباحاً – ١٠:٠٠ مساءً',
  };
}
