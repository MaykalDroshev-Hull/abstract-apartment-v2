import type { Metadata } from 'next';
import { StructuredData } from '@/app/components/StructuredData';
import { buildPageMetadata, getBreadcrumbJsonLd, getHouseRatesJsonLd } from '@/app/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Whole-House Rental Rates & Policies – Abstract Guest House Golets",
  description: "Transparent whole-house rental pricing for Abstract Guest House in Golets (up to 14 guests): €310/night Nov–Mar (winter spa season), €360/night Apr–Oct (includes heated outdoor pool). All spa facilities, firewood & pets included.",
  path: "/house/rates",
  property: "house",
  aiSummary: "Whole-house rental rates for Abstract Guest House (up to 14 guests): €310/night (~606 BGN) November–March (winter spa season with hot jacuzzi, sauna, fireplace, pellet heating) and €360/night (~704 BGN) April–October (warm season including heated outdoor swimming pool). ~€22–€26 per person/night at full capacity. Rate includes exclusive estate access, firewood, Wi-Fi, 4 parking spots, and free pet stays.",
  keywords: [
    "цени Къща за гости Абстракт Голец",
    "наем на цяла къща за гости цена за сезон",
    "къща за гости 310 евро ноември март 360 евро април октомври",
    "къща за гости с отопляем басейн и топло джакузи цена",
    "къща за гости без такса за куче домашен любимец",
    "Abstract Guest House whole house rental rates Bulgaria",
      "private villa Bulgaria price per night 14 guests jacuzzi pool included",
    "τιμές ενοικίασης ολόκληρου ξενώνα Βουλγαρία σπα πισίνα"
  ],
  ogImage: "/Images/House/pool-turquoise-water-closeup.jpg",
  ogAlt: "Heated outdoor swimming pool at Abstract Guest House in Golets",
  siteName: "Abstract Guest House",
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData
        data={[
          getBreadcrumbJsonLd([
            { name: "Abstract Guest House", path: "/house" },
            { name: "Rates & Terms", path: "/house/rates" },
          ]),
          getHouseRatesJsonLd(),
        ]}
      />
      {children}
    </>
  );
}
