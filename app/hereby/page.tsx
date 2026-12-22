import type { Metadata } from "next";
import { HerebyTanitim, HEREBY_TR } from "@/components/HerebyTanitim";
import { HerebyAppSchema } from "@/components/Schema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "hereby. — Not bırakma uygulaması: düşünceni bir yere bırak" },
  description: "Berkay Doğan'ın uygulaması hereby.: aklından geçen satırı geçtiğin yere bırak, yalnızca oraya gelen okusun. Birine bırakılan satırlar, şiir yürüyüşleri, zaman kapsülleri, kendine notlar. Beğeni yok, takipçi yok.",
  alternates: { canonical: "/hereby", languages: { tr: "/hereby", en: "/en/hereby" } },
  openGraph: { title: "hereby. — Düşünceni bir yere bırak", description: "Aklından geçen satırı geçtiğin yere bırak. Okumak için oraya gitmen gerek.", images: [{ url: "/hereby/paylasim-tr.jpg", width: 1200, height: 630, alt: "hereby. Düşünceni bir yere bırak." }] },
};

export default function HerebyPage() {
  return (
    <>
      <HerebyAppSchema />
      <HerebyTanitim m={HEREBY_TR} />
    </>
  );
}
