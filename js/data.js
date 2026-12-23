// ALL TEXT, PRICES AND SETTINGS LIVE HERE. Edit this file, save, refresh.
const WHATSAPP = '60122831604'; // country code first, no + or spaces

const PACKAGES = [
  { id: 'bronze', name: 'Bronze', tag: 'Starter event content package', price: 500, reels: 4, hours: 3,
    includes: ["3 candid / random / deco reels", "1 event highlight reel", "1 collab post choice", "Osmo Pocket 4 & smartphone filming", "All reels uploaded on stories", "All reels & raw clips delivered same day"] },
  { id: 'silver', name: 'Silver', tag: 'Balanced celebration package', price: 900, reels: 6, hours: 4,
    includes: ["4 candid / random / deco reels", "1 event highlight reel", "1 special moment reel", "2 collab post choices", "Osmo Pocket 4 & smartphone filming", "All reels uploaded on stories", "All reels & raw clips delivered same day"] },
  { id: 'gold', name: 'Gold', tag: 'Premium celebration package', price: 1500, reels: 8, hours: 5,
    includes: ["5 candid / random / deco reels", "1 event highlight reel", "1 special moment reel", "1 emotional reel", "3 collab post choices", "Osmo Pocket 4 & smartphone filming", "All reels uploaded on stories", "All reels & raw clips delivered within 2 days"] },
  { id: 'platinum', name: 'Platinum', tag: 'Full event coverage package', price: 2000, reels: 10, hours: 6,
    includes: ["6 candid / random / deco reels", "2 event highlight reels", "1 special moment reel", "1 emotional reel", "4 collab post choices", "Osmo Pocket 4 & smartphone filming", "All reels uploaded on stories", "All reels & raw clips delivered within 2 days"] },
];

const ADDONS = [
  { id: 'hour',    name: 'Additional filming hour',          price: 100, unit: '/hr' },
  { id: 'candid',  name: 'Candid / random / deco / BTS reel', price: 150 },
  { id: 'high',    name: 'Event highlight reel',             price: 250 },
  { id: 'special', name: 'Special moment / emotional reel',  price: 250 },
  { id: 'wishes',  name: 'Guest wishes compilation',         price: 150 },
  { id: 'teaser',  name: 'Event teaser',                     price: 100 },
  { id: 'reedit',  name: 'Major re-edit',                    price: 50 },
  { id: 'subs',    name: 'Subtitles',                        price: 50 },
];

const RM_PER_KM = 0.40; // outside Klang Valley, charged on the two-way distance

