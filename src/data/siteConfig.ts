export const SITE_CONFIG = {
  brandName: "KT Food's Mamta Brand",
  brandNameHi: 'केटी फूड्स ममता ब्रांड',
  companyName: 'K T Food Products',
  companyNameHi: 'के टी फूड प्रोडक्ट्स',
  subBrand: 'Panchruchi',
  subBrandHi: 'पंचरुचि',
  location: 'Shree Banshidhar Nagar, Garhwa, Jharkhand',
  locationHi: 'श्री बंशीधर नगर, गढ़वा, झारखंड',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  email: 'sales@ktfoodproducts.in',
  gstPlaceholder: '20XXXXX1234X1Z5',
  fssaiPlaceholder: '11124000000XXX',
  businessHoursEn: 'Mon – Sat: 9:00 AM – 7:00 PM',
  businessHoursHi: 'सोमवार – शनिवार: सुबह 9:00 – शाम 7:00',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
