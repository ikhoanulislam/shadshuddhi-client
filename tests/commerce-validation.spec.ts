import { test, expect } from "@playwright/test";

import {
  normalizePhone,
  isValidPhone,
  isValidQuantity,
  validateDelivery
} from "../src/lib/commerce-validation";

test("Bangladesh phone normalization", () => {
  expect(normalizePhone("01712345678"))
    .toBe("01712345678");

  expect(normalizePhone("+8801712345678"))
    .toBe("01712345678");

  expect(normalizePhone("০১৭১২৩৪৫৬৭৮"))
    .toBe("01712345678");
});

test("Invalid phone numbers are rejected", () => {
  expect(isValidPhone("123")).toBe(false);
  expect(isValidPhone("01112345678")).toBe(false);
  expect(isValidPhone("01712345678")).toBe(true);
});

test("Quantity boundaries are validated", () => {
  expect(isValidQuantity(1)).toBe(true);
  expect(isValidQuantity(20)).toBe(true);
  expect(isValidQuantity(0)).toBe(false);
  expect(isValidQuantity(21)).toBe(false);
  expect(isValidQuantity(1.5)).toBe(false);
  expect(isValidQuantity(NaN)).toBe(false);
});

test("Delivery validation accepts complete details", () => {
  const result = validateDelivery({
    name: "Demo Customer",
    phone: "01712345678",
    district: "Dhaka",
    upazila: "Demo Area",
    address: "Demo delivery address"
  }, ["Dhaka"]);

  expect(result.valid).toBe(true);
});

test("Delivery validation rejects incomplete details", () => {
  const result = validateDelivery({
    name: "",
    phone: "123",
    district: "",
    upazila: "",
    address: ""
  }, ["Dhaka"]);

  expect(result.valid).toBe(false);
  expect(Object.keys(result.errors)).toHaveLength(5);
});