import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const customer = readFileSync("index.html", "utf8");
const admin = readFileSync("admin/index.html", "utf8");

const customerChecks = [
  ["active-offer guard", "function getServiceOfferActive(service)"],
  ["discounted base price", "function getServiceBasePrice(service)"],
  ["offer display markup", "function renderServiceOfferMarkup(service)"],
  ["offer fields in Firestore mapping", "offerOriginalPrice"],
  ["booking total parsed from selected price", "selectedServiceValue.match(/₹\\s*([\\d,]+(?:\\.\\d{1,2})?)/)"],
];
for (const [label, needle] of customerChecks) {
  assert.ok(customer.includes(needle), `Customer Preview missing ${label}`);
}

const adminChecks = [
  ["offer toggle", 'id="serviceOfferEnabled"'],
  ["original price field", 'id="serviceOfferOriginalPrice"'],
  ["offer price field", 'id="serviceOfferPrice"'],
  ["discount calculation", "(offerOriginalPrice - offerPrice) / offerOriginalPrice * 100"],
  ["offer validation", "offerPrice >= offerOriginalPrice"],
  ["Firestore offer persistence", "offerEnabled, offerOriginalPrice, offerPrice, offerDiscountPercent"],
];
for (const [label, needle] of adminChecks) {
  assert.ok(admin.includes(needle), `Admin Preview missing ${label}`);
}

console.log("Per-service offer integration checks passed.");
