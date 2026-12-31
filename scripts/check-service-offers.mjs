import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const customer = readFileSync("index.html", "utf8");
const admin = readFileSync("admin/index.html", "utf8");

const customerChecks = [
  ["active-offer guard", "function getServiceOfferActive(service)"],
  ["discounted standard-service price", "function getServiceBasePrice(service)"],
  ["offer markup with crossed-out original price", "function renderServiceOfferMarkup(service)"],
  ["offer markup used in service cards", "${renderServiceOfferMarkup(s)}"],
  ["offer price shown in service detail", "servicePriceIntro"],
  ["detail standard price uses active offer", "getServiceBasePrice(s)"],
  ["offer notice hidden for priced options", "selectedOffer.hidden=!!option||!getServiceOfferActive(s)"],
  ["offer fields retained in Firestore mapping", "offerDiscountPercent: Number.isFinite(Number(service.offerDiscountPercent))"],
  ["booking total parsed from selected displayed price", "selectedServiceValue.match(/₹\\s*([\\d,]+(?:\\.\\d{1,2})?)/)"],
  ["booking selection uses discounted base price", "const price=option?option.price:getServiceBasePrice(service)"],
  ["booking selection writes the displayed selected price", 'const value=option?service.name+" - "+option.name+" - ₹"+price:service.name+" - ₹"+price'],
  ["booking total is saved as the selected service price", "totalPrice:serviceTotal"],
  ["booking balance is calculated from the selected service price", "balanceDue:Math.max(0,serviceTotal-advanceAmount)"],
];
for (const [label, needle] of customerChecks) {
  assert.ok(customer.includes(needle), `Customer Preview missing ${label}`);
}

const adminChecks = [
  ["offer toggle", 'id="serviceOfferEnabled"'],
  ["original price field", 'id="serviceOfferOriginalPrice"'],
  ["offer price field", 'id="serviceOfferPrice"'],
  ["discount auto-calculation", "(original-offer)/original*100"],
  ["discount calculation on save", "(offerOriginalPrice - offerPrice) / offerOriginalPrice * 100"],
  ["offer price validation", "offerPrice >= offerOriginalPrice"],
  ["edit restores saved offer toggle and prices", 'checked = item.offerEnabled === true'],
  ["edit restores saved original offer price", 'serviceOfferOriginalPrice").value = item.offerOriginalPrice ?? ""'],
  ["edit restores saved discounted offer price", 'serviceOfferPrice").value = item.offerPrice ?? ""'],
  ["cancel or new-service reset clears only the form offer fields", 'document.getElementById("serviceOfferEnabled").checked = false'],
  ["edit recalculates displayed discount", "updateServiceOfferDiscount();"],
  ["disabled offer retains saved values", "Number(old?.offerOriginalPrice) || 0"],
  ["regular price follows offer original price", "price: offerEnabled ? offerOriginalPrice : price"],
  ["Firestore offer persistence", "offerEnabled, offerOriginalPrice, offerPrice, offerDiscountPercent"],
];
for (const [label, needle] of adminChecks) {
  assert.ok(admin.includes(needle), `Admin Preview missing ${label}`);
}

console.log("Per-service offer UI, pricing, edit, persistence, and booking integration checks passed.");
