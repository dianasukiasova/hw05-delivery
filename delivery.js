// delivery.js - მიტანის საფასურის გამომთვლელი პროგრამა.
// Rules: მიტანა უფასოა წევრებისთვის (isMember) ან 50-იანი და მეტი შეკვეთისთვის. სხვა შემთხვევაში: 3 + 0.5 ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
let deliveryFee = baseFee + distanceKm * perKmFee;

// decision
let statusText;

if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
  statusText = 'მიტანა უფასოა';
} else {
  statusText = `მიტანის საფასურია ${deliveryFee} ლარი`;
}

const finalTotal = orderTotal + deliveryFee;

// result
const message = `შეკვეთის ჯამი: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ — ${statusText} (სულ გადასახდელი: ${finalTotal} ლარი).`;
console.log(message);