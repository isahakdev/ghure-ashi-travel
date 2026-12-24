"use client";

import { useEffect, useMemo, useState } from "react";
import BookingForm, { type Lang } from "../components/BookingForm";

type Theme = "light" | "dark";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const destinationBase = [
  { img: `${BP}/images/coxs-bazar.svg`, price: 8500, rating: "4.9", cat: "sea" },
  { img: `${BP}/images/sajek.svg`, price: 6900, rating: "4.8", cat: "hill" },
  { img: `${BP}/images/saint-martin.svg`, price: 11200, rating: "4.9", cat: "sea" },
  { img: `${BP}/images/bandarban.svg`, price: 9800, rating: "4.7", cat: "hill" },
  { img: `${BP}/images/sreemangal.svg`, price: 5400, rating: "4.8", cat: "nature" },
  { img: `${BP}/images/sundarbans.svg`, price: 13500, rating: "4.9", cat: "nature" },
];

const content = {
  bn: {
    brand: "ঘুরে আসি", brandAccent: "ট্রাভেলস",
    nav: ["গন্তব্য", "প্যাকেজ", "ভ্রমণসূচি", "মতামত", "জিজ্ঞাসা"],
    bookNow: "বুকিং করুন",
    heroEyebrow: "বাংলাদেশের সেরা ভ্রমণ অভিজ্ঞতা",
    heroTitleA: "মেঘ, পাহাড় আর সমুদ্র —", heroTitleB: "ঘুরে আসুন নিশ্চিন্তে",
    heroSub: "হোটেল, যাতায়াত, গাইড আর খাবারসহ সম্পূর্ণ প্যাকেজ এক জায়গায়। আপনি শুধু ব্যাগ গোছান, বাকি সব দায়িত্ব আমাদের।",
    seePackages: "প্যাকেজ দেখুন", explore: "গন্তব্য ঘুরে দেখুন",
    stats: [["১২,০০০+", "সন্তুষ্ট ভ্রমণকারী"], ["৪.৯/৫", "গড় রেটিং"], ["৬০+", "ভ্রমণ রুট"], ["৮ বছর", "অভিজ্ঞতা"]],
    trust: ["যাচাইকৃত হোটেল", "২৪/৭ সাপোর্ট", "স্বচ্ছ মূল্য", "নিরাপদ যাতায়াত"],
    destEyebrow: "জনপ্রিয় গন্তব্য", destTitle: "কোথায় যেতে চান?",
    destSub: "প্রতিটি প্যাকেজে হোটেল, যাতায়াত ও অভিজ্ঞ গাইড অন্তর্ভুক্ত।",
    searchPh: "গন্তব্য খুঁজুন… যেমন: সাজেক",
    filters: [["all", "সব"], ["sea", "সমুদ্র"], ["hill", "পাহাড়"], ["nature", "প্রকৃতি"]],
    noResult: "কোনো গন্তব্য পাওয়া যায়নি। অন্য নামে খুঁজে দেখুন।",
    fromPer: "থেকে / জন", bookTour: "এই ট্যুর বুক করুন",
    destinations: [
      { name: "কক্সবাজার", tag: "সমুদ্র সৈকত", days: "৩ দিন ২ রাত", alt: "কক্সবাজার সমুদ্র সৈকতে সূর্যাস্ত", desc: "বিশ্বের দীর্ঘতম প্রাকৃতিক বালুকাময় সৈকত, হিমছড়ি ঝরনা আর মেরিন ড্রাইভের সূর্যাস্ত।" },
      { name: "সাজেক ভ্যালি", tag: "মেঘের রাজ্য", days: "২ দিন ১ রাত", alt: "সাজেক ভ্যালিতে মেঘে ঢাকা পাহাড়", desc: "মেঘের ওপরে কটেজে রাত কাটান, কংলাক পাহাড় থেকে দেখুন ভোরের মেঘসমুদ্র।" },
      { name: "সেন্টমার্টিন", tag: "প্রবাল দ্বীপ", days: "৩ দিন ২ রাত", alt: "সেন্টমার্টিন দ্বীপের সৈকত ও নারকেল গাছ", desc: "স্বচ্ছ নীল পানি, প্রবাল আর ছেঁড়া দ্বীপ — দেশের একমাত্র প্রবাল দ্বীপে নিরিবিলি ছুটি।" },
      { name: "বান্দরবান", tag: "পাহাড় ও ঝরনা", days: "৩ দিন ২ রাত", alt: "বান্দরবানের নীলগিরি থেকে মেঘের সমুদ্র", desc: "নীলগিরি, নীলাচল, শৈলপ্রপাত আর সাঙ্গু নদীতে নৌভ্রমণ একসাথে।" },
      { name: "শ্রীমঙ্গল", tag: "চা বাগান", days: "২ দিন ১ রাত", alt: "শ্রীমঙ্গলের সবুজ চা বাগান", desc: "সবুজ চা বাগান, লাউয়াছড়া বন আর সাত রঙের চায়ের স্বাদ।" },
      { name: "সুন্দরবন", tag: "ম্যানগ্রোভ বন", days: "৩ দিন ২ রাত", alt: "সুন্দরবনের নদী ও ম্যানগ্রোভ বন আকাশ থেকে", desc: "বিশ্বের বৃহত্তম ম্যানগ্রোভ বনে নৌযানে দুই রাত, হরিণ আর নদীর নিস্তব্ধতা।" },
    ],
    packEyebrow: "ট্যুর প্যাকেজ", packTitle: "সবার জন্য সাশ্রয়ী প্যাকেজ",
    packSub: "লুকানো কোনো খরচ নেই — যা দেখছেন, তাই পরিশোধ করবেন।",
    popular: "সবচেয়ে জনপ্রিয়",
    packages: [
      { name: "পরিবার প্যাকেজ", price: 8500, unit: "জনপ্রতি থেকে", features: ["৩ তারকা হোটেল (ফ্যামিলি রুম)", "এসি বাসে যাতায়াত", "প্রতিদিন সকালের নাস্তা", "সাইটসিইং গাইড", "শিশুদের জন্য বিশেষ ছাড়"] },
      { name: "হানিমুন প্যাকেজ", price: 16900, unit: "দুজনের জন্য থেকে", featured: true, features: ["সি-ভিউ রুম ও ফুলের সাজ", "প্রাইভেট কারে যাতায়াত", "ক্যান্ডেললাইট ডিনার", "কাপল ফটোসেশন", "দেরিতে চেকআউট সুবিধা"] },
      { name: "গ্রুপ / করপোরেট", price: 6200, unit: "জনপ্রতি থেকে", features: ["১০+ জনের গ্রুপে ছাড়", "রিজার্ভ বাস ও গাইড", "সব বেলার খাবার অন্তর্ভুক্ত", "টিম বিল্ডিং অ্যাক্টিভিটি", "কাস্টম রুট পরিকল্পনা"] },
    ],
    itinEyebrow: "নমুনা ভ্রমণসূচি", itinTitle: "কক্সবাজার ৩ দিনের প্ল্যান",
    itinerary: [
      { day: "দিন ১", title: "ঢাকা → কক্সবাজার", text: "রাতের এসি বাসে যাত্রা, সকালে হোটেলে চেক-ইন, বিকেলে লাবণী পয়েন্টে সূর্যাস্ত।" },
      { day: "দিন ২", title: "হিমছড়ি ও ইনানী", text: "মেরিন ড্রাইভ ধরে হিমছড়ি ঝরনা, ইনানী বিচ আর পাটুয়ারটেকে প্রবাল পাথর দেখা।" },
      { day: "দিন ৩", title: "ফেরা ঢাকায়", text: "সকালে সৈকতে হাঁটা ও কেনাকাটা, দুপুরে চেকআউট, রাতের বাসে ঢাকা ফেরা।" },
    ],
    why: [
      ["নিরাপদ যাতায়াত", "পরীক্ষিত ড্রাইভার ও আধুনিক এসি যানবাহন, প্রতিটি ট্রিপে ট্রিপ-কোঅর্ডিনেটর।"],
      ["যাচাইকৃত হোটেল", "নিজেরা দেখে বাছাই করা পরিষ্কার ও নিরাপদ হোটেল, পরিবারবান্ধব পরিবেশ।"],
      ["২৪/৭ সাপোর্ট", "ভ্রমণের যেকোনো মুহূর্তে ফোনে পাশে আছি — সমস্যা হলে তাৎক্ষণিক সমাধান।"],
      ["স্বচ্ছ মূল্য", "কোনো লুকানো চার্জ নেই। বুকিংয়ের আগেই সম্পূর্ণ খরচের হিসাব পেয়ে যাবেন।"],
    ],
    revEyebrow: "অতিথিদের মতামত", revTitle: "যাঁরা ঘুরে এসেছেন",
    reviews: [
      { name: "ফারহানা ইসলাম", place: "সাজেক ভ্রমণ", text: "মেঘের মধ্যে কটেজ, সময়মতো গাড়ি আর গাইডের আন্তরিকতা — পুরো ট্রিপটা ছিল ঝামেলাহীন। আবার যাব ইনশাআল্লাহ।" },
      { name: "তানভীর হাসান", place: "কক্সবাজার হানিমুন", text: "সি-ভিউ রুম আর ডিনারের আয়োজন অসাধারণ ছিল। দাম অনুযায়ী সার্ভিস প্রত্যাশার চেয়ে ভালো পেয়েছি।" },
      { name: "নুসরাত জাহান", place: "শ্রীমঙ্গল গ্রুপ ট্যুর", text: "অফিসের ১৮ জনের ট্যুর ওরা খুব সুন্দরভাবে সামলেছে। খাবার, হোটেল সবই ছিল মানসম্মত।" },
    ],
    bookEyebrow: "বুকিং অনুরোধ", bookTitle: "আজই আপনার ছুটির প্ল্যান করুন",
    bookSub: "ফর্মটি পূরণ করুন — আমাদের টিম ফোনে যোগাযোগ করে প্যাকেজের বিস্তারিত, খালি তারিখ ও মোট খরচ জানিয়ে দেবে। কোনো অগ্রিম টাকা ছাড়াই অনুরোধ পাঠানো যায়।",
    contact: ["হটলাইন: ০১৭XX-XXXXXX (সকাল ৯টা – রাত ১০টা)", "অফিস: ঢাকা, বাংলাদেশ", "সাপ্তাহিক ছুটি: শুক্রবার অর্ধদিবস"],
    faqEyebrow: "সাধারণ জিজ্ঞাসা", faqTitle: "প্রশ্ন ও উত্তর",
    faqs: [
      { q: "বুকিং নিশ্চিত করতে অগ্রিম কত দিতে হয়?", a: "মোট খরচের মাত্র ৩০% অগ্রিম দিলেই বুকিং নিশ্চিত হয়। বাকিটা যাত্রার দিন বা হোটেলে পৌঁছে পরিশোধ করা যায়।" },
      { q: "তারিখ পরিবর্তন বা বাতিল করা যাবে কি?", a: "যাত্রার ৭ দিন আগে জানালে বিনা খরচে তারিখ পরিবর্তন করা যায়। বাতিলের ক্ষেত্রে শর্ত অনুযায়ী রিফান্ড প্রযোজ্য।" },
      { q: "প্যাকেজে খাবার অন্তর্ভুক্ত আছে কি?", a: "সব প্যাকেজেই প্রতিদিন সকালের নাস্তা থাকে। গ্রুপ ও প্রিমিয়াম প্যাকেজে সব বেলার খাবার অন্তর্ভুক্ত।" },
      { q: "শুধু হোটেল বা শুধু গাড়ি বুক করা যাবে?", a: "অবশ্যই। হোটেল, গাড়ি, জাহাজের টিকিট বা গাইড — যেকোনোটি আলাদাভাবেও বুক করতে পারবেন।" },
    ],
    footerTag: "মেঘ, পাহাড় আর সমুদ্রের দেশে আপনার বিশ্বস্ত ভ্রমণসঙ্গী।",
    footerNav: ["গন্তব্য", "প্যাকেজ", "বুকিং", "জিজ্ঞাসা"],
    copyright: "© ২০২৬ ঘুরে আসি ট্রাভেলস। সর্বস্বত্ব সংরক্ষিত।",
    toTop: "উপরে যান",
    menu: "মেনু খুলুন", closeMenu: "মেনু বন্ধ করুন",
    footerExplore: "ঘুরে দেখুন", footerDest: "জনপ্রিয় গন্তব্য", footerContact: "যোগাযোগ",
    builtBy: "ডিজাইন ও তৈরি করেছেন", portfolio: "পোর্টফোলিও", skip: "মূল কনটেন্টে যান",
  },
  en: {
    brand: "Ghure Ashi", brandAccent: "Travels",
    nav: ["Destinations", "Packages", "Itinerary", "Reviews", "FAQ"],
    bookNow: "Book now",
    heroEyebrow: "Bangladesh's finest travel experience",
    heroTitleA: "Clouds, hills and sea —", heroTitleB: "travel without worry",
    heroSub: "Complete packages with hotel, transport, guide and food in one place. You just pack your bag; we handle everything else.",
    seePackages: "See packages", explore: "Explore destinations",
    stats: [["12,000+", "Happy travellers"], ["4.9/5", "Average rating"], ["60+", "Travel routes"], ["8 years", "Of experience"]],
    trust: ["Verified hotels", "24/7 support", "Transparent pricing", "Safe transport"],
    destEyebrow: "Popular destinations", destTitle: "Where do you want to go?",
    destSub: "Every package includes hotel, transport and an experienced guide.",
    searchPh: "Search destinations… e.g. Sajek",
    filters: [["all", "All"], ["sea", "Sea"], ["hill", "Hills"], ["nature", "Nature"]],
    noResult: "No destination found. Try another name.",
    fromPer: "from / person", bookTour: "Book this tour",
    destinations: [
      { name: "Cox's Bazar", tag: "Sea beach", days: "3 days 2 nights", alt: "Sunset on Cox's Bazar sea beach", desc: "The world's longest natural sandy beach, Himchhari waterfall and sunset on Marine Drive." },
      { name: "Sajek Valley", tag: "Kingdom of clouds", days: "2 days 1 night", alt: "Cloud-covered hills in Sajek Valley", desc: "Spend the night in a cottage above the clouds and watch the sea of clouds at dawn from Konglak Hill." },
      { name: "Saint Martin", tag: "Coral island", days: "3 days 2 nights", alt: "Saint Martin island beach and coconut palms", desc: "Crystal-blue water, coral and Chhera Dwip — a quiet holiday on the country's only coral island." },
      { name: "Bandarban", tag: "Hills & waterfalls", days: "3 days 2 nights", alt: "Sea of clouds from Nilgiri, Bandarban", desc: "Nilgiri, Nilachal, Shoilopropat and a boat ride on the Sangu River, all in one trip." },
      { name: "Sreemangal", tag: "Tea gardens", days: "2 days 1 night", alt: "Green tea gardens of Sreemangal", desc: "Green tea gardens, Lawachara forest and the taste of seven-layer tea." },
      { name: "Sundarbans", tag: "Mangrove forest", days: "3 days 2 nights", alt: "Sundarbans rivers and mangrove forest from above", desc: "Two nights on a boat in the world's largest mangrove forest, with deer and river silence." },
    ],
    packEyebrow: "Tour packages", packTitle: "Affordable packages for everyone",
    packSub: "No hidden costs — what you see is what you pay.",
    popular: "Most popular",
    packages: [
      { name: "Family package", price: 8500, unit: "from, per person", features: ["3-star hotel (family room)", "AC bus transport", "Breakfast every day", "Sightseeing guide", "Special discount for children"] },
      { name: "Honeymoon package", price: 16900, unit: "from, for two", featured: true, features: ["Sea-view room with flower decor", "Private car transport", "Candlelight dinner", "Couple photoshoot", "Late checkout"] },
      { name: "Group / Corporate", price: 6200, unit: "from, per person", features: ["Discount for groups of 10+", "Reserved bus and guide", "All meals included", "Team-building activities", "Custom route planning"] },
    ],
    itinEyebrow: "Sample itinerary", itinTitle: "Cox's Bazar 3-day plan",
    itinerary: [
      { day: "Day 1", title: "Dhaka → Cox's Bazar", text: "Night AC bus journey, morning hotel check-in, sunset at Laboni Point in the afternoon." },
      { day: "Day 2", title: "Himchhari & Inani", text: "Drive along Marine Drive to Himchhari waterfall, Inani Beach and the coral rocks at Patuartek." },
      { day: "Day 3", title: "Back to Dhaka", text: "Morning beach walk and shopping, midday checkout, night bus back to Dhaka." },
    ],
    why: [
      ["Safe transport", "Tested drivers and modern AC vehicles, with a trip coordinator on every tour."],
      ["Verified hotels", "Clean, safe, family-friendly hotels we inspect and choose ourselves."],
      ["24/7 support", "We are one phone call away at any moment of your trip — instant help if anything goes wrong."],
      ["Transparent pricing", "No hidden charges. You get the full cost breakdown before booking."],
    ],
    revEyebrow: "Guest reviews", revTitle: "From those who travelled",
    reviews: [
      { name: "Farhana Islam", place: "Sajek trip", text: "A cottage in the clouds, on-time transport and a caring guide — the whole trip was hassle-free. We will go again, InshaAllah." },
      { name: "Tanvir Hasan", place: "Cox's Bazar honeymoon", text: "The sea-view room and dinner arrangement were wonderful. For the price, the service exceeded our expectations." },
      { name: "Nusrat Jahan", place: "Sreemangal group tour", text: "They handled our office tour of 18 people beautifully. Food and hotel were both quality." },
    ],
    bookEyebrow: "Booking request", bookTitle: "Plan your holiday today",
    bookSub: "Fill in the form — our team will call you with package details, available dates and total cost. You can send a request with no advance payment.",
    contact: ["Hotline: 017XX-XXXXXX (9am – 10pm)", "Office: Dhaka, Bangladesh", "Weekly holiday: Friday half-day"],
    faqEyebrow: "Common questions", faqTitle: "Questions & answers",
    faqs: [
      { q: "How much advance is needed to confirm a booking?", a: "Only 30% of the total cost confirms your booking. The rest can be paid on the travel day or after reaching the hotel." },
      { q: "Can I change the date or cancel?", a: "Let us know 7 days before travel to change the date free of charge. Refunds on cancellation follow our terms." },
      { q: "Is food included in the packages?", a: "Every package includes breakfast daily. Group and premium packages include all meals." },
      { q: "Can I book only a hotel or only a car?", a: "Of course. Hotel, car, ship tickets or a guide — each can be booked separately." },
    ],
    footerTag: "Your trusted travel companion in the land of clouds, hills and sea.",
    footerNav: ["Destinations", "Packages", "Booking", "FAQ"],
    copyright: "© 2026 Ghure Ashi Travels. All rights reserved.",
    toTop: "Back to top",
    menu: "Open menu", closeMenu: "Close menu",
    footerExplore: "Explore", footerDest: "Popular destinations", footerContact: "Contact",
    builtBy: "Designed & built by", portfolio: "Portfolio", skip: "Skip to content",
  },
} as const;

