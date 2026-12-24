import type { Metadata } from "next";
import { NowbyYasal, h2 } from "@/components/NowbyYasal";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy — nowby." },
  description: "What information the nowby. app uses and why: no account, no location, no ads and no tracking.",
  alternates: { canonical: "/en/nowby/privacy", languages: { tr: "/nowby/gizlilik", en: "/en/nowby/privacy" } },
};

export default function PrivacyPage() {
  return (
    <NowbyYasal en baslik="Privacy policy" guncelleme="December 23, 2026">
      <p>nowby. is developed by Berkay Doğan. This page explains what information the nowby. apps on iPhone, iPad, Mac, Apple TV, Apple Watch, Android and Windows, and the nowby. Alexa skill, use and why.</p>
      <h2 style={h2}>No account</h2>
      <p>nowby. doesn't ask you to sign up. Your name, email, phone number or precise location is never collected. (The application form for station owners is the only exception; see "Station applications" below.)</p>
      <h2 style={h2}>Radio streams</h2>
      <p>When you listen to a station, the stream is played directly from that station's own server; like any internet connection, the station sees your IP address. For some stations, nowby.co only redirects you to the station's official stream address; the stream never passes through our servers. The stream itself is never recorded anywhere; how listens are counted is explained under "Listening counts" below.</p>
      <h2 style={h2}>Listening counts</h2>
      <p>nowby. counts listens so it can tell stations how often they are listened to through nowby.</p>
      <p>In the iPhone, iPad, Mac, Apple TV, Apple Watch and Android apps, when a station starts playing, only which station started playing, on which platform, is sent to the server. No device identifier, random number or anything that could identify you is sent.</p>
      <p>On nowby.co and in the Windows app (which opens nowby.co), when you play a station, a random number is kept in your browser to filter out repeats from the same browser; it is stored with the station and the time, and is not linked to your name, email or anything else.</p>
      <p>These records are only used as totals per station; only totals (e.g. "120 listens last month") may be shared with stations that have given permission. They are kept for at most 24 months.</p>
      <h2 style={h2}>Visit counts on nowby.co</h2>
      <p>nowby.co uses Vercel's visit counter to count which pages are opened and how many times the store buttons are pressed. The counter records the page, the site you came from, your country, region and city, device type, operating system and browser. For store buttons it also records which store it was and where on the page the button sits.</p>
      <p>No third-party cookies are used for this, and your name or email is never asked for. To avoid counting the same visitor twice, a temporary code is made from the connection details; it is deleted after 24 hours. The apps themselves don't contain this counter; it only runs when nowby.co pages are opened (including in the Windows app and in pages the iPhone app opens from nowby.co).</p>
      <h2 style={h2}>Song information and search</h2>
      <p>The songs playing on the radio come from nowby.co. Searches you make in the app are sent to the server to fetch results and are not stored. To show the cover of the song that is playing, the app sends only the song and artist name to Apple's iTunes search service; the request contains nothing that identifies you, and like any internet connection, Apple sees your IP address.</p>
      <h2 style={h2}>Alexa</h2>
      <p>When you use the nowby. Alexa skill ("Alexa, open now by"), your voice goes to Amazon and is handled under Amazon's own privacy terms; we never receive the recording. Amazon sends us only the text of your request (for example "play FM4" or "what's playing"), your language and the name of the station currently playing. We use this only to start the station you asked for and to tell you the song that is on, and we don't store it. The anonymous user and device identifiers Amazon includes with every request are not read or kept. Listening through Alexa is not counted. The skill asks for no account linking, location, contacts or other permissions.</p>
      <h2 style={h2}>Station notes</h2>
      <p>Short notes you leave under a station are public and stored anonymously; who wrote them is not recorded. Notes that break the rules are removed. Hearts you send are shown live to other listeners and are not stored.</p>
      <h2 style={h2}>"Listening with you" and Listen together</h2>
      <p>To show how many people are listening to the same station, the app uses a random number unique to your device. It is shared only live, while you listen; it is never stored and is not linked to you. Listen-together rooms also work with a random code, only while the room is open.</p>
      <h2 style={h2}>Move your favorites (optional)</h2>
      <p>If you choose, you can back up your favourites, saved songs and followed artists with a random code (memory code). In earlier versions this section was called "Memory code", and "Saved songs" was called "Song Catches". The backup is stored on the server, linked only to that code; anyone who knows the code can restore it, so don't share it. To have your backup deleted, just send your code to hello@berkaydogan.co.</p>
      <h2 style={h2}>Song notifications (optional)</h2>
      <p>If you turn on "Let me know when a song I love plays" or "Notify me when it plays" (previously "Waiting"; iPhone app only), the app sends the server the notification token Apple gives this device, your language and time zone, the names of your saved songs and the artists you follow, and, if you are waiting for a song, its name. No account, name, email or location is sent. Your time zone is used to avoid sending notifications between 11 pm and 9 am. Notifications are delivered through Apple's push notification service. This list is used only to notify you when that song or artist starts playing on a station. Waiting for a song ends by itself after 30 days. When you turn notifications off and you are not waiting for a song, your list is deleted from the server at once; it is also deleted automatically if you don't open the app for 90 days. A record of sent notifications is kept for 3 days so the same notification is not sent twice.</p>
      <h2 style={h2}>Station suggestions and wrong-song reports</h2>
      <p>The text of a suggestion or report you send is stored anonymously for review.</p>
      <h2 style={h2}>Station applications (for station owners)</h2>
      <p>If the owner or a representative of a station fills in the form at nowby.co/radyonu-ekle, we store: the station's name, website and stream address, a contact email, optionally a name and role, city and country, a note, the permission given and the date of the application. This is used only to review the application, reply by email and keep a record of the permission; it is never shown publicly or shared. If the station is added to nowby., the details are kept for as long as the station is listed, as proof of permission; if it is not added, they are deleted 6 months after the application. To withdraw permission or have the details deleted, just write to hello@nowby.co.</p>
      <h2 style={h2}>What stays on your device</h2>
      <p>Your favourites, saved songs, listening time, radio alarm and settings are stored only on your device. To sync them between your devices, Apple's iCloud is used; this data stays in your iCloud account and never reaches us. The connection between Apple Watch and iPhone and the Home Screen widget also work only between your devices. Radio alarm notifications are created on your phone. On Android this data is not synced and is not included in your phone's backup; it stays only on your phone. If you turn on song notifications, only the song and artist names described above are sent to the server.</p>
      <h2 style={h2}>No ads or tracking</h2>
      <p>nowby. shows no ads and uses no advertising tools, and the apps themselves contain no third-party analytics (visit counts on nowby.co are explained above). It doesn't track you across other apps or websites, and doesn't sell your data. nowby. counts songs and listens, not people.</p>
      <h2 style={h2}>The "Get the book" link</h2>
      <p>The "Get the book" link, found in "What should I listen to?" (previously "Frequency Fortune") and on the Books page (shown when the app is in Turkish), opens the book's Kitapyurdu page by way of berkaydogan.co. berkaydogan.co counts how many times the link is tapped, only by app and book; it doesn't know who you are, which device you use or which line you read. nowby. sends nothing for this; the count happens on the site when the link opens in your browser. What happens on Kitapyurdu is covered by Kitapyurdu's own privacy policy.</p>
      <h2 style={h2}>Where is the data?</h2>
      <p>Station notes, listening records, memory-code backups, reports and station applications are stored on Supabase servers in Japan (Tokyo); the song-notification list and notification token are stored on a Hetzner server in Germany (Falkenstein); the nowby.co website runs on Vercel.</p>
      <h2 style={h2}>Your rights</h2>
      <p>The data controller is Berkay Doğan. You can ask what data is processed, request a copy, correction or deletion, or object to processing at any time by writing to hello@berkaydogan.co. Data is processed to provide the service and to review content that breaks the rules; it is never used for advertising, profiling or marketing.</p>
      <h2 style={h2}>For users in the European Economic Area, the UK and Switzerland (GDPR)</h2>
      <p><em>Data controller:</em> Berkay Doğan, Istanbul, Türkiye (contact: hello@berkaydogan.co).</p>
      <p><em>Legal basis.</em> We rely on these grounds under Article 6 GDPR:</p>
      <p>Playing stations, showing songs, search, station notes, suggestions and reports. Basis: performance of a contract (Art. 6(1)(b)).</p>
      <p>Listening counts and the random number used on nowby.co to filter repeats. Basis: our legitimate interest in telling stations how often they are listened to (Art. 6(1)(f)). No one is identified by them.</p>
      <p>Visit counts on nowby.co. Basis: our legitimate interest in understanding which pages are useful (Art. 6(1)(f)).</p>
      <p>Station applications. Basis: steps taken at the station owner's request to add the station, and our legitimate interest in keeping a record of the permission (Art. 6(1)(b) and (f)).</p>
      <p>Song notifications and the memory-code backup. Basis: your consent (Art. 6(1)(a)). Turn notifications off, or send us your memory code, to withdraw it at any time.</p>
      <p><em>Transfers.</em> Station notes, listening records, memory-code backups, reports and station applications are stored in Japan, a country the European Commission has recognised as providing adequate protection. The song-notification list is stored in Germany (EU). The nowby.co website runs on Vercel in the United States; Vercel is certified under the EU-U.S. Data Privacy Framework, including its UK Extension and the Swiss-U.S. framework.</p>
      <p><em>Your rights.</em> You have the right to access your data, get a copy in a portable format, have it corrected or deleted, restrict or object to its processing, and withdraw consent. Write to hello@berkaydogan.co; we reply within one month.</p>
      <p><em>Complaints.</em> You also have the right to lodge a complaint with a data protection authority, in particular in the country where you live, work or where you think the problem occurred.</p>
      <p><em>No automated decisions.</em> nowby. makes no decisions about you based solely on automated processing, and does no profiling.</p>
    </NowbyYasal>
  );
}
