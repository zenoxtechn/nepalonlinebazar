import { CONFIG } from "@/global-config";

// wa.me takes the number with its country code and digits only.
// Without a phone, the configured WhatsApp number is used.
export function whatsappLink(message, phone) {
  let number = String(phone || CONFIG.whatsappNumber).replace(/\D/g, "");
  // Site settings often hold a local Nepali mobile number, without 977
  if (/^9\d{9}$/.test(number)) number = `977${number}`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
