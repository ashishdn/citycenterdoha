import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterDirectory,
  validateContactForm,
  formatFloorLabel,
  createTicketReference,
  getMallOpenStatus,
} from './directory';
import { DIRECTORY_ITEMS } from '../data/mallData';

test('filterDirectory filters by category, floor, and bilingual search query', () => {
  const all = filterDirectory(DIRECTORY_ITEMS, {
    query: '',
    category: 'all',
    floor: 'all',
  });
  assert.equal(all.length, DIRECTORY_ITEMS.length);

  const beautyLevel1 = filterDirectory(DIRECTORY_ITEMS, {
    query: '',
    category: 'beauty',
    floor: 'Level 1',
  });
  assert.ok(beautyLevel1.length >= 2);
  assert.ok(beautyLevel1.every((item) => item.category === 'beauty' && item.floor === 'Level 1'));

  const arabicMatch = filterDirectory(DIRECTORY_ITEMS, {
    query: 'سيفورا',
    category: 'all',
    floor: 'all',
  });
  assert.equal(arabicMatch.length, 1);
  assert.equal(arabicMatch[0].id, 'sephora');

  const noMatch = filterDirectory(DIRECTORY_ITEMS, {
    query: 'nonexistent-brand-xyz',
    category: 'all',
    floor: 'all',
  });
  assert.equal(noMatch.length, 0);
});

test('validateContactForm enforces required fields and returns localized errors', () => {
  const invalidEn = validateContactForm(
    {
      inquiryType: 'general',
      fullName: 'A',
      email: 'bad-email',
      phone: '123',
      message: 'short',
    },
    'en'
  );
  assert.equal(invalidEn.valid, false);
  assert.ok(invalidEn.errors.fullName);
  assert.ok(invalidEn.errors.email);
  assert.ok(invalidEn.errors.phone);
  assert.ok(invalidEn.errors.message);

  const invalidAr = validateContactForm(
    {
      inquiryType: 'leasing',
      fullName: '',
      email: '',
      phone: '',
      message: '',
    },
    'ar'
  );
  assert.equal(invalidAr.valid, false);
  assert.ok(invalidAr.errors.fullName?.includes('يرجى'));
  assert.equal(invalidAr.errors.phone, undefined);

  const valid = validateContactForm(
    {
      inquiryType: 'concierge',
      fullName: 'Tariq Al-Mansoor',
      email: 'tariq@doha.qa',
      phone: '+974 5512 3456',
      message: 'Requesting VIP valet and personal shopping assistance on Thursday.',
    },
    'en'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatFloorLabel, createTicketReference, and getMallOpenStatus return valid values', () => {
  assert.equal(formatFloorLabel('Level 2', 'en'), 'Level 2');
  assert.equal(formatFloorLabel('Level 2', 'ar'), 'الطابق الثاني');
  assert.match(createTicketReference(42), /^CCD-\d{4}$/);

  assert.equal(getMallOpenStatus(14, 1).isOpen, true);
  assert.equal(getMallOpenStatus(23, 1).isOpen, false);
  assert.equal(getMallOpenStatus(23, 4).isOpen, true);
  assert.equal(getMallOpenStatus(12, 5).isOpen, false);
  assert.equal(getMallOpenStatus(15, 5).isOpen, true);
});
