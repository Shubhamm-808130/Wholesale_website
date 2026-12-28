export type ProductCategory = 'all' | 'flours-sattu' | 'pasta-vermicelli' | 'spices-soya';

export interface Product {
  id: string;
  slug: string;
  category: Exclude<ProductCategory, 'all'>;
  image: string;
  packetImage: string;
  brandTag: string;
  nameEn: string;
  nameHi: string;
  taglineEn: string;
  taglineHi: string;
  descriptionEn: string;
  descriptionHi: string;
  packSizes: string[];
  moqEn: string;
  moqHi: string;
  cartonInfoEn: string;
  cartonInfoHi: string;
  shelfLifeEn: string;
  shelfLifeHi: string;
  highlightsEn: string[];
  highlightsHi: string[];
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'chana-sattu',
    slug: 'mamta-chana-sattu',
    category: 'flours-sattu',
    image: 'images/chana-sattu.jpg',
    packetImage: 'images/packets/chana-sattu.png',
    brandTag: "KT Food's Mamta Brand",
    nameEn: 'Chana Sattu',
    nameHi: 'चना सत्तू',
    taglineEn: '100% Pure Roasted Bengal Gram Flour',
    taglineHi: '100% शुद्ध भुने चने का सत्तू',
    descriptionEn:
      'Rich, aromatic stone-ground roasted chana sattu with high natural protein and cooling nutrition. High-demand staple for kirana stores and wholesalers.',
    descriptionHi:
      'शुद्ध भुने चने से तैयार स्वादिष्ट और पौष्टिक सत्तू। किराना दुकानों और थोक व्यापारियों के लिए सबसे ज्यादा मांग वाला उत्पाद।',
    packSizes: ['200g', '500g', '1kg'],
    moqEn: 'Min. 5 Master Cartons (100 kg)',
    moqHi: 'न्यूनतम 5 मास्टर कार्टन (100 किग्रा)',
    cartonInfoEn: '20 kg Master Bag / Carton',
    cartonInfoHi: '20 किग्रा मास्टर बैग / कार्टन',
    shelfLifeEn: '6 Months',
    shelfLifeHi: '6 महीने',
    highlightsEn: ['100% Roasted Chana', 'High Protein & Fibre', 'Zero Adulteration'],
    highlightsHi: ['100% शुद्ध भुना चना', 'प्रोटीन व फाइबर से भरपूर', 'बिना किसी मिलावट के'],
    featured: true,
  },
  {
    id: 'multigrain-atta',
    slug: 'panchruchi-multigrain-atta',
    category: 'flours-sattu',
    image: 'images/multigrain-atta.jpg',
    packetImage: 'images/packets/multigrain-atta.png',
    brandTag: 'Panchruchi',
    nameEn: 'Multigrain Atta',
    nameHi: 'मल्टीग्रेन आटा',
    taglineEn: 'Wholesome Blend of Wheat, Corn & Millets',
    taglineHi: 'गेहूं, मक्का और अनाज का पौष्टिक मिश्रण',
    descriptionEn:
      'Nutritious chakki-fresh multigrain flour crafted for soft rotis and everyday family health. Sealed in heavy-duty food-grade bulk pouches.',
    descriptionHi:
      'नरम रोटियों और रोजाना सेहत के लिए तैयार पौष्टिक मल्टीग्रेन आटा। मजबूत फूड-ग्रेड पैकिंग में उपलब्ध।',
    packSizes: ['1kg', '5kg', '10kg'],
    moqEn: 'Min. 10 Bulk Bags (200 kg)',
    moqHi: 'न्यूनतम 10 थोक बोरी (200 किग्रा)',
    cartonInfoEn: '20 kg / 30 kg Wholesale Bale',
    cartonInfoHi: '20 किग्रा / 30 किग्रा थोक बंडल',
    shelfLifeEn: '4 Months',
    shelfLifeHi: '4 महीने',
    highlightsEn: ['Chakki Fresh Grind', 'Balanced 5-Grain Mix', 'Hygienic Pouch'],
    highlightsHi: ['चक्की फ्रेश पिसाई', '5 अनाजों का संतुलित मिश्रण', 'स्वच्छ और सुरक्षित पैकिंग'],
  },
  {
    id: 'suji-pasta',
    slug: 'panchruchi-suji-pasta',
    category: 'pasta-vermicelli',
    image: 'images/suji-pasta.jpg',
    packetImage: 'images/packets/suji-pasta.png',
    brandTag: 'Panchruchi',
    nameEn: 'Suji Pasta',
    nameHi: 'सुजी का पास्ता',
    taglineEn: 'Non-Sticky Semolina Macaroni Pasta',
    taglineHi: 'बिना चिपकने वाला शुद्ध सूजी पास्ता',
    descriptionEn:
      'Made from fine semolina (suji), holds shape well when boiled and absorbs Indian spices evenly. Fast-moving snack item for retail counters.',
    descriptionHi:
      'उच्च गुणवत्ता वाली सूजी से निर्मित पास्ता जो उबालने पर चिपकता नहीं और मसालों का स्वाद अच्छे से सोखता है।',
    packSizes: ['200g', '400g', '1kg'],
    moqEn: 'Min. 5 Cartons (60 kg)',
    moqHi: 'न्यूनतम 5 कार्टन (60 किग्रा)',
    cartonInfoEn: '12 kg Master Carton',
    cartonInfoHi: '12 किग्रा मास्टर कार्टन',
    shelfLifeEn: '9 Months',
    shelfLifeHi: '9 महीने',
    highlightsEn: ['100% Suji (Semolina)', 'Zero Maida', 'Zipper Stand-up Pouch'],
    highlightsHi: ['100% शुद्ध सूजी', 'मैदा रहित', 'मजबूत स्टैंड-अप पाउच'],
  },
  {
    id: 'haldi-powder',
    slug: 'panchruchi-haldi-powder',
    category: 'spices-soya',
    image: 'images/haldi-powder.jpg',
    packetImage: 'images/packets/haldi-powder.png',
    brandTag: 'Panchruchi',
    nameEn: 'Kuta Hua Haldi Powder',
    nameHi: 'कुटा हुआ हल्दी पाउडर',
    taglineEn: 'Aromatic Pounded Turmeric Spice',
    taglineHi: 'शुद्ध और खुशबूदार कुटा हुआ हल्दी पाउडर',
    descriptionEn:
      'Traditional pounded-style turmeric with rich natural curcumin color and earthy aroma. Packed in moisture-lock silver foil pouches for long freshness.',
    descriptionHi:
      'पारंपरिक तरीके से कुटी हुई हल्दी, जिसका प्राकृतिक रंग और खुशबू लंबे समय तक ताजा रहती है।',
    packSizes: ['100g', '200g', '500g'],
    moqEn: 'Min. 5 Cartons (50 kg)',
    moqHi: 'न्यूनतम 5 कार्टन (50 किग्रा)',
    cartonInfoEn: '10 kg Master Carton',
    cartonInfoHi: '10 किग्रा मास्टर कार्टन',
    shelfLifeEn: '12 Months',
    shelfLifeHi: '12 महीने',
    highlightsEn: ['High Natural Color', 'No Artificial Dye', 'Foil Moisture-Lock'],
    highlightsHi: ['प्राकृतिक गहरा रंग', 'बिना कृत्रिम रंग के', 'नमी-रोधी सिल्वर पैक'],
  },
  {
    id: 'soya-chunks',
    slug: 'panchruchi-soya-chunks',
    category: 'spices-soya',
    image: 'images/soya-chunks.jpg',
    packetImage: 'images/packets/soya-chunks.png',
    brandTag: 'Panchruchi',
    nameEn: 'Soya Chunks',
    nameHi: 'सोया चंक्स (बड़ी)',
    taglineEn: 'High-Protein Low-Fat Vegetarian Chunks',
    taglineHi: 'हाई-प्रोटीन और लो-फैट शाकाहारी सोया बड़ी',
    descriptionEn:
      'Soft, spongy soya chunks with 15x protein compared to milk. Attractive retail box packaging with 10% extra value offer for quick shelf turnover.',
    descriptionHi:
      'नरम और स्पंजी सोया चंक्स जिसमें दूध से 15 गुना ज्यादा प्रोटीन है। आकर्षक बॉक्स पैकिंग जो दुकान पर तेजी से बिकती है।',
    packSizes: ['200g Box', '500g Bulk'],
    moqEn: 'Min. 6 Master Cartons',
    moqHi: 'न्यूनतम 6 मास्टर कार्टन',
    cartonInfoEn: '40 Boxes per Master Carton',
    cartonInfoHi: '40 बॉक्स प्रति मास्टर कार्टन',
    shelfLifeEn: '9 Months',
    shelfLifeHi: '9 महीने',
    highlightsEn: ['15x Protein vs Milk', 'Low Fat & 100% Veg', 'Fast Retail Turnover'],
    highlightsHi: ['दूध से 15x अधिक प्रोटीन', 'लो फैट व 100% शाकाहारी', 'तेजी से बिकने वाला पैक'],
  },
  {
    id: 'aata-vermicelli',
    slug: 'panchruchi-aata-vermicelli',
    category: 'pasta-vermicelli',
    image: 'images/aata-vermicelli.jpg',
    packetImage: 'images/packets/aata-vermicelli.png',
    brandTag: 'Panchruchi',
    nameEn: 'Aata Vermicelli',
    nameHi: 'आटा का सेवई',
    taglineEn: 'Roasted Whole Wheat Vermicelli',
    taglineHi: 'भुना हुआ शुद्ध गेहूं आटा सेवई',
    descriptionEn:
      'Golden-roasted whole wheat vermicelli ideal for kheer, upma, and festive demand. Crisp texture that cooks quickly without turning mushy.',
    descriptionHi:
      'खीर, उपमा और त्योहारों के लिए बेहतरीन भुना हुआ आटा सेवई। कम समय में पकने वाला और लाजवाब स्वाद।',
    packSizes: ['200g', '400g', '800g'],
    moqEn: 'Min. 5 Master Cartons (50 kg)',
    moqHi: 'न्यूनतम 5 मास्टर कार्टन (50 किग्रा)',
    cartonInfoEn: '10 kg Master Carton',
    cartonInfoHi: '10 किग्रा मास्टर कार्टन',
    shelfLifeEn: '9 Months',
    shelfLifeHi: '9 महीने',
    highlightsEn: ['100% Whole Wheat', 'Pre-Roasted Convenience', 'Festival Best-Seller'],
    highlightsHi: ['100% गेहूं आटा से निर्मित', 'पहले से भुना हुआ', 'त्योहारों में भारी मांग'],
  },
  {
    id: 'all-in-one-masala',
    slug: 'panchruchi-all-in-one-masala',
    category: 'spices-soya',
    image: 'images/all-in-one-masala.jpg',
    packetImage: 'images/packets/all-in-one-masala.png',
    brandTag: 'Panchruchi',
    nameEn: 'Kuta Hua All-In-One Masala',
    nameHi: 'कुटा हुआ (All In One) मसाला',
    taglineEn: 'Coarse-Ground Whole Spice Blend',
    taglineHi: 'साबुत मसालों का देसी कुटा हुआ मिश्रण',
    descriptionEn:
      'Signature coarse-pounded blend of whole Indian spices in eco-style kraft window pouches. Adds authentic homestyle aroma to every sabzi and curry.',
    descriptionHi:
      'साबुत भारतीय मसालों को कूटकर तैयार किया गया खास मिश्रण। हर सब्जी और करी में लाता है असली घर जैसा स्वाद।',
    packSizes: ['100g', '250g', '500g'],
    moqEn: 'Min. 5 Cartons (40 kg)',
    moqHi: 'न्यूनतम 5 कार्टन (40 किग्रा)',
    cartonInfoEn: '8 kg Master Carton',
    cartonInfoHi: '8 किग्रा मास्टर कार्टन',
    shelfLifeEn: '12 Months',
    shelfLifeHi: '12 महीने',
    highlightsEn: ['Coarse Pounded Aroma', 'Kraft Zipper Window', 'All-Purpose Curry Blend'],
    highlightsHi: ['देसी कुटा हुआ स्वाद', 'प्रीमियम क्राफ्ट पैकिंग', 'हर सब्जी के लिए उपयुक्त'],
  },
  {
    id: 'vermicelli-pasta-red',
    slug: 'panchruchi-vermicelli-taste-maker',
    category: 'pasta-vermicelli',
    image: 'images/vermicelli-pasta-red.jpg',
    packetImage: 'images/packets/vermicelli-pasta-red.png',
    brandTag: 'Panchruchi',
    nameEn: 'Vermicelli / Pasta (With Taste Maker)',
    nameHi: 'सेवई / पास्ता (टेस्ट मेकर सहित)',
    taglineEn: 'Rich Fibre & Protein + Masala Sachet Inside',
    taglineHi: 'फाइबर व प्रोटीन से भरपूर • टेस्ट मेकर साथ में',
    descriptionEn:
      'Vibrant red retail pack featuring vermicelli with an included taste-maker sachet. Ready for both sweet kheer and savory masala namkeen.',
    descriptionHi:
      'आकर्षक लाल पैकेट में टेस्ट मेकर मसाले के साथ। मीठी खीर और नमकीन मसाला सेवई दोनों के लिए बेहतरीन।',
    packSizes: ['180g', '360g', '750g'],
    moqEn: 'Min. 5 Cartons (60 kg)',
    moqHi: 'न्यूनतम 5 कार्टन (60 किग्रा)',
    cartonInfoEn: '12 kg Master Carton',
    cartonInfoHi: '12 किग्रा मास्टर कार्टन',
    shelfLifeEn: '9 Months',
    shelfLifeHi: '9 महीने',
    highlightsEn: ['Includes Taste Maker', 'Rich Fibre & Protein', 'Eye-Catching Red Pack'],
    highlightsHi: ['टेस्ट मेकर पैक अंदर', 'फाइबर व प्रोटीन युक्त', 'आकर्षक लाल पैकिंग'],
  },
];
