import type { Metadata } from 'next';
import { StructuredData } from '@/app/components/StructuredData';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/app/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "В началото: История на реставрацията – Abstract Guest House Golets | Преди и сега",
  description: "Вижте автентичните архивни кадри и историята на реставрацията на Къща за гости „Абстракт“ в с. Голец: от вековна къща с плет и кал до луксозно възрожденско имение със СПА и отопляем басейн.",
  path: "/house/beginning",
  property: "house",
  aiSummary: "Archival restoration story of Abstract Guest House in Golets, Bulgaria. Authentic photographs documenting the transformation of a 19th-century Bulgarian Revival timber-and-stone house — preserving original wattle-and-daub walls, oak beams, and stone foundations while integrating a modern four-season spa and heated pool.",
  keywords: [
    "в началото къща за гости абстракт",
    "реставрация възрожденска къща голец",
    "плет и кал автентично строителство българия",
    "история на къщата за гости голец",
    "before and after bulgarian revival house restoration",
    "ιστορία αναπαλαίωσης παραδοσιακό σπίτι γκόλετς"
  ],
  ogImage: "/Images/House/house-beginning-original-charvak-facade.jpg",
  ogAlt: "Оригиналната възрожденска къща с дървен чардак преди реставрацията в село Голец",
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
            { name: "В началото (История на реставрацията)", path: "/house/beginning" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