// Event icons come from assets/img/icons.webp: one row per celebration, one column per event, in this order.
// Celebrations. layers: [image, left%, top%, width%, movement, pixel width, pixel height]
const SCENES = [
  { id: 'indian', title: "Indian weddings",
    events: ["Haldi Ceremony", "Mehendi Ceremony", "Nalangu Ceremony", "Engagement", "ROM", "Wedding Ceremony", "Wedding Dinner"],
    photos: ["haldi", "mehendi"],
    layers: [
      ["indian-18", -3.0, 11.6, 90.3, "sway", 1099, 1380],
      ["indian-4", 0.0, 0.0, 33.6, "curl", 546, 393],
      ["indian-6", 72.9, 0.0, 27.1, "curr", 435, 374],
      ["indian-32", 57.3, 80.5, 42.7, "", 704, 400],
    ] },
  { id: 'malay', title: "Malay weddings",
    events: ["Merisik", "Majlis Pertunangan", "Malam Berinai", "Akad Nikah", "Majlis Bersanding", "Majlis Resepsi", "Majlis Bertandang"],
    photos: ["berinai", "bersanding"],
    layers: [
      ["malay-62", -2.0, 13.5, 96.3, "sway", 1207, 1795],
      ["malay-50", 0.0, 0.0, 28.3, "curl", 457, 337],
      ["malay-52", 75.9, 0.0, 24.1, "curr", 367, 393],
      ["malay-70", 64.4, 80.2, 34.7, "", 550, 291],
    ] },
  { id: 'chinese', title: "Chinese weddings",
    events: ["Proposal", "Engagement", "Guo Da Li", "ROM", "Tea Ceremony", "Wedding Ceremony", "Wedding Banquet"],
    photos: ["proposal", "tea"],
    layers: [
      ["chinese-93", -3.0, 27.0, 93.2, "sway", 1085, 1070],
      ["chinese-95", 0.0, 0.0, 29.4, "swing", 508, 615],
      ["chinese-97", 79.3, 0.0, 17.6, "swing2", 305, 533],
    ] },
  { id: 'baby', title: "Baby & parenthood",
    events: ["Gender Reveal", "Baby Shower", "Naming Ceremony", "Cradle Ceremony", "Full Moon Celebration"],
    photos: ["gender", "cradle"],
    layers: [
      ["baby-142", -3.0, 20.0, 92.7, "sway", 1054, 1171],
      ["baby-132", 0.0, 0.0, 30.9, "", 501, 214],
      ["baby-130", 60.2, 72.3, 41.8, "", 756, 612],
    ] },
  { id: 'birthday', title: "Birthdays & milestones",
    events: ["Birthday Party", "Anniversary", "Graduation", "Retirement Party"],
    photos: ["first", "grad", "anniv"],
    layers: [
      ["birthday-179", -3.0, 17.9, 94.8, "sway", 1151, 1268],
      ["birthday-175", 0.0, 0.0, 23.7, "float", 443, 811],
      ["birthday-177", 75.5, 0.0, 24.5, "", 440, 587],
    ] },
  { id: 'family', title: "Family & private",
    events: ["Housewarming", "Family Day", "Family Reunion", "Private Dinner", "Surprise Party", "Get-Together"],
    photos: ["gift", "dinner"],
    layers: [
      ["family-226", -3.0, 20.5, 94.4, "sway", 1105, 1186],
      ["family-220", 0.0, 0.0, 44.7, "", 739, 399],
    ] },
  { id: 'festive', title: "Festive & cultural",
    events: ["Deepavali", "Hari Raya", "Chinese New Year", "Christmas", "Open Houses", "Cultural Nights"],
    photos: [],
    layers: [
      ["festive-265", 45.3, 18.7, 45.1, "bob3", 515, 671],
      ["festive-263", 29.5, 22.3, 33.0, "bob2", 424, 651],
      ["festive-261", -2.0, 11.4, 40.4, "bob1", 517, 714],
      ["festive-267", -2.0, 45.9, 32.3, "bob2", 415, 1059],
      ["festive-269", 46.4, 47.7, 40.5, "bob1", 519, 799],
      ["festive-271", 8.9, 51.1, 71.3, "bob3", 914, 1032],
    ] },
  { id: 'corporate', title: "Corporate & business",
    events: ["Grand Opening", "Product Launch", "Annual Dinner", "Award Night", "Workshop & Training", "Brand Activation"],
    photos: ["launch", "award"],
    layers: [
      ["corporate-297", -4.0, 20.4, 90.2, "", 1002, 1135],
      ["corporate-307", -2.9, 21.8, 55.0, "bob1", 610, 1115],
      ["corporate-309", 44.9, 39.3, 44.0, "bob2", 489, 872],
      ["corporate-311", 6.9, 67.9, 85.8, "", 951, 477],
    ] },
  { id: 'entertainment', title: "Entertainment & education",
    events: ["Prom Night", "School Annual Day", "Sports Day", "Concert", "Arangetram", "Charity Event"],
    photos: [],
    layers: [
      ["entertainment-338", 1.6, 13.2, 38.1, "bob1", 192, 267],
      ["entertainment-340", 31.1, 29.2, 40.3, "bob2", 203, 264],
      ["entertainment-342", -2.0, 40.7, 29.1, "bob3", 147, 292],
      ["entertainment-344", 9.4, 48.7, 35.7, "bob1", 180, 282],
      ["entertainment-346", 41.8, 52.2, 29.5, "bob2", 167, 305],
      ["entertainment-350", 41.8, 80.1, 52.9, "bob3", 283, 260],
      ["entertainment-348", -2.0, 73.4, 50.0, "bob1", 252, 287],
      ["entertainment-334", 0.0, 0.0, 30.2, "", 163, 132],
      ["entertainment-336", 69.9, 0.0, 30.1, "", 174, 148],
    ] },
];

const TERMS = [
  ["Bookings", ["Bookings are confirmed upon receiving a 50% deposit.", "Dates are reserved on a first-confirmed, first-served basis.", "The remaining 50% must be paid at least 7 days before the event."]],
  ["Travel & transportation", ["Our services are available across Malaysia.", "Transportation outside Klang Valley is not included in package prices and will be charged separately.", "Additional costs (tolls, parking, flights, etc.) will be communicated before booking confirmation.", "Accommodation charges may apply for overnight or long-distance events."]],
  ["Filming hours & coverage", ["Filming hours follow the selected package, starting from the agreed reporting time.", "Additional hours are subject to availability and extra charges."]],
  ["Social media & privacy", ["We respect client and guest privacy.", "Client permission will be obtained before using identifiable content for marketing, social media or our portfolio.", "Approved content may be featured on our official platforms."]],
  ["Cancellation & postponement", ["Deposits are non-refundable for client cancellations, subject to applicable law.", "Rescheduling requests must be made as early as possible, at least 3 days before the event.", "New dates are subject to availability and possible additional charges.", "If the new date is unavailable, cancellation and refund arrangements will be discussed."]],
  ["Content creation & delivery", ["Videos are filmed using Osmo Pocket 4 and iPhones.", "Deliverables are based on the selected package.", "Our team handles filming angles, transitions, music, storytelling and editing according to agreed requirements.", "Additional reels, edits or content will incur extra charges.", "All content will be delivered digitally via Google Drive."]],
  ["Revisions & editing", ["Minor revisions include text corrections, clip adjustments and timing changes.", "Major changes, complete re-edits or new concepts may incur additional charges.", "Revision requests must be submitted within 7 days of receiving the initial edits."]],
  ["Client responsibilities", ["Clients must provide accurate event details, schedules and key moments to capture.", "Our team must have reasonable access to filming areas and activities.", "Clients are responsible for securing necessary filming permissions.", "Specific shots cannot be guaranteed due to access restrictions, timing, lighting, crowds or unforeseen circumstances."]],
  ["Content storage", ["Content will be available on Google Drive for at least 30 days unless otherwise agreed.", "Clients must download and save their files within this period.", "Permanent storage or long-term backups are not provided."]],
  ["Booking agreement", ["Package details, event information, additional charges and payment terms will be confirmed via WhatsApp and email.", "Confirming a booking indicates acceptance of these Terms & Conditions."]],
];
