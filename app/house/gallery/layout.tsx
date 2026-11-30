import type { Metadata } from 'next';
import { StructuredData } from '@/app/components/StructuredData';
import { buildPageMetadata, getBreadcrumbJsonLd, getHouseGalleryJsonLd } from '@/app/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery – Abstract Guest House in Golets | Къща за гости Абстракт",
  description: "View real photos of Abstract Guest House in Golets, Lovech Province: Revival stone-and-timber architecture, authentic Hearth Room, spacious bedrooms, vintage brass bathroom, enclosed garden, and heated pool.",
  path: "/house/gallery",
  property: "house",
  aiSummary: "Curated high-resolution photographs of Abstract Guest House in Golets, Bulgaria: two-story Bulgarian Revival stone-and-timber facade with glazed veranda, outdoor hot jacuzzi, heated turquoise swimming pool, fireside mehana tavern, private infrared sauna, spacious timber-beamed bedrooms, modern ensuite bathrooms, covered BBQ dining pavilion, and snowy winter courtyard.",
  keywords: [
    "снимки Къща за гости Абстракт Голец",
    "галерия възрожденска къща с басейн Ловеч Троян",
    "интериор стая с огнище черги чардак",
    "Abstract Guest House photo gallery Golets Bulgaria",
    "Bulgarian Revival architecture guest house photos",
    "φωτογραφίες Ξενώνας Abstract Γκόλετς"
  ],
  ogImage: "/Images/House/house-facade-pool-courtyard.jpg",
  ogAlt: "Abstract Guest House facade, glazed veranda, green courtyard, and heated pool",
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
            { name: "Photo Gallery", path: "/house/gallery" },
          ]),
          getHouseGalleryJsonLd(),
        ]}
      />
      {children}
    </>
  );
}
