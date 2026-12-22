import type { Metadata } from "next";
import { FramebyYasalSayfa, h2 } from "@/components/FramebyYasalSayfa";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy — frameby." },
  description: "What the frameby app uses: no account, no tracking, no personal data collected.",
  alternates: { canonical: "/en/frameby/privacy", languages: { tr: "/frameby/gizlilik" } },
};

export default function Page() {
  return (
    <FramebyYasalSayfa en baslik="Privacy policy" guncelleme="22 December 2026">
      <p>frameby is made by Berkay Doğan. This page explains what the app uses and why. In short: frameby collects no personal information from you.</p>
      <h2 style={h2}>No account</h2>
      <p>frameby needs no sign-up. It does not ask for your name, email, phone number or location, and it does not create an identifier for you.</p>
      <h2 style={h2}>Frames</h2>
      <p>The photographs belong to Berkay Doğan or come from public-domain archives. The app downloads the day’s frames from the frameby server and keeps them on your device. Your device’s IP address reaches the server in the process; it is not stored or linked to you.</p>
      <h2 style={h2}>Radio</h2>
      <p>The radio behind each frame plays straight from that station’s own stream; nothing is recorded. As with any internet radio, your IP address reaches the station’s server. The station list and the current song are read from nowby’s database; nothing about you is sent.</p>
      <h2 style={h2}>Weather</h2>
      <p>So that the frames follow Istanbul’s weather, the app gets Istanbul’s weather from Open-Meteo. Only Istanbul’s fixed coordinates are sent; your location and nothing else about you is sent.</p>
      <h2 style={h2}>frameby+ subscription</h2>
      <p>The subscription is bought and managed through Apple or Google Play. Your payment details stay with Apple or Google Play; we only see whether a subscription is active. Apple’s privacy policy: apple.com/legal/privacy.</p>
      <h2 style={h2}>The "Kitabı al" (Get the book) link</h2>
      <p>One frame a day carries a line from Berkay Doğan’s books. When the app is in Turkish, a "Kitabı al" (Get the book) link next to it opens the book’s Kitapyurdu page by way of berkaydogan.co. berkaydogan.co counts how many times the link is tapped, only by app and book; it doesn’t know who you are, which device you use or which line you read. frameby sends nothing for this; the count happens on the site when the link opens in your browser. What happens on Kitapyurdu is covered by Kitapyurdu’s own privacy policy.</p>
      <h2 style={h2}>No ads, no analytics, no tracking</h2>
      <p>frameby shows no ads, contains no analytics, does not track you across apps or websites, and sells no data.</p>
      <h2 style={h2}>For users in the European Economic Area, the UK and Switzerland (GDPR)</h2>
      <p>frameby collects no personal information from you. The only personal data that passes through is your device’s IP address when the app downloads frames; it is used only to deliver them, on the basis of our legitimate interest in running the app (Art. 6(1)(f)), and is not stored. Subscriptions are handled by Apple or Google Play as independent controllers under their own privacy policies.</p>
      <p>You have the right to access, correct or delete your data, and to object to its processing; write to hello@berkaydogan.co. You also have the right to lodge a complaint with a data protection authority, in particular in the country where you live, work or where you think the problem occurred.</p>
      <h2 style={h2}>Contact</h2>
      <p>Data controller: Berkay Doğan, hello@berkaydogan.co. Requests are answered within 30 days.</p>
    </FramebyYasalSayfa>
  );
}
