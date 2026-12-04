import type { Metadata } from "next";
import { HerebyTanitim, HEREBY_TR } from "@/components/HerebyTanitim";
import { HerebyAppSchema } from "@/components/Schema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "hereby. — Düşünceni bir yere bırak · Konum tabanlı not uygulaması" },
  description: "Berkay Doğan'ın uygulaması hereby.: aklından geçen satırı geçtiğin yere bırak, yalnızca oraya gelen okusun. Birine bırakılan satırlar, şiir yürüyüşleri, zaman kapsülleri, kendine notlar. Beğeni yok, takipçi yok.",
  alternates: { canonical: "/hereby", languages: { tr: "/hereby", en: "/en/hereby" } },
  openGraph: { title: "hereby. — Düşünceni bir yere bırak", description: "Aklından geçen satırı geçtiğin yere bırak. Okumak için oraya gitmen gerek.", images: ["/hereby/vitrin-1.jpg"] },
};

export default function HerebyPage() {
  return (
    <>
      <HerebyAppSchema />
      <HerebyTanitim m={HEREBY_TR} />
    </>
  );
}