const bnDigits = "০১২৩৪৫৬৭৮৯";
function money(n: number, lang: Lang) {
  const s = n.toLocaleString("en-IN");
  return "৳" + (lang === "bn" ? s.replace(/[0-9]/g, (d) => bnDigits[Number(d)]) : s);
}
function num(s: string, lang: Lang) {
  return lang === "bn" ? s.replace(/[0-9]/g, (d) => bnDigits[Number(d)]) : s;
}

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);
const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>
);
const whyIcons = [
  <svg key="a" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" /><path d="m9 12 2 2 4-4" /></svg>,
  <svg key="b" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M2 21h20" /><path d="M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0" /></svg>,
  <svg key="c" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>,
  <svg key="d" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 7H5a2 2 0 0 1 0-4h13v4" /><path d="M4 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5" /><circle cx="16.5" cy="14.5" r="1.3" fill="currentColor" stroke="none" /></svg>,
];
const contactIcons = [
  <svg key="a" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>,
  <svg key="b" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>,
  <svg key="c" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4m8-4v4" /></svg>,
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const t = content[lang];

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("ghure-lang-v2");
    if (savedLang === "en" || savedLang === "bn") setLang(savedLang);
    // The inline script in layout.tsx already applied the saved / device
    // theme before first paint; adopt it instead of flashing light first.
    const applied = document.documentElement.dataset.theme;
    if (applied === "dark" || applied === "light") setTheme(applied);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
    localStorage.setItem("ghure-theme", theme);
    localStorage.setItem("ghure-lang-v2", lang);
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => m.setAttribute("content", theme === "dark" ? "#050f12" : "#fbfaf7"));
  }, [theme, lang, hydrated]);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add("theming");
    window.setTimeout(() => root.classList.remove("theming"), 400);
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => { setShowTop(window.scrollY > 600); setScrolled(window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const secIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["destinations","packages","itinerary","reviews","booking","faq"].forEach((id) => {
      const el = document.getElementById(id); if (el) secIo.observe(el);
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 900 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); secIo.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [lang, filter, query]);

  const destinations = useMemo(
    () =>
      destinationBase
        .map((b, i) => ({ ...b, ...t.destinations[i] }))
        .filter((d) => filter === "all" || d.cat === filter)
        .filter((d) => {
          const q = query.trim().toLowerCase();
          if (!q) return true;
          const both = (content.bn.destinations.map((x) => x.name).join(" ") + " " + content.en.destinations.map((x) => x.name).join(" ")).toLowerCase();
          void both;
          const idx = destinationBase.findIndex((b) => b.img === d.img);
          return (
            content.bn.destinations[idx].name.includes(query.trim()) ||
            content.en.destinations[idx].name.toLowerCase().includes(q) ||
            d.tag.toLowerCase().includes(q)
          );
        }),
    [t, filter, query]
  );

  const navHrefs = ["#destinations", "#packages", "#itinerary", "#reviews", "#faq"];

  return (
    <main className="premium-v2" data-design="premium-v2">
      <a className="skip-link" href="#destinations">{t.skip}</a>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <a className="logo" href="#top" onClick={() => setMenuOpen(false)} aria-label={`${t.brand} ${t.brandAccent}`}>
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>
          </span>
          <span className="logo-text">{t.brand}<span>{t.brandAccent}</span></span>
        </a>
        <nav className="main-nav" aria-label="Main menu">
          {t.nav.map((n, i) => (
            <a key={n} href={navHrefs[i]} className={active === navHrefs[i].slice(1) ? "active" : undefined} aria-current={active === navHrefs[i].slice(1) ? "true" : undefined}>{n}</a>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="tool-btn" type="button"
            aria-label={lang === "bn" ? "Switch to English" : "বাংলায় বদলান"}
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
          >
            {lang === "bn" ? "EN" : "বাংলা"}
          </button>
          <button
            className="tool-btn icon" type="button"
            aria-label={theme === "light" ? "Dark theme" : "Light theme"}
            aria-pressed={theme === "dark"}
            onClick={toggleTheme}
          >
            {theme === "light" ? (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            ) : (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            )}
          </button>
          <a className="btn btn-primary btn-small header-book" href="#booking">{t.bookNow}</a>
          <button
            className={`hamburger${menuOpen ? " open" : ""}`} type="button"
            aria-label={menuOpen ? t.closeMenu : t.menu}
            aria-expanded={menuOpen} aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile menu">
            {t.nav.map((n, i) => (
              <a key={n} href={navHrefs[i]} className={active === navHrefs[i].slice(1) ? "active" : undefined} onClick={() => setMenuOpen(false)}>{n}</a>
            ))}
            <a className="btn btn-primary mobile-book" href="#booking" onClick={() => setMenuOpen(false)}>{t.bookNow}</a>
          </nav>
        )}
      </header>

      <section className="hero" id="top" style={{ "--hero-img": `url("${BP}/images/coxs-bazar.svg")` } as React.CSSProperties}>
        <div className="hero-inner">
          <p className="eyebrow">{t.heroEyebrow}</p>
          <h1>{t.heroTitleA}<br />{t.heroTitleB}</h1>
          <p className="hero-sub">{t.heroSub}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#packages">{t.seePackages}</a>
            <a className="btn btn-light" href="#destinations">{t.explore}</a>
          </div>
          <ul className="trust-row">
            {t.trust.map((x) => <li key={x}><CheckIcon />{x}</li>)}
          </ul>
          <dl className="hero-stats">
            {t.stats.map(([v, l]) => (
              <div key={l}><dt>{v}</dt><dd>{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="destinations">
        <div className="section-head reveal">
          <p className="eyebrow dark">{t.destEyebrow}</p>
          <h2>{t.destTitle}</h2>
          <p>{t.destSub}</p>
        </div>
        <div className="dest-tools reveal">
          <input
            className="dest-search" type="search" value={query}
            placeholder={t.searchPh} aria-label={t.searchPh}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="filter-row" role="group" aria-label="Filter">
            {t.filters.map(([key, label]) => (
              <button
                key={key} type="button"
                className={`filter-chip${filter === key ? " active" : ""}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {destinations.length === 0 ? (
          <p className="no-result">{t.noResult}</p>
        ) : (
          <div className="card-grid">
            {destinations.map((d, i) => (
              <article className="dest-card reveal" key={d.img} style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                <div className="dest-art">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.img} alt={d.alt} loading="lazy" />
                  <span className="dest-tag">{d.tag}</span>
                  <span className="dest-rating"><StarIcon />{num(d.rating, lang)}</span>
                </div>
                <div className="dest-body">
                  <h3>{d.name}</h3>
                  <p>{d.desc}</p>
                  <div className="dest-meta">
                    <span>{d.days}</span>
                    <strong>{money(d.price, lang)} <small>{t.fromPer}</small></strong>
                  </div>
                  <a className="btn btn-ghost btn-block" href="#booking">{t.bookTour}</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section section-alt" id="packages">
        <div className="section-head reveal">
          <p className="eyebrow dark">{t.packEyebrow}</p>
          <h2>{t.packTitle}</h2>
          <p>{t.packSub}</p>
        </div>
        <div className="card-grid">
          {t.packages.map((p, i) => (
            <article className={`pack-card reveal${"featured" in p && p.featured ? " featured" : ""}`} key={p.name} style={{ transitionDelay: `${i * 70}ms` }}>
              {"featured" in p && p.featured && <span className="pack-badge">{t.popular}</span>}
              <h3>{p.name}</h3>
              <p className="pack-price">{money(p.price, lang)} <small>{p.unit}</small></p>
              <ul>
                {p.features.map((f) => <li key={f}><CheckIcon /><span>{f}</span></li>)}
              </ul>
              <a className={`btn btn-block ${"featured" in p && p.featured ? "btn-primary" : "btn-ghost"}`} href="#booking">{t.bookNow}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="itinerary">
        <div className="section-head reveal">
          <p className="eyebrow dark">{t.itinEyebrow}</p>
          <h2>{t.itinTitle}</h2>
        </div>
        <ol className="timeline">
          {t.itinerary.map((i) => (
            <li className="reveal" key={i.day}>
              <span className="timeline-day">{i.day}</span>
              <div><h3>{i.title}</h3><p>{i.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="why-grid">
          {t.why.map(([h, p], i) => (
            <div className="reveal" key={h} style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="why-icon">{whyIcons[i]}</span>
              <h3>{h}</h3><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="reviews">
        <div className="section-head reveal">
          <p className="eyebrow dark">{t.revEyebrow}</p>
          <h2>{t.revTitle}</h2>
        </div>
        <div className="card-grid">
          {t.reviews.map((r, i) => (
            <blockquote className="review-card reveal" key={r.name} style={{ transitionDelay: `${i * 70}ms` }}>
              <p className="stars" aria-label="5 star rating">★★★★★</p>
              <p>“{r.text}”</p>
              <footer><span className="review-avatar" aria-hidden="true">{r.name.charAt(0)}</span><span><strong>{r.name}</strong><span>{r.place}</span></span></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section booking-section" id="booking">
        <div className="booking-copy reveal">
          <p className="eyebrow dark">{t.bookEyebrow}</p>
          <h2>{t.bookTitle}</h2>
          <p>{t.bookSub}</p>
          <ul className="contact-list">
            {t.contact.map((c, i) => <li key={c}>{contactIcons[i]}<span>{c}</span></li>)}
          </ul>
        </div>
        <BookingForm lang={lang} />
      </section>

      <section className="section" id="faq">
        <div className="section-head reveal">
          <p className="eyebrow dark">{t.faqEyebrow}</p>
          <h2>{t.faqTitle}</h2>
        </div>
        <div className="faq-list">
          {t.faqs.map((f) => (
            <details className="reveal" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo light" href="#top">
              <span className="logo-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>
              </span>
              <span className="logo-text">{t.brand}<span>{t.brandAccent}</span></span>
            </a>
            <p>{t.footerTag}</p>
          </div>
          <nav className="footer-col" aria-label="Footer menu">
            <h3>{t.footerExplore}</h3>
            <a href="#destinations">{t.footerNav[0]}</a>
            <a href="#packages">{t.footerNav[1]}</a>
            <a href="#itinerary">{t.nav[2]}</a>
            <a href="#reviews">{t.nav[3]}</a>
            <a href="#booking">{t.footerNav[2]}</a>
            <a href="#faq">{t.footerNav[3]}</a>
          </nav>
          <nav className="footer-col" aria-label={t.footerDest}>
            <h3>{t.footerDest}</h3>
            {t.destinations.map((d) => <a key={d.name} href="#destinations">{d.name}</a>)}
          </nav>
          <div className="footer-col">
            <h3>{t.footerContact}</h3>
            {t.contact.map((c) => <p key={c}>{c}</p>)}
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">{t.copyright}</p>
          <p className="credit">
            {t.builtBy}{" "}
            <a href="https://isahakdev.github.io/isahak-ali-3d-portfolio/" target="_blank" rel="noreferrer">Isahak Ali</a>
            {" · "}
            <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub</a>
            {" · "}
            <a href="https://isahakdev.github.io/isahak-ali-3d-portfolio/" target="_blank" rel="noreferrer">{t.portfolio}</a>
          </p>
        </div>
      </footer>

      {showTop && (
        <button
          className="to-top" type="button" aria-label={t.toTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
        </button>
      )}
    </main>
  );
}
