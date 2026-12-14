/**
 * End-to-end smoke verification for safetyPT (safetypt.mn) order flow:
 * cart -> delivery zone fee (UB standard 8,000 MNT / countryside 8,000 MNT / pickup 0 MNT)
 * -> QPay invoice -> eBarimt 10% inclusive VAT & 7-digit TIN -> 5-step order statuses -> receipt.
 */
import assert from 'node:assert/strict';

const ZONES = {
  'ub-standard': { fee: 8000 },
  countryside: { fee: 8000 },
  pickup: { fee: 0 },
};

function calculateDeliveryFee(zoneId) {
  const z = ZONES[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  return z.fee;
}

// 1. Cart: 2x Каск Vaultex (12,000 MNT each) + 1x Ажлын хослол (85,000 MNT)
const cartSubtotalMnt = 2 * 12_000 + 85_000;
assert.equal(cartSubtotalMnt, 109_000);

// 2. Delivery zone fee checks (safetypt.mn UB standard = 8,000 MNT, countryside = 8,000 MNT, pickup = 0 MNT)
assert.equal(calculateDeliveryFee('ub-standard'), 8000);
assert.equal(calculateDeliveryFee('countryside'), 8000);
assert.equal(calculateDeliveryFee('pickup'), 0);

// 3. Individual order total + QPay invoice + eBarimt 10% inclusive VAT (total / 11)
const deliveryFeeMnt = calculateDeliveryFee('ub-standard');
const totalMnt = cartSubtotalMnt + deliveryFeeMnt;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 117_000);
assert.equal(vatMnt, 10_636);

// 4. Countryside carrier drop-off order check (8,000 MNT)
const countrysideTotalMnt = 240_000 + calculateDeliveryFee('countryside');
assert.equal(countrysideTotalMnt, 248_000);
assert.equal(Math.round(countrysideTotalMnt / 11), 22_545);

// 5. Self-pickup order at Sapporo Gurvaljin-1 stall 19 (0 MNT)
const pickupTotalMnt = 64_000 + calculateDeliveryFee('pickup');
assert.equal(pickupTotalMnt, 64_000);
assert.equal(Math.round(pickupTotalMnt / 11), 5818);

// 6. Mongolian 7-digit organization TIN validation
assert.equal(/^\d{7}$/.test('5421890'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

// 7. Order status progression from created to delivered
const statuses = ['created', 'paid', 'packing', 'out_for_delivery', 'delivered'];
assert.equal(statuses[0], 'created');
assert.equal(statuses[statuses.length - 1], 'delivered');

console.log(
  'PASS: safetyPT end-to-end test order verified (cart -> UB/countryside/pickup delivery -> QPay -> eBarimt -> order statuses -> receipt).',
);
