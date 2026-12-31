import type { Metadata } from "next";
import { HerebySayfa, h2 } from "@/components/HerebySayfa";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy — hereby." },
  description: "What information the Hereby app uses and why: approximate location, the traces you leave, no ads and no tracking.",
  alternates: { canonical: "/en/hereby/privacy", languages: { tr: "/hereby/gizlilik", en: "/en/hereby/privacy" } },
};

export default function PrivacyPage() {
  return (
    <HerebySayfa en ust="Hereby" baslik="Privacy policy" guncelleme="December 31, 2026">
      <p>Hereby is developed by Berkay Doğan. This page explains what information the app uses and why.</p>
      <h2 style={h2}>Account</h2>
      <p>Hereby doesn't ask you to sign up. When the app opens, an anonymous identity unique to your phone is created. Your name, email or phone number is never collected. On iPhone this identity is kept in your phone's Keychain, so your traces stay yours even if you delete and reinstall the app. On Android it is kept in the app's own storage on your phone.</p>
      <p>The Android app keeps its on-device data out of Google backups and does not move it to a new phone. The anonymous identity and the records about places you are often at, described below, stay on that phone only. So if you reinstall the app or change phones, you start with a new anonymous identity; your old traces stay where they are, but no longer show as yours.</p>
      <h2 style={h2}>Location</h2>
      <p>Your location is used to show traces near you and to set where the traces you leave are placed. Your current location is never shown to other users and is not stored on the server. When you leave a trace or a line, the location of that place is stored to about 10 meters; to other users it is shown as an approximate area of about 150 meters rather than an exact point.</p>
      <p>To warn you before you leave a trace at places you are often at (such as your home or school), how many different days you've been in an area is kept only on your phone and is never sent to any server.</p>
      <h2 style={h2}>Nearby notifications (optional, iPhone)</h2>
      <p>For now this setting exists only on iPhone; the Android version does not use your location in the background. The "Let me know when a trace is nearby" setting is off by default. If you turn it on, your location is used in the background, only on significant location changes (about every 500 meters): the app asks the server whether there is a trace you can open nearby and notifies you if there is. Your location is not stored in these requests. You can turn the setting off at any time.</p>
      <h2 style={h2}>Trace walks (optional, iPhone)</h2>
      <p>If you tap "Start the walk" on a trace walk, your precise location is used for the length of the walk, including while the app is closed, to show the distance to the next stop on your Lock Screen and in the Dynamic Island. This is worked out on your phone, and this location is not stored. While the walk is on, a location indicator appears at the top of the screen. The walk stops when you tap "End walk", when every stop on the walk has been read, or after 4 hours at most.</p>
      <h2 style={h2}>Pen name (optional)</h2>
      <p>You can choose a pen name and sign your traces with it; you're asked each time. It appears only on traces you sign, to people who read them; you can't search by pen name. Someone who reads one of your signed traces in place can see the approximate locations (to about 150 metres) of your other signed traces on a map; never their text, and nothing you left in the last 48 hours. You can turn this off in Account and privacy. If you remove it, your past signatures become anonymous too.</p>
      <h2 style={h2}>Notes to self and time capsules</h2>
      <p>Traces you leave with the "Only me" option are visible only to you; to remind you when you return, their exact point is stored and never shown to any other user. The reminder works only if you have turned on nearby notifications and your phone allows it; the check happens on your phone and your location is not sent to the server. Time capsules cannot be read by anyone until their opening date.</p>
      <h2 style={h2}>Traces and replies you leave</h2>
      <p>The lines you write are stored with the approximate location where you left them and are shown anonymously to users who come to that place. Who wrote them is never shown to any user.</p>
      <h2 style={h2}>Photos (optional)</h2>
      <p>You can add a photo to a trace. The photo is resized and saved again on your phone; in the process its location and device information (EXIF) is removed and never reaches the server. The photo is stored in a storage area that anyone with its link can open, and it is shown with your trace to the people who read it.</p>
      <p>Photos are reviewed before they are published. A notification is sent to Berkay Doğan for review; it goes through the ntfy.sh service and contains the photo's link, but nothing about who you are. A photo that isn't approved is hidden, and the text of your trace stays visible. When you choose Delete my data, your photos are deleted from storage too.</p>
      <h2 style={h2}>Leave it for someone</h2>
      <p>When you leave a line for a particular person, a random code and link are created. Only the person you share the link with can open it. The person who opens it sees the neighbourhood and an approximate area of about 150 meters where the line was left. Who opened the link is recorded with their anonymous identity; you are only shown whether and when your line was read, never who read it.</p>
      <h2 style={h2}>writtenby. (the Book tab)</h2>
      <p>The lines you write in the Book tab are stored with the location and neighbourhood name of where you wrote them and are shown anonymously to users who come to that place. Print permission is for people aged 18 and over and is off by default. Lines you give permission for may be compiled by Berkay Doğan into the book printed once the year is over; you appear under your pen name or anonymously. Until the book goes to print, you can revoke permission or withdraw your line entirely.</p>
      <p>The book may be sold; contributors aren't paid. While the book is being made, a volunteer who reads your language may see a line you've allowed to be printed. The volunteer sees only the line, its date and its question, never your anonymous identity or your location. If you withdraw your line after the book is printed, it can't be removed from printed copies.</p>
      <h2 style={h2}>Attaching a song</h2>
      <p>If you attach the song playing on the radio to a trace, the song and station names are stored with the trace. The song list comes from nowby.co; nothing about you is sent in the process.</p>
      <h2 style={h2}>The Reckoning</h2>
      <p>Your answers to the night questions are stored only on your phone and are never sent to any server. If you choose to leave an answer as a trace, only that line is shared.</p>
      <h2 style={h2}>Reports and blocks</h2>
      <p>Traces you report and the reason, and book lines you report, are recorded for review. A notification is sent to Berkay Doğan through the ntfy.sh service. It contains only the reason and the number of reports; it doesn't contain the text, who wrote it or who reported it. When many traces are left in one day, a notification is also sent for approval; it contains the trace's neighbourhood, its type and approval buttons. A record of the people you block is kept so their traces, replies and book lines aren't shown to you; the blocked person doesn't know.</p>
      <h2 style={h2}>No ads, no tracking</h2>
      <p>Hereby shows no ads, doesn't track you across other apps or websites, and doesn't sell your data.</p>
      <h2 style={h2}>The "Get the book" link</h2>
      <p>On "Author's trace" cards that come from Berkay Doğan's books, the "Get the book" link opens the book's Kitapyurdu page by way of berkaydogan.co. berkaydogan.co counts how many times the link is tapped, only by app and book; it doesn't know who you are, your device, your location or which trace you opened. Hereby sends nothing for this; the count happens on the site when the link opens in your browser. What happens on Kitapyurdu is covered by Kitapyurdu's own privacy policy.</p>
      <h2 style={h2}>Where is your data?</h2>
      <p>Data is stored on servers in the European Union (Frankfurt), using Supabase infrastructure.</p>
      <p>So that nothing is lost, an encrypted backup is made every night. Backups are kept for 30 days only on our own server in Germany, then deleted. Only the key held by Berkay Doğan can open them.</p>
      <h2 style={h2}>Deletion</h2>
      <p>In the app, My traces → Delete my data permanently deletes all your traces, replies, photos and your anonymous identity. Deleted data also disappears from the encrypted backups within 30 days at most.</p>
      <h2 style={h2}>Notice under Turkish data protection law (KVKK)</h2>
      <p><strong>Data controller:</strong> Berkay Doğan (contact: hello@berkaydogan.co).</p>
      <p><strong>Data processed:</strong> an anonymous identifier unique to your phone; the text, date, location and neighbourhood name of the traces, replies and writtenby. lines you leave; your print permission choice and, if you gave it, the date, your phone's language, the app version and which permission text you agreed to; your optional pen name; photos you add to traces; records of who opened "Leave it for someone" links; report and block records. No identity information such as name, email or phone number is processed.</p>
      <p><strong>Purpose and legal basis:</strong> data is processed to provide the Hereby service (Law No. 6698, Art. 5/2-c, performance of a contract) and to keep users safe and review content that breaks the rules (Art. 5/2-f, legitimate interest). It is never processed for advertising, profiling or sale.</p>
      <p><strong>Transfer:</strong> data is stored on servers in Germany (European Union) using Supabase infrastructure for hosting and Hetzner infrastructure for encrypted backups, which means it is transferred abroad. Photo, report and daily limit notifications are delivered through the ntfy.sh service; what they contain is described above, and nothing in them says who you are. Lines you've allowed to be printed may be shown to a volunteer reader as described above, and are published in the book. Beyond this, data is not shared with any other third party, except with competent authorities where legally required.</p>
      <p><strong>Retention:</strong> your traces and replies are kept until you delete them or they are removed for breaking the rules. When you choose Delete my data, everything is permanently deleted along with your anonymous identity. Encrypted backups are kept for 30 days; deleted data leaves the backups within 30 days at most.</p>
      <p><strong>Your rights (Art. 11):</strong> you have the right to learn whether your data is processed, to request information, to learn the purpose of processing, to know who it is transferred to, to request correction or deletion, to object, and to claim compensation for any damage. Write to hello@berkaydogan.co; you will receive a reply within 30 days at the latest. Because Hereby works with anonymous identities, you may need to tell us which trace your request is about.</p>
      <h2 style={h2}>For users in the European Economic Area, the UK and Switzerland (GDPR)</h2>
      <p><em>Data controller:</em> Berkay Doğan, Istanbul, Türkiye (contact: hello@berkaydogan.co).</p>
      <p><em>Legal basis.</em> We rely on these grounds under Article 6 GDPR:</p>
      <p>Providing Hereby: your anonymous identity, the traces, replies and writtenby. lines you leave and their location, "Leave it for someone" links. Basis: performance of a contract (Art. 6(1)(b)).</p>
      <p>Keeping Hereby safe and running: report and block records, photo review, encrypted backups. Basis: our legitimate interest in a safe, reliable service (Art. 6(1)(f)).</p>
      <p>Features you turn on yourself: nearby notifications (background location), your pen name, photos you add, print permission for writtenby. Basis: your consent (Art. 6(1)(a)). You can withdraw it at any time in the app, by turning the setting off, removing the pen name, deleting the photo or revoking print permission; this doesn't affect what happened before.</p>
      <p><em>Transfers.</em> Hereby's data, including the encrypted nightly backups, is stored only in Germany (EU).</p>
      <p><em>Your rights.</em> You have the right to access your data, get a copy in a portable format, have it corrected or deleted, restrict or object to its processing, and withdraw consent. Write to hello@berkaydogan.co; we reply within one month. Because Hereby uses anonymous identities, you may need to tell us which trace your request is about.</p>
      <p><em>Complaints.</em> You also have the right to lodge a complaint with a data protection authority, in particular in the country where you live, work or where you think the problem occurred.</p>
      <p><em>No automated decisions.</em> Hereby makes no decisions about you based solely on automated processing, and does no profiling.</p>
    </HerebySayfa>
  );
}
