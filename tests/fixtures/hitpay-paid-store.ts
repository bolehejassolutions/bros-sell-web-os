import { fixtureUsers } from './session.ts';

export const catalogueProductId = 'a2cfb307-366d-4ebc-9ff4-68b6c718e7d6';
export const storeVariationId = 'a2cfb307-df19-4a44-91ea-1a5ac1b64dc1';
export const manualEntitlementId = '55555555-5555-4555-8555-555555555555';

// Reconstructed from the verified capture's normalized fields. All purchase,
// merchant and buyer identifiers are fixtures. The variation ID is commercial
// catalogue data. Tests sign this body with a fixture salt.
export const capturedStoreCharge = {
  id: 'fixture-paid-charge',
  order_id: 'fixture-paid-order',
  status: 'succeeded',
  business_id: 'fixture-business',
  amount: 100,
  currency: 'myr',
  customer: { email: fixtureUsers.paid.email, phone_number: 'fixture-phone' },
  order: {
    id: 'fixture-paid-order',
    business_id: 'fixture-business',
    status: 'completed',
    payment_status: 'paid',
    amount: 100,
    currency: 'myr',
    customer: { email: fixtureUsers.paid.email },
    line_items: [{ item_type: 'product', related_id: storeVariationId, quantity: 1 }],
  },
};
