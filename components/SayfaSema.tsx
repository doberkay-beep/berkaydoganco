import type { Metadata } from "next";
import { AUTHOR_REF, PERSON_ID, SITE_URL } from "@/lib/site";

/* Sayfa kimliği (schema.org): sayfanın türü + kırıntı yolu. Ad ve açıklama sayfanın kendi metadata'sından gelir;
   burada yeni metin yazılmaz, başlık değişince burası da kendiliğinden değişir. */

type Tur = "WebPage" | "CollectionPage" | "ImageGallery" | "ProfilePage";
type Ust = { ad: string; yol: string };

const adres = (yol: string) => { const y = yol.replace(/^\/|\/$/g, ""); return y ? `${SITE_URL}/${y}/` : `${SITE_URL}/`; };

function baslik(m: Metadata): string {
  const t = m.title;
  if (typeof t === "string") return t;
  if (t && typeof t === "object") return ("absolute" in t && t.absolute) || ("default" in t && t.default) || "";
  return "";
}

export function SayfaSema({ meta, tur = "WebPage", dil, ust, konu, ek }: {
  meta: Metadata;
  tur?: Tur;
  /** Yazılmazsa adresten: /en/… → en, ötekiler tr. */
  dil?: string;
  /** Ana sayfa ile bu sayfa arasındaki basamak. */
  ust?: Ust;
  /** Sayfanın anlattığı şey (uygulama ya da kişi). */
  konu?: object;
  ek?: object;
}) {
  const yol = String(meta.alternates?.canonical ?? "/");
  const url = adres(yol);
  const inLanguage = dil ?? (yol.startsWith("/en/") ? "en" : "tr");
  const name = baslik(meta);
  const basamak = [{ ad: "Berkay Doğan", yol: inLanguage === "en" ? "/en/" : "/" }, ...(ust ? [ust] : []), { ad: name, yol }];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": tur,
        "@id": `${url}#sayfa`,
        url,
        name,
        ...(meta.description ? { description: meta.description } : {}),
        inLanguage,
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Berkay Doğan" },
        author: AUTHOR_REF,
        ...(konu ? { [tur === "ProfilePage" ? "mainEntity" : "about"]: konu } : {}),
        ...ek,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: basamak.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.ad, item: adres(b.yol) })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/* Uygulama kimlikleri: her dildeki sayfa aynı @id'yi gösterir. Yorum puanı yazılmaz (gerçek puan mağazada). */
const uygulama = (id: string, name: string, operatingSystem: string, applicationCategory: string, sameAs: string[]) => ({
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/${id}#app`,
  name,
  url: adres(`/${id}`),
  operatingSystem,
  applicationCategory,
  offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
  author: { "@id": PERSON_ID },
  sameAs,
});

export const HEREBY_APP = uygulama("hereby", "hereby.", "iOS, Android", "LifestyleApplication", [
  "https://apps.apple.com/app/id6825787016",
  "https://play.google.com/store/apps/details?id=co.berkaydogan.hereby",
]);
export const NOWBY_APP = uygulama("nowby", "nowby.", "iOS, iPadOS, macOS, tvOS, watchOS, Android, Windows", "MultimediaApplication", [
  "https://nowby.co/",
  "https://apps.apple.com/app/id6825787056",
  "https://play.google.com/store/apps/details?id=co.nowby.app",
  "https://apps.microsoft.com/detail/9PFGNB14G620",
]);
export const FRAMEBY_APP = uygulama("frameby", "frameby.", "iOS, iPadOS, macOS, tvOS, Android", "LifestyleApplication", [
  "https://apps.apple.com/app/frameby/id6839284183",
  "https://play.google.com/store/apps/details?id=co.berkaydogan.frameby",
]);
