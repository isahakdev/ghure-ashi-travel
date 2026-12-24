"use client";

import { useState } from "react";

export type Lang = "bn" | "en";

const copy = {
  bn: {
    destinations: ["কক্সবাজার", "সাজেক ভ্যালি", "সেন্টমার্টিন", "বান্দরবান", "শ্রীমঙ্গল", "সুন্দরবন"],
    thanks: "ধন্যবাদ",
    sent: (place: string) =>
      `${place} ভ্রমণের জন্য আপনার বুকিং অনুরোধ পৌঁছেছে। আমাদের টিম শীঘ্রই ফোনে যোগাযোগ করে বিস্তারিত নিশ্চিত করবে।`,
    again: "আরেকটি অনুরোধ পাঠান",
    name: "আপনার নাম",
    namePh: "যেমন: রাহিম উদ্দিন",
    phone: "মোবাইল নম্বর",
    destination: "গন্তব্য",
    date: "যাত্রার তারিখ",
    travellers: "যাত্রী সংখ্যা",
    special: "বিশেষ অনুরোধ (ঐচ্ছিক)",
    specialPh: "হোটেলের ধরন, খাবার বা অন্য কিছু জানাতে চাইলে লিখুন…",
    submit: "বুকিং অনুরোধ পাঠান",
    note: "অনুরোধ পাঠাতে কোনো অগ্রিম টাকা লাগবে না। নিশ্চিতকরণের পর পেমেন্ট।",
  },
  en: {
    destinations: ["Cox's Bazar", "Sajek Valley", "Saint Martin", "Bandarban", "Sreemangal", "Sundarbans"],
    thanks: "Thank you",
    sent: (place: string) =>
      `Your booking request for ${place} has been received. Our team will call you soon to confirm the details.`,
    again: "Send another request",
    name: "Your name",
    namePh: "e.g. Rahim Uddin",
    phone: "Mobile number",
    destination: "Destination",
    date: "Travel date",
    travellers: "Number of travellers",
    special: "Special requests (optional)",
    specialPh: "Hotel type, food preferences, or anything else…",
    submit: "Send booking request",
    note: "No advance payment needed to send a request. Pay after confirmation.",
  },
} as const;

export default function BookingForm({ lang = "en" }: { lang?: Lang }) {
  const t = copy[lang];
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [placeIdx, setPlaceIdx] = useState(0);

  if (sent) {
    return (
      <div className="booking-success" role="status">
        <div className="success-badge"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></div>
        <h3>{t.thanks}{name ? `, ${name}` : ""}!</h3>
        <p>{t.sent(t.destinations[placeIdx])}</p>
        <button className="btn btn-ghost" onClick={() => setSent(false)}>
          {t.again}
        </button>
      </div>
    );
  }

  return (
    <form
      className="booking-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label>
        {t.name}
        <input required autoComplete="name" placeholder={t.namePh} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        {t.phone}
        <input required type="tel" autoComplete="tel" inputMode="tel" placeholder="01XXXXXXXXX" pattern="[0-9+ -]{11,15}" />
      </label>
      <label>
        {t.destination}
        <select value={placeIdx} onChange={(e) => setPlaceIdx(Number(e.target.value))}>
          {t.destinations.map((d, i) => (
            <option key={d} value={i}>{d}</option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          {t.date}
          <input required type="date" />
        </label>
        <label>
          {t.travellers}
          <input required type="number" min={1} max={50} defaultValue={2} />
        </label>
      </div>
      <label>
        {t.special}
        <textarea rows={3} placeholder={t.specialPh} />
      </label>
      <button className="btn btn-primary btn-block" type="submit" aria-describedby="booking-note">
        {t.submit}
      </button>
      <p className="form-note" id="booking-note">{t.note}</p>
    </form>
  );
}
