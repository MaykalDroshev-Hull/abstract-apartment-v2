export type GalleryCategory = 'all' | 'exterior' | 'pool' | 'hearth' | 'interior' | 'winter';

export interface PhotoItem {
  id: number;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  objectPosition?: string;
  title: {
    bg: string;
    el: string;
    en: string;
  };
  alt: {
    bg: string;
    el: string;
    en: string;
  };
}

export const MAIN_PHOTOS: PhotoItem[] = [
  {
    id: 1,
    src: '/Images/House/house-pool-courtyard-overview.jpg',
    category: 'pool',
    title: {
      bg: 'Открит отопляем басейн и ограден зелен двор',
      el: 'Θερμαινόμενη πισίνα και περιφραγμένος κήπος',
      en: 'Heated Outdoor Pool & Enclosed Courtyard Overview',
    },
    alt: {
      bg: 'Открит отопляем басейн и ограден зелен двор – Къща за гости Абстракт, с. Голец',
      el: 'Θερμαινόμενη πισίνα και περιφραγμένος κήπος – Ξενώνας Abstract, Γκόλετς',
      en: 'Heated Outdoor Pool & Enclosed Courtyard Overview – Abstract Guest House, Golets',
    },
  },
  {
    id: 2,
    src: '/Images/House/house-twilight-patio-mehana-entrance.jpg',
    category: 'exterior',
    title: {
      bg: 'Вечерен кът за отдих пред входа на механата',
      el: 'Βραδινό καθιστικό μπροστά στην είσοδο της ταβέρνας',
      en: 'Cozy Twilight Lounge Outside the Mehana Entrance',
    },
    alt: {
      bg: 'Вечерен кът за отдих пред входа на механата – Къща за гости Абстракт, с. Голец',
      el: 'Βραδινό καθιστικό μπροστά στην είσοδο της ταβέρνας – Ξενώνας Abstract, Γκόλετς',
      en: 'Cozy Twilight Lounge Outside the Mehana Entrance – Abstract Guest House, Golets',
    },
  },
  {
    id: 3,
    src: '/Images/House/house-annex-suite-timber-trusses-bed.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 1 – високи дървени ферми и двойно легло',
      el: 'Πανοραμικό Δωμάτιο 1 – ξύλινη οροφή και διπλό κρεβάτι',
      en: 'Panoramic Room 1 – Soaring Timber Roof Trusses & Double Bed',
    },
    alt: {
      bg: 'Панорамна стая 1 – високи дървени ферми и двойно легло – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 1 – ξύλινη οροφή και διπλό κρεβάτι – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 1 – Soaring Timber Roof Trusses & Double Bed – Abstract Guest House, Golets',
    },
  },
  {
    id: 4,
    src: '/Images/House/house-stone-stairs-courtyard-entry.jpg',
    category: 'exterior',
    title: {
      bg: 'Външно каменно стълбище към спалните на етажа',
      el: 'Πέτρινη εξωτερική σκάλα προς τα υπνοδωμάτια',
      en: 'Stone Exterior Staircase & Garden Courtyard Entry',
    },
    alt: {
      bg: 'Външно каменно стълбище към спалните на етажа – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινη εξωτερική σκάλα προς τα υπνοδωμάτια – Ξενώνας Abstract, Γκόλετς',
      en: 'Stone Exterior Staircase & Garden Courtyard Entry – Abstract Guest House, Golets',
    },
  },
  {
    id: 5,
    src: '/Images/House/house-hearth-room-wide-view.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – автентична атмосфера, легло и тъкани черги',
      el: 'Δωμάτιο με τζάκι – αυθεντική ατμόσφαιρα και υφαντά χαλιά',
      en: 'Hearth Room – Wide View with Clay Hearth, Bed & Cherga Rugs',
    },
    alt: {
      bg: 'Стая с огнище – автентична атмосфера, легло и тъкани черги – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – αυθεντική ατμόσφαιρα και υφαντά χαλιά – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Wide View with Clay Hearth, Bed & Cherga Rugs – Abstract Guest House, Golets',
    },
  },
  {
    id: 6,
    src: '/Images/House/house-firepit-wine-bbq-skewers.jpg',
    category: 'exterior',
    title: {
      bg: 'Вечер край огнището с вино и скара',
      el: 'Βράδυ δίπλα στη φωτιά με κρασί και μεζέδες',
      en: 'Fireside Evening with Red Wine & Grilled Delicacies',
    },
    alt: {
      bg: 'Вечер край огнището с вино и скара – Къща за гости Абстракт, с. Голец',
      el: 'Βράδυ δίπλα στη φωτιά με κρασί και μεζέδες – Ξενώνας Abstract, Γκόλετς',
      en: 'Fireside Evening with Red Wine & Grilled Delicacies – Abstract Guest House, Golets',
    },
  },
  {
    id: 7,
    src: '/Images/House/house-large-room-bed-and-windows.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – спалня, диван и светли прозорци',
      el: 'Μεγάλο δωμάτιο – κρεβάτι, καναπές και φωτεινά παράθυρα',
      en: 'Large Room – Double Bed, Sofa & Sunlit Windows',
    },
    alt: {
      bg: 'Голяма стая – спалня, диван и светли прозорци – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – κρεβάτι, καναπές και φωτεινά παράθυρα – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Room – Double Bed, Sofa & Sunlit Windows – Abstract Guest House, Golets',
    },
  },
  {
    id: 8,
    src: '/Images/House/house-stone-firepit-lounge-terrace.jpg',
    category: 'exterior',
    title: {
      bg: 'Каменно огнище и кът за релакс до джакузито',
      el: 'Πέτρινη εστία φωτιάς και καθιστικό δίπλα στο τζακούζι',
      en: 'Stone Firepit Lounge Terrace Beside the Jacuzzi',
    },
    alt: {
      bg: 'Каменно огнище и кът за релакс до джакузито – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινη εστία φωτιάς και καθιστικό δίπλα στο τζακούζι – Ξενώνας Abstract, Γκόλετς',
      en: 'Stone Firepit Lounge Terrace Beside the Jacuzzi – Abstract Guest House, Golets',
    },
  },
  {
    id: 9,
    src: '/Images/House/house-bathroom-panoramic-room-2.jpg',
    category: 'interior',
    title: {
      bg: 'Самостоятелна баня към Панорамна стая 2 с естествен камък',
      el: 'Ιδιωτικό μπάνιο στο Πανοραμικό Δωμάτιο 2 με φυσική πέτρα',
      en: 'Modern En-Suite Bathroom (Panoramic Room 2) with Natural Stone',
    },
    alt: {
      bg: 'Самостоятелна баня към Панорамна стая 2 с естествен камък – Къща за гости Абстракт, с. Голец',
      el: 'Ιδιωτικό μπάνιο στο Πανοραμικό Δωμάτιο 2 με φυσική πέτρα – Ξενώνας Abstract, Γκόλετς',
      en: 'Modern En-Suite Bathroom (Panoramic Room 2) with Natural Stone – Abstract Guest House, Golets',
    },
  },
  {
    id: 10,
    src: '/Images/House/house-bathroom-floor-vintage-tiles.jpg',
    category: 'interior',
    title: {
      bg: 'Етажна баня в ретро стил с бронзови плочки и душ',
      el: 'Μπάνιο ορόφου σε ρετρό στυλ με ντους',
      en: 'Shared Floor Bathroom with Vintage Bronze Tiles & Shower',
    },
    alt: {
      bg: 'Етажна баня в ретро стил с бронзови плочки и душ – Къща за гости Абстракт, с. Голец',
      el: 'Μπάνιο ορόφου σε ρετρό στυλ με ντους – Ξενώνας Abstract, Γκόλετς',
      en: 'Shared Floor Bathroom with Vintage Bronze Tiles & Shower – Abstract Guest House, Golets',
    },
  },
  {
    id: 11,
    src: '/Images/House/house-veranda-chardak-woven-rug.jpg',
    category: 'interior',
    title: {
      bg: 'Коридорче – остъклен чардак с пъстра тъкана черга',
      el: 'Διάδρομος – κλειστή βεράντα με πολύχρωμο υφαντό χαλί',
      en: 'Glazed Corridor – Sunlit Veranda with Traditional Woven Rug',
    },
    alt: {
      bg: 'Коридорче – остъклен чардак с пъстра тъкана черга – Къща за гости Абстракт, с. Голец',
      el: 'Διάδρομος – κλειστή βεράντα με πολύχρωμο υφαντό χαλί – Ξενώνας Abstract, Γκόλετς',
      en: 'Glazed Corridor – Sunlit Veranda with Traditional Woven Rug – Abstract Guest House, Golets',
    },
  },
  {
    id: 12,
    src: '/Images/House/house-pool-courtyard-stone-walkway.jpg',
    category: 'pool',
    title: {
      bg: 'Отопляем басейн с каменна алея в двора',
      el: 'Θερμαινόμενη πισίνα με πέτρινο μονοπάτι',
      en: 'Heated Pool & Flagstone Courtyard Walkway',
    },
    alt: {
      bg: 'Отопляем басейн с каменна алея в двора – Къща за гости Абстракт, с. Голец',
      el: 'Θερμαινόμενη πισίνα με πέτρινο μονοπάτι – Ξενώνας Abstract, Γκόλετς',
      en: 'Heated Pool & Flagstone Courtyard Walkway – Abstract Guest House, Golets',
    },
  },
  {
    id: 13,
    src: '/Images/House/house-mehana-wide-pellet-fireplace.jpg',
    category: 'hearth',
    title: {
      bg: 'Традиционна механа с камина на пелети и каменни стени',
      el: 'Παραδοσιακή ταβέρνα με τζάκι πέλλετ και πέτρινους τοίχους',
      en: 'Traditional Mehana Tavern with Pellet Fireplace & Stone Walls',
    },
    alt: {
      bg: 'Традиционна механа с камина на пелети и каменни стени – Къща за гости Абстракт, с. Голец',
      el: 'Παραδοσιακή ταβέρνα με τζάκι πέλλετ και πέτρινους τοίχους – Ξενώνας Abstract, Γκόλετς',
      en: 'Traditional Mehana Tavern with Pellet Fireplace & Stone Walls – Abstract Guest House, Golets',
    },
  },
  {
    id: 14,
    src: '/Images/House/house-annex-suite-glass-doors-courtyard.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 1 – френски прозорци с излаз към двора',
      el: 'Πανοραμικό Δωμάτιο 1 – μεγάλες τζαμαρίες προς τον κήπο',
      en: 'Panoramic Room 1 – Floor-to-Ceiling Glass Doors & Sofa Nook',
    },
    alt: {
      bg: 'Панорамна стая 1 – френски прозорци с излаз към двора – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 1 – μεγάλες τζαμαρίες προς τον κήπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 1 – Floor-to-Ceiling Glass Doors & Sofa Nook – Abstract Guest House, Golets',
    },
  },
  {
    id: 15,
    src: '/Images/House/house-courtyard-facade-lawn-path.jpg',
    category: 'exterior',
    title: {
      bg: 'Дворът и двуетажната къща откъм градината',
      el: 'Ο κήπος και η πρόσοψη του ξενώνα',
      en: 'Manicured Courtyard Lawn Facing the Main House',
    },
    alt: {
      bg: 'Дворът и двуетажната къща откъм градината – Къща за гости Абстракт, с. Голец',
      el: 'Ο κήπος και η πρόσοψη του ξενώνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Manicured Courtyard Lawn Facing the Main House – Abstract Guest House, Golets',
    },
  },
  {
    id: 16,
    src: '/Images/House/house-hearth-room-fireplace-nook.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – глинено огнище и уютен кът за сядане',
      el: 'Δωμάτιο με τζάκι – παραδοσιακή εστία και καναπές',
      en: 'Hearth Room – Authentic Open Clay Fireplace & Sofa Nook',
    },
    alt: {
      bg: 'Стая с огнище – глинено огнище и уютен кът за сядане – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – παραδοσιακή εστία και καναπές – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Authentic Open Clay Fireplace & Sofa Nook – Abstract Guest House, Golets',
    },
  },
  {
    id: 17,
    src: '/Images/House/house-bbq-pavilion-timber-entrance.jpg',
    category: 'exterior',
    title: {
      bg: 'Вход към големия покрит барбекю навес',
      el: 'Είσοδος στο μεγάλο στεγασμένο μπάρμπεκιου',
      en: 'Covered Timber BBQ Pavilion Exterior Entrance',
    },
    alt: {
      bg: 'Вход към големия покрит барбекю навес – Къща за гости Абстракт, с. Голец',
      el: 'Είσοδος στο μεγάλο στεγασμένο μπάρμπεκιου – Ξενώνας Abstract, Γκόλετς',
      en: 'Covered Timber BBQ Pavilion Exterior Entrance – Abstract Guest House, Golets',
    },
  },
  {
    id: 18,
    src: '/Images/House/house-bedroom-revival-suite-carved-wood.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – възрожденски стил, диван и масивен гардероб',
      el: 'Μεγάλο δωμάτιο – παραδοσιακό στυλ, καναπές και ξύλινη ντουλάπα',
      en: 'Large Room – Revival Bedroom with Sofa, Rug & Solid Wood Wardrobe',
    },
    alt: {
      bg: 'Голяма стая – възрожденски стил, диван и масивен гардероб – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – παραδοσιακό στυλ, καναπές και ξύλινη ντουλάπα – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Room – Revival Bedroom with Sofa, Rug & Solid Wood Wardrobe – Abstract Guest House, Golets',
    },
  },
  {
    id: 19,
    src: '/Images/House/house-firepit-courtyard-veranda-view.jpg',
    category: 'exterior',
    title: {
      bg: 'Каменно огнище с изглед към къщата и басейна',
      el: 'Πέτρινη εστία με θέα το σπίτι και την πισίνα',
      en: 'Stone Firepit Overlooking Pool & Glazed Veranda',
    },
    alt: {
      bg: 'Каменно огнище с изглед към къщата и басейна – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινη εστία με θέα το σπίτι και την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Stone Firepit Overlooking Pool & Glazed Veranda – Abstract Guest House, Golets',
    },
  },
  {
    id: 20,
    src: '/Images/House/house-panoramic-room-2-wide-bed-sofa.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – просторна спалня с каменна стена и диван',
      el: 'Πανοραμικό Δωμάτιο 2 – ευρύχωρο υπνοδωμάτιο με πέτρα και καναπέ',
      en: 'Panoramic Room 2 – Wide View with Double Bed, Sofa & Stone Wall',
    },
    alt: {
      bg: 'Панорамна стая 2 – просторна спалня с каменна стена и диван – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – ευρύχωρο υπνοδωμάτιο με πέτρα και καναπέ – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Wide View with Double Bed, Sofa & Stone Wall – Abstract Guest House, Golets',
    },
  },
  {
    id: 21,
    src: '/Images/House/house-bathroom-floor-mirror-vanity.jpg',
    category: 'interior',
    title: {
      bg: 'Етажна баня – месингово огледало и мивка',
      el: 'Μπάνιο ορόφου – μπρούτζινος καθρέφτης και νιπτήρας',
      en: 'Shared Floor Bathroom with Ornate Mirror & Classic Vanity',
    },
    alt: {
      bg: 'Етажна баня – месингово огледало и мивка – Къща за гости Абстракт, с. Голец',
      el: 'Μπάνιο ορόφου – μπρούτζινος καθρέφτης και νιπτήρας – Ξενώνας Abstract, Γκόλετς',
      en: 'Shared Floor Bathroom with Ornate Mirror & Classic Vanity – Abstract Guest House, Golets',
    },
  },
  {
    id: 22,
    src: '/Images/House/house-corridor-doors-seating-nook.jpg',
    category: 'interior',
    title: {
      bg: 'Коридорче – вход към спалните на етажа и масичка за кафе',
      el: 'Διάδρομος – είσοδος στα υπνοδωμάτια και γωνιά καφέ',
      en: 'Glazed Corridor – Bedroom Entrances & Vintage Coffee Corner',
    },
    alt: {
      bg: 'Коридорче – вход към спалните на етажа и масичка за кафе – Къща за гости Абстракт, с. Голец',
      el: 'Διάδρομος – είσοδος στα υπνοδωμάτια και γωνιά καφέ – Ξενώνας Abstract, Γκόλετς',
      en: 'Glazed Corridor – Bedroom Entrances & Vintage Coffee Corner – Abstract Guest House, Golets',
    },
  },
  {
    id: 23,
    src: '/Images/House/house-firepit-wine-glasses-pool.jpg',
    category: 'exterior',
    title: {
      bg: 'Чаша червено вино край огъня и басейна',
      el: 'Κόκκινο κρασί δίπλα στη φωτιά και την πισίνα',
      en: 'Red Wine & Platter by the Courtyard Firepit',
    },
    alt: {
      bg: 'Чаша червено вино край огъня и басейна – Къща за гости Абстракт, с. Голец',
      el: 'Κόκκινο κρασί δίπλα στη φωτιά και την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Red Wine & Platter by the Courtyard Firepit – Abstract Guest House, Golets',
    },
  },
  {
    id: 24,
    src: '/Images/House/house-mehana-kitchen-counter-dining.jpg',
    category: 'hearth',
    title: {
      bg: 'Механа – оборудвана кухня, камина на пелети и трапезария',
      el: 'Ταβέρνα – εξοπλισμένη κουζίνα, τζάκι πέλλετ και τραπεζαρία',
      en: 'Mehana Tavern – Full Kitchen, Pellet Fireplace & Dining Hall',
    },
    alt: {
      bg: 'Механа – оборудвана кухня, камина на пелети и трапезария – Къща за гости Абстракт, с. Голец',
      el: 'Ταβέρνα – εξοπλισμένη κουζίνα, τζάκι πέλλετ και τραπεζαρία – Ξενώνας Abstract, Γκόλετς',
      en: 'Mehana Tavern – Full Kitchen, Pellet Fireplace & Dining Hall – Abstract Guest House, Golets',
    },
  },
  {
    id: 25,
    src: '/Images/House/house-panoramic-room-1-stone-wall-bed.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 1 – каменна стена, спалня и разтегателен диван',
      el: 'Πανοραμικό Δωμάτιο 1 – πέτρινος τοίχος, κρεβάτι και καναπές',
      en: 'Panoramic Room 1 – Natural Stone Wall, Double Bed & Sofa Bed',
    },
    alt: {
      bg: 'Панорамна стая 1 – каменна стена, спалня и разтегателен диван – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 1 – πέτρινος τοίχος, κρεβάτι και καναπές – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 1 – Natural Stone Wall, Double Bed & Sofa Bed – Abstract Guest House, Golets',
    },
  },
  {
    id: 26,
    src: '/Images/House/house-exterior-street-stone-wall.jpg',
    category: 'exterior',
    title: {
      bg: 'Отвън – автентичен каменен зид и възрожденска архитектура',
      el: 'Εξωτερικό – παραδοσιακός πέτρινος τοίχος και πρόσοψη',
      en: 'Exterior – Traditional Dry-Stone Perimeter Wall & Main House',
    },
    alt: {
      bg: 'Отвън – автентичен каменен зид и възрожденска архитектура – Къща за гости Абстракт, с. Голец',
      el: 'Εξωτερικό – παραδοσιακός πέτρινος τοίχος και πρόσοψη – Ξενώνας Abstract, Γκόλετς',
      en: 'Exterior – Traditional Dry-Stone Perimeter Wall & Main House – Abstract Guest House, Golets',
    },
  },
  {
    id: 27,
    src: '/Images/House/house-hearth-room-shelves-beams.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – дървени греди и старинни съдове',
      el: 'Δωμάτιο με τζάκι – ξύλινα δοκάρια και παραδοσιακά κειμήλια',
      en: 'Hearth Room – Timber Ceiling Beams & Heritage Pottery Shelves',
    },
    alt: {
      bg: 'Стая с огнище – дървени греди и старинни съдове – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – ξύλινα δοκάρια και παραδοσιακά κειμήλια – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Timber Ceiling Beams & Heritage Pottery Shelves – Abstract Guest House, Golets',
    },
  },
  {
    id: 28,
    src: '/Images/House/house-bbq-pavilion-dining-table-14.jpg',
    category: 'exterior',
    title: {
      bg: 'Покрит барбекю навес с трапезна маса за 15 гости',
      el: 'Στεγασμένο BBQ με τραπέζι φαγητού για 15 άτομα',
      en: 'Covered Timber BBQ Pavilion & Banquet Dining Table for 15',
    },
    alt: {
      bg: 'Покрит барбекю навес с трапезна маса за 15 гости – Къща за гости Абстракт, с. Голец',
      el: 'Στεγασμένο BBQ με τραπέζι φαγητού για 15 άτομα – Ξενώνας Abstract, Γκόλετς',
      en: 'Covered Timber BBQ Pavilion & Banquet Dining Table for 15 – Abstract Guest House, Golets',
    },
  },
  {
    id: 29,
    src: '/Images/House/house-large-room-twin-windows-view.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – изглед от леглото към прозорците и раклата',
      el: 'Μεγάλο δωμάτιο – θέα από το κρεβάτι προς τα παράθυρα',
      en: 'Large Room – Bed Facing Twin Lace-Curtained Windows',
    },
    alt: {
      bg: 'Голяма стая – изглед от леглото към прозорците и раклата – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – θέα από το κρεβάτι προς τα παράθυρα – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Room – Bed Facing Twin Lace-Curtained Windows – Abstract Guest House, Golets',
    },
  },
  {
    id: 30,
    src: '/Images/House/house-firepit-ember-glow-courtyard.jpg',
    category: 'exterior',
    title: {
      bg: 'Жива жар в каменното огнище на двора',
      el: 'Ζεστή φωτιά στην πέτρινη εστία της αυλής',
      en: 'Crackling Firepit Embers Facing the Pool & Annex',
    },
    alt: {
      bg: 'Жива жар в каменното огнище на двора – Къща за гости Абстракт, с. Голец',
      el: 'Ζεστή φωτιά στην πέτρινη εστία της αυλής – Ξενώνας Abstract, Γκόλετς',
      en: 'Crackling Firepit Embers Facing the Pool & Annex – Abstract Guest House, Golets',
    },
  },
  {
    id: 31,
    src: '/Images/House/house-panoramic-room-2-glass-courtyard.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – изглед към двора и басейна',
      el: 'Πανοραμικό Δωμάτιο 2 – θέα στον κήπο και την πισίνα',
      en: 'Panoramic Room 2 – Direct View Toward Courtyard & Pool',
    },
    alt: {
      bg: 'Панорамна стая 2 – изглед към двора и басейна – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – θέα στον κήπο και την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Direct View Toward Courtyard & Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 32,
    src: '/Images/House/house-bathroom-modern-ensuite-vanity.jpg',
    category: 'interior',
    title: {
      bg: 'Самостоятелна баня към Панорамна стая 1 с каменен акцент',
      el: 'Ιδιωτικό μπάνιο στο Πανοραμικό Δωμάτιο 1 με πέτρινη λεπτομέρεια',
      en: 'Modern En-Suite Bathroom (Panoramic Room 1) with Stone Accent',
    },
    alt: {
      bg: 'Самостоятелна баня към Панорамна стая 1 с каменен акцент – Къща за гости Абстракт, с. Голец',
      el: 'Ιδιωτικό μπάνιο στο Πανοραμικό Δωμάτιο 1 με πέτρινη λεπτομέρεια – Ξενώνας Abstract, Γκόλετς',
      en: 'Modern En-Suite Bathroom (Panoramic Room 1) with Stone Accent – Abstract Guest House, Golets',
    },
  },
  {
    id: 33,
    src: '/Images/House/house-corridor-mountain-windows-view.jpg',
    category: 'interior',
    title: {
      bg: 'Коридорче – панорамни прозорци към селото и Балкана',
      el: 'Διάδρομος – πανοραμικά παράθυρα προς το χωριό και το βουνό',
      en: 'Glazed Corridor – Panoramic Windows Overlooking Golets Village',
    },
    alt: {
      bg: 'Коридорче – панорамни прозорци към селото и Балкана – Къща за гости Абстракт, с. Голец',
      el: 'Διάδρομος – πανοραμικά παράθυρα προς το χωριό και το βουνό – Ξενώνας Abstract, Γκόλετς',
      en: 'Glazed Corridor – Panoramic Windows Overlooking Golets Village – Abstract Guest House, Golets',
    },
  },
  {
    id: 34,
    src: '/Images/House/house-jacuzzi-and-pool-side-view.jpg',
    category: 'pool',
    title: {
      bg: 'Външно горещо джакузи непосредствено до басейна',
      el: 'Εξωτερικό ζεστό τζακούζι δίπλα στην πισίνα',
      en: 'Outdoor Hot Jacuzzi Right Next to the Heated Pool',
    },
    alt: {
      bg: 'Външно горещо джакузи непосредствено до басейна – Къща за гости Абстракт, с. Голец',
      el: 'Εξωτερικό ζεστό τζακούζι δίπλα στην πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Outdoor Hot Jacuzzi Right Next to the Heated Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 35,
    src: '/Images/House/house-mehana-full-kitchen-appliances.jpg',
    category: 'hearth',
    title: {
      bg: 'Напълно оборудвана кухня в механата с фурна и съдомиялна',
      el: 'Πλήρως εξοπλισμένη κουζίνα με φούρνο και πλυντήριο πιάτων',
      en: 'Fully Equipped Modern Kitchen Inside the Traditional Mehana',
    },
    alt: {
      bg: 'Напълно оборудвана кухня в механата с фурна и съдомиялна – Къща за гости Абстракт, с. Голец',
      el: 'Πλήρως εξοπλισμένη κουζίνα με φούρνο και πλυντήριο πιάτων – Ξενώνας Abstract, Γκόλετς',
      en: 'Fully Equipped Modern Kitchen Inside the Traditional Mehana – Abstract Guest House, Golets',
    },
  },
  {
    id: 36,
    src: '/Images/House/house-panoramic-room-1-bed-front.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 1 – уютно двойно легло и климатизация',
      el: 'Πανοραμικό Δωμάτιο 1 – διπλό κρεβάτι και κλιματισμός',
      en: 'Panoramic Room 1 – Front View of Double Bed & Stone Headboard',
    },
    alt: {
      bg: 'Панорамна стая 1 – уютно двойно легло и климатизация – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 1 – διπλό κρεβάτι και κλιματισμός – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 1 – Front View of Double Bed & Stone Headboard – Abstract Guest House, Golets',
    },
  },
  {
    id: 37,
    src: '/Images/House/house-facade-street-stone-gate.jpg',
    category: 'exterior',
    title: {
      bg: 'Отвън – цялостна фасада, каменна ограда и порта на с. Голец',
      el: 'Εξωτερικό – πρόσοψη, πέτρινη περίφραξη και ξύλινη πύλη',
      en: 'Exterior – Full Street Facade, Stone Wall & Timber Gate',
    },
    alt: {
      bg: 'Отвън – цялостна фасада, каменна ограда и порта на с. Голец – Къща за гости Абстракт, с. Голец',
      el: 'Εξωτερικό – πρόσοψη, πέτρινη περίφραξη και ξύλινη πύλη – Ξενώνας Abstract, Γκόλετς',
      en: 'Exterior – Full Street Facade, Stone Wall & Timber Gate – Abstract Guest House, Golets',
    },
  },
  {
    id: 38,
    src: '/Images/House/house-hearth-room-wine-platter-hearth.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – кът за дегустация край огнището',
      el: 'Δωμάτιο με τζάκι – κρασί και παραδοσιακά εδέσματα δίπλα στο τζάκι',
      en: 'Hearth Room – Fireside Table with Red Wine & Rustic Board',
    },
    alt: {
      bg: 'Стая с огнище – кът за дегустация край огнището – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – κρασί και παραδοσιακά εδέσματα δίπλα στο τζάκι – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Fireside Table with Red Wine & Rustic Board – Abstract Guest House, Golets',
    },
  },
  {
    id: 39,
    src: '/Images/House/house-bbq-pavilion-long-table-hearth.jpg',
    category: 'exterior',
    title: {
      bg: 'Дълга маса и каменно барбекю под дървения навес',
      el: 'Μεγάλο τραπέζι και πέτρινο μπάρμπεκιου υπό στέγαστρο',
      en: 'Long Dining Table & Stone BBQ Hearth Under Timber Roof',
    },
    alt: {
      bg: 'Дълга маса и каменно барбекю под дървения навес – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο τραπέζι και πέτρινο μπάρμπεκιου υπό στέγαστρο – Ξενώνας Abstract, Γκόλετς',
      en: 'Long Dining Table & Stone BBQ Hearth Under Timber Roof – Abstract Guest House, Golets',
    },
  },
  {
    id: 40,
    src: '/Images/House/house-large-room-wardrobe-bed-wide.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – автентичен гардероб, двойно легло и диван',
      el: 'Μεγάλο δωμάτιο – παραδοσιακή ντουλάπα, διπλό κρεβάτι και καναπές',
      en: 'Large Room – Antique Timber Wardrobe, Double Bed & Sofa',
    },
    alt: {
      bg: 'Голяма стая – автентичен гардероб, двойно легло и диван – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – παραδοσιακή ντουλάπα, διπλό κρεβάτι και καναπές – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Room – Antique Timber Wardrobe, Double Bed & Sofa – Abstract Guest House, Golets',
    },
  },
  {
    id: 41,
    src: '/Images/House/house-firepit-wine-closeup-terrace.jpg',
    category: 'exterior',
    title: {
      bg: 'Атмосфера на релакс край градинското огнище',
      el: 'Στιγμές χαλάρωσης δίπλα στην εξωτερική φωτιά',
      en: 'Close-Up of Wine & Appetizers on the Stone Firepit',
    },
    alt: {
      bg: 'Атмосфера на релакс край градинското огнище – Къща за гости Абстракт, с. Голец',
      el: 'Στιγμές χαλάρωσης δίπλα στην εξωτερική φωτιά – Ξενώνας Abstract, Γκόλετς',
      en: 'Close-Up of Wine & Appetizers on the Stone Firepit – Abstract Guest House, Golets',
    },
  },
  {
    id: 42,
    src: '/Images/House/house-panoramic-room-2-timber-ceiling.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – висок дървен таван и топла атмосфера',
      el: 'Πανοραμικό Δωμάτιο 2 – ξύλινη στέγη και ζεστή ατμόσφαιρα',
      en: 'Panoramic Room 2 – Exposed Timber Ceiling & Cozy Bedding',
    },
    alt: {
      bg: 'Панорамна стая 2 – висок дървен таван и топла атмосфера – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – ξύλινη στέγη και ζεστή ατμόσφαιρα – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Exposed Timber Ceiling & Cozy Bedding – Abstract Guest House, Golets',
    },
  },
  {
    id: 43,
    src: '/Images/House/house-bathroom-modern-ensuite-shower.jpg',
    category: 'interior',
    title: {
      bg: 'Самостоятелна баня – модерен душ и мивка',
      el: 'Ιδιωτικό μπάνιο – μοντέρνο ντους και νιπτήρας',
      en: 'Modern En-Suite Bathroom with Walk-In Shower & Vanity',
    },
    alt: {
      bg: 'Самостоятелна баня – модерен душ и мивка – Къща за гости Абстракт, с. Голец',
      el: 'Ιδιωτικό μπάνιο – μοντέρνο ντους και νιπτήρας – Ξενώνας Abstract, Γκόλετς',
      en: 'Modern En-Suite Bathroom with Walk-In Shower & Vanity – Abstract Guest House, Golets',
    },
  },
  {
    id: 44,
    src: '/Images/House/house-outdoor-hot-jacuzzi-bubbles.jpg',
    category: 'pool',
    title: {
      bg: 'Горещо външно хидромасажно джакузи (целогодишно)',
      el: 'Ζεστό εξωτερικό τζακούζι υδρομασάζ (όλο τον χρόνο)',
      en: 'Year-Round Outdoor Hot Jacuzzi with Hydrotherapy Jets',
    },
    alt: {
      bg: 'Горещо външно хидромасажно джакузи (целогодишно) – Къща за гости Абстракт, с. Голец',
      el: 'Ζεστό εξωτερικό τζακούζι υδρομασάζ (όλο τον χρόνο) – Ξενώνας Abstract, Γκόλετς',
      en: 'Year-Round Outdoor Hot Jacuzzi with Hydrotherapy Jets – Abstract Guest House, Golets',
    },
  },
  {
    id: 45,
    src: '/Images/House/house-mehana-wooden-banquet-table.jpg',
    category: 'hearth',
    title: {
      bg: 'Масивна дървена маса в механата за семейни вечери',
      el: 'Μασίφ ξύλινο τραπέζι στην ταβέρνα για οικογενειακά δείπνα',
      en: 'Solid Wood Dining Table Under Rustic Ceiling Beams',
    },
    alt: {
      bg: 'Масивна дървена маса в механата за семейни вечери – Къща за гости Абстракт, с. Голец',
      el: 'Μασίφ ξύλινο τραπέζι στην ταβέρνα για οικογενειακά δείπνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Solid Wood Dining Table Under Rustic Ceiling Beams – Abstract Guest House, Golets',
    },
  },
  {
    id: 46,
    src: '/Images/House/house-exterior-two-story-facade.jpg',
    category: 'exterior',
    title: {
      bg: 'Отвън – двуетажна възрожденска фасада с дървени прозорци',
      el: 'Εξωτερικό – διώροφη παραδοσιακή πρόσοψη με πέτρα και ξύλο',
      en: 'Exterior – Two-Story Bulgarian Revival Stone & Plaster Facade',
    },
    alt: {
      bg: 'Отвън – двуетажна възрожденска фасада с дървени прозорци – Къща за гости Абстракт, с. Голец',
      el: 'Εξωτερικό – διώροφη παραδοσιακή πρόσοψη με πέτρα και ξύλο – Ξενώνας Abstract, Γκόλετς',
      en: 'Exterior – Two-Story Bulgarian Revival Stone & Plaster Facade – Abstract Guest House, Golets',
    },
  },
  {
    id: 47,
    src: '/Images/House/house-hearth-room-wine-closeup.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – детайли с вино и автентична посуда',
      el: 'Δωμάτιο με τζάκι – λεπτομέρειες κρασιού και παραδοσιακής εστίας',
      en: 'Hearth Room – Close-Up of Wine Glasses & Antique Hearth',
    },
    alt: {
      bg: 'Стая с огнище – детайли с вино и автентична посуда – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – λεπτομέρειες κρασιού και παραδοσιακής εστίας – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Close-Up of Wine Glasses & Antique Hearth – Abstract Guest House, Golets',
    },
  },
  {
    id: 48,
    src: '/Images/House/house-outdoor-summer-kitchen-chimney.jpg',
    category: 'exterior',
    title: {
      bg: 'Лятна кухня, барбекю с дърва и Смарт ТВ под навеса',
      el: 'Καλοκαιρινή κουζίνα, BBQ με ξύλα και Smart TV',
      en: 'Outdoor Summer Kitchen, Wood BBQ & Smart TV Pavilion',
    },
    alt: {
      bg: 'Лятна кухня, барбекю с дърва и Смарт ТВ под навеса – Къща за гости Абстракт, с. Голец',
      el: 'Καλοκαιρινή κουζίνα, BBQ με ξύλα και Smart TV – Ξενώνας Abstract, Γκόλετς',
      en: 'Outdoor Summer Kitchen, Wood BBQ & Smart TV Pavilion – Abstract Guest House, Golets',
    },
  },
  {
    id: 49,
    src: '/Images/House/house-bedroom-double-bed-white-linens.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – удобно двойно легло под тъмни дървени греди',
      el: 'Μεγάλο δωμάτιο – άνετο διπλό κρεβάτι κάτω από ξύλινα δοκάρια',
      en: 'Large Room – Crisp Double Bed Beneath Original Timber Beams',
    },
    alt: {
      bg: 'Голяма стая – удобно двойно легло под тъмни дървени греди – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – άνετο διπλό κρεβάτι κάτω από ξύλινα δοκάρια – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Room – Crisp Double Bed Beneath Original Timber Beams – Abstract Guest House, Golets',
    },
  },
  {
    id: 50,
    src: '/Images/House/house-annex-suite-stone-wall-sofa.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – кът с разтегателен диван и каменна стена',
      el: 'Πανοραμικό Δωμάτιο 2 – καναπές-κρεβάτι και πέτρινος τοίχος',
      en: 'Panoramic Room 2 – Sofa Bed & Exposed Limestone Wall',
    },
    alt: {
      bg: 'Панорамна стая 2 – кът с разтегателен диван и каменна стена – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – καναπές-κρεβάτι και πέτρινος τοίχος – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Sofa Bed & Exposed Limestone Wall – Abstract Guest House, Golets',
    },
  },
  {
    id: 51,
    src: '/Images/House/bathroom-vintage-brass.jpg',
    category: 'interior',
    title: {
      bg: 'Баня в ретро стил с орнаментирано месингово огледало',
      el: 'Μπάνιο σε ρετρό στυλ με μπρούτζινες λεπτομέρειες',
      en: 'Traditional-Style Bathroom with Ornate Antique Brass Fixtures',
    },
    alt: {
      bg: 'Баня в ретро стил с орнаментирано месингово огледало – Къща за гости Абстракт, с. Голец',
      el: 'Μπάνιο σε ρετρό στυλ με μπρούτζινες λεπτομέρειες – Ξενώνας Abstract, Γκόλετς',
      en: 'Traditional-Style Bathroom with Ornate Antique Brass Fixtures – Abstract Guest House, Golets',
    },
  },
  {
    id: 52,
    src: '/Images/House/house-jacuzzi-pergola-pool-view.jpg',
    category: 'pool',
    title: {
      bg: 'СПА тераса с джакузи, пергола и басейн',
      el: 'Βεράντα σπα με τζακούζι, πέργκολα και πισίνα',
      en: 'Spa Deck with Hot Jacuzzi, Pergola & Swimming Pool',
    },
    alt: {
      bg: 'СПА тераса с джакузи, пергола и басейн – Къща за гости Абстракт, с. Голец',
      el: 'Βεράντα σπα με τζακούζι, πέργκολα και πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Spa Deck with Hot Jacuzzi, Pergola & Swimming Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 53,
    src: '/Images/House/house-mehana-beams-dining-hall.jpg',
    category: 'hearth',
    title: {
      bg: 'Механа – вековни дървени греди и просторна зала',
      el: 'Ταβέρνα – αυθεντικά ξύλινα δοκάρια και ευρύχωρη σάλα',
      en: 'Spacious Mehana Hall with Exposed Beams & Dining Tables',
    },
    alt: {
      bg: 'Механа – вековни дървени греди и просторна зала – Къща за гости Абстракт, с. Голец',
      el: 'Ταβέρνα – αυθεντικά ξύλινα δοκάρια και ευρύχωρη σάλα – Ξενώνας Abstract, Γκόλετς',
      en: 'Spacious Mehana Hall with Exposed Beams & Dining Tables – Abstract Guest House, Golets',
    },
  },
  {
    id: 54,
    src: '/Images/House/house-exterior-stone-facade-walkway.jpg',
    category: 'exterior',
    title: {
      bg: 'Отвън – каменна настилка и ръчно редена зидария',
      el: 'Εξωτερικό – λιθόστρωτο μονοπάτι και πέτρινη τοιχοποιία',
      en: 'Exterior – Flagstone Walkway & Hand-Stacked Limestone Facade',
    },
    alt: {
      bg: 'Отвън – каменна настилка и ръчно редена зидария – Къща за гости Абстракт, с. Голец',
      el: 'Εξωτερικό – λιθόστρωτο μονοπάτι και πέτρινη τοιχοποιία – Ξενώνας Abstract, Γκόλετς',
      en: 'Exterior – Flagstone Walkway & Hand-Stacked Limestone Facade – Abstract Guest House, Golets',
    },
  },
  {
    id: 55,
    src: '/Images/House/house-hearth-room-double-bed-view.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – двойна спалня и ретро детайли',
      el: 'Δωμάτιο με τζάκι – διπλό κρεβάτι και παραδοσιακή διακόσμηση',
      en: 'Hearth Room – Double Bed & Handcrafted Wooden Shelving',
    },
    alt: {
      bg: 'Стая с огнище – двойна спалня и ретро детайли – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – διπλό κρεβάτι και παραδοσιακή διακόσμηση – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Double Bed & Handcrafted Wooden Shelving – Abstract Guest House, Golets',
    },
  },
  {
    id: 56,
    src: '/Images/House/house-bbq-pavilion-table-overhead.jpg',
    category: 'exterior',
    title: {
      bg: 'Външна трапезария с декор под барбекю навеса',
      el: 'Υπαίθρια τραπεζαρία κάτω από το στέγαστρο BBQ',
      en: 'Elevated View of the Covered BBQ Dining Table',
    },
    alt: {
      bg: 'Външна трапезария с декор под барбекю навеса – Къща за гости Абстракт, с. Голец',
      el: 'Υπαίθρια τραπεζαρία κάτω από το στέγαστρο BBQ – Ξενώνας Abstract, Γκόλετς',
      en: 'Elevated View of the Covered BBQ Dining Table – Abstract Guest House, Golets',
    },
  },
  {
    id: 57,
    src: '/Images/House/house-large-room-full-perspective.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – просторен интериор с кът за сядане и черга',
      el: 'Μεγάλο δωμάτιο – ευρύχωρο εσωτερικό με καθιστικό και χαλί',
      en: 'Large Room – Full Room Perspective with Seating Nook & Rug',
    },
    alt: {
      bg: 'Голяма стая – просторен интериор с кът за сядане и черга – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – ευρύχωρο εσωτερικό με καθιστικό και χαλί – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Room – Full Room Perspective with Seating Nook & Rug – Abstract Guest House, Golets',
    },
  },
  {
    id: 58,
    src: '/Images/House/house-panoramic-room-2-bed-front.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – двойно легло с каменна табла и климатик',
      el: 'Πανοραμικό Δωμάτιο 2 – διπλό κρεβάτι με πέτρα και κλιματισμό',
      en: 'Panoramic Room 2 – Double Bed Against Natural Stone Wall',
    },
    alt: {
      bg: 'Панорамна стая 2 – двойно легло с каменна табла и климатик – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – διπλό κρεβάτι με πέτρα και κλιματισμό – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Double Bed Against Natural Stone Wall – Abstract Guest House, Golets',
    },
  },
  {
    id: 59,
    src: '/Images/House/house-facade-pool-garden-view.jpg',
    category: 'pool',
    title: {
      bg: 'Възрожденска фасада и остъклен чардак над басейна',
      el: 'Παραδοσιακή πρόσοψη και βεράντα πάνω από την πισίνα',
      en: 'Revival House Facade Rising Behind the Heated Pool',
    },
    alt: {
      bg: 'Възрожденска фасада и остъклен чардак над басейна – Къща за гости Абстракт, с. Голец',
      el: 'Παραδοσιακή πρόσοψη και βεράντα πάνω από την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Revival House Facade Rising Behind the Heated Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 60,
    src: '/Images/House/house-mehana-dining-kitchen-smart-tv.jpg',
    category: 'hearth',
    title: {
      bg: 'Механа – трапезни маси, кухня и Смарт телевизор',
      el: 'Ταβέρνα – τραπεζαρία, κουζίνα και Smart TV',
      en: 'Mehana Dining Tables, Full Kitchen & Wall-Mounted Smart TV',
    },
    alt: {
      bg: 'Механа – трапезни маси, кухня и Смарт телевизор – Къща за гости Абстракт, с. Голец',
      el: 'Ταβέρνα – τραπεζαρία, κουζίνα και Smart TV – Ξενώνας Abstract, Γκόλετς',
      en: 'Mehana Dining Tables, Full Kitchen & Wall-Mounted Smart TV – Abstract Guest House, Golets',
    },
  },
  {
    id: 61,
    src: '/Images/House/house-exterior-timber-gate-closeup.jpg',
    category: 'exterior',
    title: {
      bg: 'Отвън – масивна дървена порта и каменен вход към двора',
      el: 'Εξωτερικό – βαριά ξύλινη πύλη εισόδου στον κήπο',
      en: 'Exterior – Solid Timber Entrance Gate & Stone Masonry',
    },
    alt: {
      bg: 'Отвън – масивна дървена порта и каменен вход към двора – Къща за гости Абстракт, с. Голец',
      el: 'Εξωτερικό – βαριά ξύλινη πύλη εισόδου στον κήπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Exterior – Solid Timber Entrance Gate & Stone Masonry – Abstract Guest House, Golets',
    },
  },
  {
    id: 62,
    src: '/Images/House/hearth-room-wide.jpg',
    category: 'hearth',
    title: {
      bg: 'Стая с огнище – глинено огнище, бакъри и троянска керамика',
      el: 'Δωμάτιο με τζάκι – παραδοσιακή εστία και χειροποίητα κειμήλια',
      en: 'Hearth Room – Open Clay Fireplace, Copper Cauldrons & Troyan Pottery',
    },
    alt: {
      bg: 'Стая с огнище – глинено огнище, бакъри и троянска керамика – Къща за гости Абстракт, с. Голец',
      el: 'Δωμάτιο με τζάκι – παραδοσιακή εστία και χειροποίητα κειμήλια – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room – Open Clay Fireplace, Copper Cauldrons & Troyan Pottery – Abstract Guest House, Golets',
    },
  },
  {
    id: 63,
    src: '/Images/House/house-bbq-pavilion-garden-view.jpg',
    category: 'exterior',
    title: {
      bg: 'Барбекю навесът, обграден от зеленина и цветя',
      el: 'Το στεγασμένο μπάρμπεκιου μέσα στο πράσινο',
      en: 'Covered BBQ Pavilion Framed by Garden Greenery',
    },
    alt: {
      bg: 'Барбекю навесът, обграден от зеленина и цветя – Къща за гости Абстракт, с. Голец',
      el: 'Το στεγασμένο μπάρμπεκιου μέσα στο πράσινο – Ξενώνας Abstract, Γκόλετς',
      en: 'Covered BBQ Pavilion Framed by Garden Greenery – Abstract Guest House, Golets',
    },
  },
  {
    id: 64,
    src: '/Images/House/large-room-wide.jpg',
    category: 'interior',
    title: {
      bg: 'Голяма стая – двойна спалня, диван и кът за сядане',
      el: 'Μεγάλο δωμάτιο – διπλό κρεβάτι, καναπές και καθιστικό',
      en: 'Large Bedroom – Double Bed, Sofa Bed & Rustic Seating Nook',
    },
    alt: {
      bg: 'Голяма стая – двойна спалня, диван и кът за сядане – Къща за гости Абстракт, с. Голец',
      el: 'Μεγάλο δωμάτιο – διπλό κρεβάτι, καναπές και καθιστικό – Ξενώνας Abstract, Γκόλετς',
      en: 'Large Bedroom – Double Bed, Sofa Bed & Rustic Seating Nook – Abstract Guest House, Golets',
    },
  },
  {
    id: 65,
    src: '/Images/House/house-panoramic-room-2-overview-table.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – цялостен изглед с масичка и осветление',
      el: 'Πανοραμικό Δωμάτιο 2 – συνολική άποψη δωματίου και καθιστικού',
      en: 'Panoramic Room 2 – Full Room Overview with Coffee Table',
    },
    alt: {
      bg: 'Панорамна стая 2 – цялостен изглед с масичка и осветление – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – συνολική άποψη δωματίου και καθιστικού – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Full Room Overview with Coffee Table – Abstract Guest House, Golets',
    },
  },
  {
    id: 66,
    src: '/Images/House/house-pool-deck-stone-annex.jpg',
    category: 'pool',
    title: {
      bg: 'Отопляем басейн и каменни панорамни стаи',
      el: 'Θερμαινόμενη πισίνα και πέτρινα δωμάτια',
      en: 'Poolside Stone Deck & Panoramic Rooms Annex',
    },
    alt: {
      bg: 'Отопляем басейн и каменни панорамни стаи – Къща за гости Абстракт, с. Голец',
      el: 'Θερμαινόμενη πισίνα και πέτρινα δωμάτια – Ξενώνας Abstract, Γκόλετς',
      en: 'Poolside Stone Deck & Panoramic Rooms Annex – Abstract Guest House, Golets',
    },
  },
  {
    id: 67,
    src: '/Images/House/house-mehana-fireplace-woodstove-tavern.jpg',
    category: 'hearth',
    title: {
      bg: 'Поглед от камината на пелети към уютната механа',
      el: 'Θέα από το τζάκι πέλλετ προς την παραδοσιακή ταβέρνα',
      en: 'View from the Pellet Fireplace Across the Mehana Tavern',
    },
    alt: {
      bg: 'Поглед от камината на пелети към уютната механа – Къща за гости Абстракт, с. Голец',
      el: 'Θέα από το τζάκι πέλλετ προς την παραδοσιακή ταβέρνα – Ξενώνας Abstract, Γκόλετς',
      en: 'View from the Pellet Fireplace Across the Mehana Tavern – Abstract Guest House, Golets',
    },
  },
  {
    id: 68,
    src: '/Images/House/house-facade-veranda-stone-wall.jpg',
    category: 'exterior',
    title: {
      bg: 'Каменна зидария, дървен чардак и градинска алея',
      el: 'Πέτρινη τοιχοποιία, ξύλινη βεράντα και κήπος',
      en: 'Hand-Stacked Stone Masonry, Timber Veranda & Garden Walk',
    },
    alt: {
      bg: 'Каменна зидария, дървен чардак и градинска алея – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινη τοιχοποιία, ξύλινη βεράντα και κήπος – Ξενώνας Abstract, Γκόλετς',
      en: 'Hand-Stacked Stone Masonry, Timber Veranda & Garden Walk – Abstract Guest House, Golets',
    },
  },
  {
    id: 69,
    src: '/Images/House/hearth-room-folk-costume.jpg',
    category: 'hearth',
    objectPosition: 'object-top',
    title: {
      bg: 'Български възрожденски дух и фолклорно наследство',
      el: 'Βουλγαρική παραδοσιακή κληρονομιά και ατμόσφαιρα',
      en: 'Living Bulgarian Revival Heritage & Folkloric Tradition',
    },
    alt: {
      bg: 'Български възрожденски дух и фолклорно наследство – Къща за гости Абстракт, с. Голец',
      el: 'Βουλγαρική παραδοσιακή κληρονομιά και ατμόσφαιρα – Ξενώνας Abstract, Γκόλετς',
      en: 'Living Bulgarian Revival Heritage & Folkloric Tradition – Abstract Guest House, Golets',
    },
  },
  {
    id: 70,
    src: '/Images/House/large-room-seating-windows.jpg',
    category: 'interior',
    title: {
      bg: 'Слънчева спалня с дантелени пердета и масивни греди',
      el: 'Ηλιόλουστο υπνοδωμάτιο με ξύλινα δοκάρια οροφής',
      en: 'Sunlit Bedroom with Lace Curtains & Original Ceiling Beams',
    },
    alt: {
      bg: 'Слънчева спалня с дантелени пердета и масивни греди – Къща за гости Абстракт, с. Голец',
      el: 'Ηλιόλουστο υπνοδωμάτιο με ξύλινα δοκάρια οροφής – Ξενώνας Abstract, Γκόλετς',
      en: 'Sunlit Bedroom with Lace Curtains & Original Ceiling Beams – Abstract Guest House, Golets',
    },
  },
  {
    id: 71,
    src: '/Images/House/house-panoramic-room-2-corner-view.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – уютен дизайн от дърво и камък',
      el: 'Πανοραμικό Δωμάτιο 2 – αρμονικός συνδυασμός ξύλου και πέτρας',
      en: 'Panoramic Room 2 – Harmonious Stone & Timber Suite Design',
    },
    alt: {
      bg: 'Панорамна стая 2 – уютен дизайн от дърво и камък – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – αρμονικός συνδυασμός ξύλου και πέτρας – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Harmonious Stone & Timber Suite Design – Abstract Guest House, Golets',
    },
  },
  {
    id: 72,
    src: '/Images/House/house-courtyard-lawn-pool-wide.jpg',
    category: 'exterior',
    title: {
      bg: 'Зелен ограден двор, каменни пътеки и басейн',
      el: 'Καταπράσινος περιφραγμένος κήπος και πισίνα',
      en: 'Enclosed Green Lawn, Stepping Stones & Pool',
    },
    alt: {
      bg: 'Зелен ограден двор, каменни пътеки и басейн – Къща за гости Абстракт, с. Голец',
      el: 'Καταπράσινος περιφραγμένος κήπος και πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Enclosed Green Lawn, Stepping Stones & Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 73,
    src: '/Images/House/house-mehana-heritage-wattle-daub-armchair.jpg',
    category: 'hearth',
    title: {
      bg: 'Запазен оригинален плет и кал с кожено кресло в механата',
      el: 'Αυθεντικός τοίχος από πηλό και ξύλο με πολυθρόνα στην ταβέρνα',
      en: 'Preserved Historic Wattle-and-Daub Wall & Leather Armchair',
    },
    alt: {
      bg: 'Запазен оригинален плет и кал с кожено кресло в механата – Къща за гости Абстракт, с. Голец',
      el: 'Αυθεντικός τοίχος από πηλό και ξύλο με πολυθρόνα στην ταβέρνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Preserved Historic Wattle-and-Daub Wall & Leather Armchair – Abstract Guest House, Golets',
    },
  },
  {
    id: 74,
    src: '/Images/House/hearth-room-rocking-chair.jpg',
    category: 'hearth',
    title: {
      bg: 'Кът за отдих с люлеещ се стол край огнището',
      el: 'Γωνιά χαλάρωσης με κουνιστή πολυθρόνα δίπλα στο τζάκι',
      en: 'Fireside Reading Corner with Cushioned Rocking Chair',
    },
    alt: {
      bg: 'Кът за отдих с люлеещ се стол край огнището – Къща за гости Абстракт, с. Голец',
      el: 'Γωνιά χαλάρωσης με κουνιστή πολυθρόνα δίπλα στο τζάκι – Ξενώνας Abstract, Γκόλετς',
      en: 'Fireside Reading Corner with Cushioned Rocking Chair – Abstract Guest House, Golets',
    },
  },
  {
    id: 75,
    src: '/Images/House/large-room-ceiling-beams-wardrobe.jpg',
    category: 'interior',
    title: {
      bg: 'Резбована ракла, масивен гардероб и вековни дървени греди',
      el: 'Ξυλόγλυπτη κασέλα, ντουλάπα και αυθεντικά ξύλινα δοκάρια',
      en: 'Carved Wooden Chest, Antique Wardrobe & Dark Timber Beams',
    },
    alt: {
      bg: 'Резбована ракла, масивен гардероб и вековни дървени греди – Къща за гости Абстракт, с. Голец',
      el: 'Ξυλόγλυπτη κασέλα, ντουλάπα και αυθεντικά ξύλινα δοκάρια – Ξενώνας Abstract, Γκόλετς',
      en: 'Carved Wooden Chest, Antique Wardrobe & Dark Timber Beams – Abstract Guest House, Golets',
    },
  },
  {
    id: 76,
    src: '/Images/House/house-panoramic-room-2-bed-to-yard.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – панорамни стъклени врати към градината',
      el: 'Πανοραμικό Δωμάτιο 2 – μεγάλες γυάλινες πόρτες προς την αυλή',
      en: 'Panoramic Room 2 – Bed Facing Expansive Courtyard Windows',
    },
    alt: {
      bg: 'Панорамна стая 2 – панорамни стъклени врати към градината – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – μεγάλες γυάλινες πόρτες προς την αυλή – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Bed Facing Expansive Courtyard Windows – Abstract Guest House, Golets',
    },
  },
  {
    id: 77,
    src: '/Images/House/house-garden-flagstone-path-pool.jpg',
    category: 'exterior',
    title: {
      bg: 'Каменна пътека през тревната площ към СПА зоната',
      el: 'Πέτρινο μονοπάτι μέσα από το γκαζόν προς το σπα',
      en: 'Flagstone Garden Path Leading to the Pool & Spa',
    },
    alt: {
      bg: 'Каменна пътека през тревната площ към СПА зоната – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινο μονοπάτι μέσα από το γκαζόν προς το σπα – Ξενώνας Abstract, Γκόλετς',
      en: 'Flagstone Garden Path Leading to the Pool & Spa – Abstract Guest House, Golets',
    },
  },
  {
    id: 78,
    src: '/Images/House/house-mehana-folk-costumes-table.jpg',
    category: 'hearth',
    title: {
      bg: 'Трапезна маса под автентични български народни носии',
      el: 'Τραπέζι κάτω από αυθεντικές παραδοσιακές φορεσιές',
      en: 'Mehana Dining Table Beneath Authentic Bulgarian Folk Costumes',
    },
    alt: {
      bg: 'Трапезна маса под автентични български народни носии – Къща за гости Абстракт, с. Голец',
      el: 'Τραπέζι κάτω από αυθεντικές παραδοσιακές φορεσιές – Ξενώνας Abstract, Γκόλετς',
      en: 'Mehana Dining Table Beneath Authentic Bulgarian Folk Costumes – Abstract Guest House, Golets',
    },
  },
  {
    id: 79,
    src: '/Images/House/hearth-room-toward-veranda.jpg',
    category: 'hearth',
    title: {
      bg: 'Излаз от стаята с огнище към слънчевия чардак',
      el: 'Πρόσβαση από το δωμάτιο με τζάκι στην ηλιόλουστη βεράντα',
      en: 'Hearth Room Opening Directly onto the Sunlit Veranda',
    },
    alt: {
      bg: 'Излаз от стаята с огнище към слънчевия чардак – Къща за гости Абстракт, с. Голец',
      el: 'Πρόσβαση από το δωμάτιο με τζάκι στην ηλιόλουστη βεράντα – Ξενώνας Abstract, Γκόλετς',
      en: 'Hearth Room Opening Directly onto the Sunlit Veranda – Abstract Guest House, Golets',
    },
  },
  {
    id: 80,
    src: '/Images/House/house-panoramic-room-2-evening-glow.jpg',
    category: 'interior',
    title: {
      bg: 'Панорамна стая 2 – вечерна светлина и уютна обстановка',
      el: 'Πανοραμικό Δωμάτιο 2 – βραδινός φωτισμός και άνεση',
      en: 'Panoramic Room 2 – Warm Evening Lighting & Garden View',
    },
    alt: {
      bg: 'Панорамна стая 2 – вечерна светлина и уютна обстановка – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμικό Δωμάτιο 2 – βραδινός φωτισμός και άνεση – Ξενώνας Abstract, Γκόλετς',
      en: 'Panoramic Room 2 – Warm Evening Lighting & Garden View – Abstract Guest House, Golets',
    },
  },
  {
    id: 81,
    src: '/Images/House/house-pool-lawn-aerial-veranda.jpg',
    category: 'pool',
    title: {
      bg: 'Панорамен изглед от етажа към басейна и двора',
      el: 'Πανοραμική θέα από τον όροφο προς την πισίνα',
      en: 'Elevated View of the Pool & Courtyard from Upstairs',
    },
    alt: {
      bg: 'Панорамен изглед от етажа към басейна и двора – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμική θέα από τον όροφο προς την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Elevated View of the Pool & Courtyard from Upstairs – Abstract Guest House, Golets',
    },
  },
  {
    id: 82,
    src: '/Images/House/house-mehana-heritage-decor-detail.jpg',
    category: 'hearth',
    title: {
      bg: 'Автентични възрожденски детайли и декорация в механата',
      el: 'Παραδοσιακές διακοσμητικές λεπτομέρειες στην ταβέρνα',
      en: 'Traditional Bulgarian Folk Decor Details Inside the Mehana',
    },
    alt: {
      bg: 'Автентични възрожденски детайли и декорация в механата – Къща за гости Абстракт, с. Голец',
      el: 'Παραδοσιακές διακοσμητικές λεπτομέρειες στην ταβέρνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Traditional Bulgarian Folk Decor Details Inside the Mehana – Abstract Guest House, Golets',
    },
  },
  {
    id: 83,
    src: '/Images/House/hearth-room-cauldron-shelves.jpg',
    category: 'hearth',
    title: {
      bg: 'Автентични детайли – верига с котле, овчи кожи и бакъри',
      el: 'Αυθεντικές λεπτομέρειες – χάλκινα σκεύη και τζάκι',
      en: 'Heritage Craft Details – Hanging Cauldron, Sheepskins & Copperware',
    },
    alt: {
      bg: 'Автентични детайли – верига с котле, овчи кожи и бакъри – Къща за гости Абстракт, с. Голец',
      el: 'Αυθεντικές λεπτομέρειες – χάλκινα σκεύη και τζάκι – Ξενώνας Abstract, Γκόλετς',
      en: 'Heritage Craft Details – Hanging Cauldron, Sheepskins & Copperware – Abstract Guest House, Golets',
    },
  },
  {
    id: 84,
    src: '/Images/House/house-pool-jacuzzi-aerial-mountains.jpg',
    category: 'pool',
    title: {
      bg: 'Басейн, джакузи и планински хоризонт над с. Голец',
      el: 'Πισίνα, τζακούζι και θέα στα βουνά του Γκόλετς',
      en: 'Aerial View of Pool, Jacuzzi & Balkan Mountain Hills',
    },
    alt: {
      bg: 'Басейн, джакузи и планински хоризонт над с. Голец – Къща за гости Абстракт, с. Голец',
      el: 'Πισίνα, τζακούζι και θέα στα βουνά του Γκόλετς – Ξενώνας Abstract, Γκόλετς',
      en: 'Aerial View of Pool, Jacuzzi & Balkan Mountain Hills – Abstract Guest House, Golets',
    },
  },
  {
    id: 85,
    src: '/Images/House/house-mehana-folk-costumes-stone-wall.jpg',
    category: 'hearth',
    title: {
      bg: 'Български народни носии върху старинната каменна стена',
      el: 'Παραδοσιακές φορεσιές στον πέτρινο τοίχο της ταβέρνας',
      en: 'Bulgarian Folkloric Costumes Displayed on Historic Stone Wall',
    },
    alt: {
      bg: 'Български народни носии върху старинната каменна стена – Къща за гости Абстракт, с. Голец',
      el: 'Παραδοσιακές φορεσιές στον πέτρινο τοίχο της ταβέρνας – Ξενώνας Abstract, Γκόλετς',
      en: 'Bulgarian Folkloric Costumes Displayed on Historic Stone Wall – Abstract Guest House, Golets',
    },
  },
  {
    id: 86,
    src: '/Images/House/house-jacuzzi-pool-angled-view.jpg',
    category: 'pool',
    title: {
      bg: 'Кристална вода в джакузито и басейна',
      el: 'Κρυστάλλινα νερά στο τζακούζι και την πισίνα',
      en: 'Crystal-Clear Jacuzzi & Swimming Pool Terrace',
    },
    alt: {
      bg: 'Кристална вода в джакузито и басейна – Къща за гости Абстракт, с. Голец',
      el: 'Κρυστάλλινα νερά στο τζακούζι και την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Crystal-Clear Jacuzzi & Swimming Pool Terrace – Abstract Guest House, Golets',
    },
  },
  {
    id: 87,
    src: '/Images/House/house-mehana-festive-banquet-table.jpg',
    category: 'hearth',
    title: {
      bg: 'Празнично подредена маса за поводи и тържества в механата',
      el: 'Γιορτινό τραπέζι για εκδηλώσεις στην ταβέρνα',
      en: 'Festive Banquet Table Set for Celebrations in the Mehana',
    },
    alt: {
      bg: 'Празнично подредена маса за поводи и тържества в механата – Къща за гости Абстракт, с. Голец',
      el: 'Γιορτινό τραπέζι για εκδηλώσεις στην ταβέρνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Festive Banquet Table Set for Celebrations in the Mehana – Abstract Guest House, Golets',
    },
  },
  {
    id: 88,
    src: '/Images/House/house-spa-courtyard-wide-panorama.jpg',
    category: 'pool',
    title: {
      bg: 'Широка панорама на СПА зоната и двора',
      el: 'Ευρυγώνια πανοραμική άποψη του σπα και της αυλής',
      en: 'Wide Panorama of the Hot Jacuzzi, Pool & Courtyard',
    },
    alt: {
      bg: 'Широка панорама на СПА зоната и двора – Къща за гости Абстракт, с. Голец',
      el: 'Ευρυγώνια πανοραμική άποψη του σπα και της αυλής – Ξενώνας Abstract, Γκόλετς',
      en: 'Wide Panorama of the Hot Jacuzzi, Pool & Courtyard – Abstract Guest House, Golets',
    },
  },
  {
    id: 89,
    src: '/Images/House/house-mehana-celebration-tables-view.jpg',
    category: 'hearth',
    title: {
      bg: 'Празнична подредба на масите в механата за 15 гости',
      el: 'Γιορτινή διάταξη τραπεζιών στην ταβέρνα για 15 άτομα',
      en: 'Festive Celebration Table Setup Seating 15 Guests',
    },
    alt: {
      bg: 'Празнична подредба на масите в механата за 15 гости – Къща за гости Абстракт, с. Голец',
      el: 'Γιορτινή διάταξη τραπεζιών στην ταβέρνα για 15 άτομα – Ξενώνας Abstract, Γκόλετς',
      en: 'Festive Celebration Table Setup Seating 15 Guests – Abstract Guest House, Golets',
    },
  },
  {
    id: 90,
    src: '/Images/House/house-covered-veranda-sofa-pool-view.jpg',
    category: 'exterior',
    title: {
      bg: 'Сенчест кът за отдих с дивани и гледка към басейна',
      el: 'Σκιερό καθιστικό με καναπέδες και θέα στην πισίνα',
      en: 'Covered Outdoor Sofa Lounge Overlooking the Pool',
    },
    alt: {
      bg: 'Сенчест кът за отдих с дивани и гледка към басейна – Къща за гости Абстракт, с. Голец',
      el: 'Σκιερό καθιστικό με καναπέδες και θέα στην πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Covered Outdoor Sofa Lounge Overlooking the Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 91,
    src: '/Images/House/house-mehana-candelabra-table-setting.jpg',
    category: 'hearth',
    title: {
      bg: 'Изискана празнична трапеза със свещници в механата',
      el: 'Κομψό γιορτινό στρώσιμο τραπεζιού με κηροπήγια',
      en: 'Candlelit Festive Table Setting Inside the Mehana',
    },
    alt: {
      bg: 'Изискана празнична трапеза със свещници в механата – Къща за гости Абстракт, с. Голец',
      el: 'Κομψό γιορτινό στρώσιμο τραπεζιού με κηροπήγια – Ξενώνας Abstract, Γκόλετς',
      en: 'Candlelit Festive Table Setting Inside the Mehana – Abstract Guest House, Golets',
    },
  },
  {
    id: 92,
    src: '/Images/House/house-patio-lounge-chairs-pool.jpg',
    category: 'exterior',
    title: {
      bg: 'Градински кът за кафе и слънчеви бани край басейна',
      el: 'Καθιστικό κήπου δίπλα στην πισίνα',
      en: 'Patio Lounge Chairs & Palm Beside the Heated Pool',
    },
    alt: {
      bg: 'Градински кът за кафе и слънчеви бани край басейна – Къща за гости Абстракт, с. Голец',
      el: 'Καθιστικό κήπου δίπλα στην πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Patio Lounge Chairs & Palm Beside the Heated Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 93,
    src: '/Images/House/house-mehana-banquet-courtyard-view.jpg',
    category: 'hearth',
    title: {
      bg: 'Празнична трапеза с гледка към двора през прозорците',
      el: 'Γιορτινό τραπέζι με θέα στον κήπο από τα παράθυρα',
      en: 'Banquet Table Setting Overlooking the Garden Courtyard',
    },
    alt: {
      bg: 'Празнична трапеза с гледка към двора през прозорците – Къща за гости Абстракт, с. Голец',
      el: 'Γιορτινό τραπέζι με θέα στον κήπο από τα παράθυρα – Ξενώνας Abstract, Γκόλετς',
      en: 'Banquet Table Setting Overlooking the Garden Courtyard – Abstract Guest House, Golets',
    },
  },
  {
    id: 94,
    src: '/Images/House/house-firepit-pool-facade-symmetry.jpg',
    category: 'exterior',
    title: {
      bg: 'Каменно огнище, басейн и възрожденска фасада',
      el: 'Πέτρινη εστία, πισίνα και παραδοσιακή πρόσοψη',
      en: 'Firepit, Pool & Main House Architectural View',
    },
    alt: {
      bg: 'Каменно огнище, басейн и възрожденска фасада – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινη εστία, πισίνα και παραδοσιακή πρόσοψη – Ξενώνας Abstract, Γκόλετς',
      en: 'Firepit, Pool & Main House Architectural View – Abstract Guest House, Golets',
    },
  },
  {
    id: 95,
    src: '/Images/House/house-bbq-pavilion-table-sauna-view.jpg',
    category: 'exterior',
    title: {
      bg: 'Барбекю навес с трапезна маса и сауна в дъното',
      el: 'Στεγασμένο BBQ με τραπεζαρία και θέα στη σάουνα',
      en: 'BBQ Pavilion Dining Area Leading to the Sauna',
    },
    alt: {
      bg: 'Барбекю навес с трапезна маса и сауна в дъното – Къща за гости Абстракт, с. Голец',
      el: 'Στεγασμένο BBQ με τραπεζαρία και θέα στη σάουνα – Ξενώνας Abstract, Γκόλετς',
      en: 'BBQ Pavilion Dining Area Leading to the Sauna – Abstract Guest House, Golets',
    },
  },
  {
    id: 96,
    src: '/Images/House/house-garden-path-infrared-sauna.jpg',
    category: 'pool',
    title: {
      bg: 'Зелена градинска пътека към инфрачервената сауна',
      el: 'Πέτρινο μονοπάτι κήπου προς τη σάουνα υπερύθρων',
      en: 'Stepping Stone Garden Path to the Infrared Sauna',
    },
    alt: {
      bg: 'Зелена градинска пътека към инфрачервената сауна – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινο μονοπάτι κήπου προς τη σάουνα υπερύθρων – Ξενώνας Abstract, Γκόλετς',
      en: 'Stepping Stone Garden Path to the Infrared Sauna – Abstract Guest House, Golets',
    },
  },
  {
    id: 97,
    src: '/Images/House/house-infrared-sauna-glass-cabin.jpg',
    category: 'pool',
    title: {
      bg: 'Инфрачервена сауна с LED осветление за релакс',
      el: 'Σάουνα υπερύθρων με φωτισμό LED για χαλάρωση',
      en: 'Private 3-Person Infrared Sauna with Glass Cabin',
    },
    alt: {
      bg: 'Инфрачервена сауна с LED осветление за релакс – Къща за гости Абстракт, с. Голец',
      el: 'Σάουνα υπερύθρων με φωτισμό LED για χαλάρωση – Ξενώνας Abstract, Γκόλετς',
      en: 'Private 3-Person Infrared Sauna with Glass Cabin – Abstract Guest House, Golets',
    },
  },
  {
    id: 98,
    src: '/Images/House/house-facade-pool-courtyard.jpg',
    category: 'exterior',
    title: {
      bg: 'Възрожденска фасада, остъклен чардак и отопляем басейн',
      el: 'Παραδοσιακή πρόσοψη, βεράντα και θερμαινόμενη πισίνα',
      en: 'Revival Facade, Glazed Veranda & Heated Pool',
    },
    alt: {
      bg: 'Възрожденска фасада, остъклен чардак и отопляем басейн – Къща за гости Абстракт, с. Голец',
      el: 'Παραδοσιακή πρόσοψη, βεράντα και θερμαινόμενη πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Revival Facade, Glazed Veranda & Heated Pool – Abstract Guest House, Golets',
    },
  },
  {
    id: 99,
    src: '/Images/House/pool-turquoise-water-closeup.jpg',
    category: 'pool',
    title: {
      bg: 'Отопляем открит басейн с кристална вода (април – октомври)',
      el: 'Θερμαινόμενη εξωτερική πισίνα με κρυστάλλινα νερά',
      en: 'Heated Outdoor Pool with Crystal-Clear Water (April – October)',
    },
    alt: {
      bg: 'Отопляем открит басейн с кристална вода (април – октомври) – Къща за гости Абстракт, с. Голец',
      el: 'Θερμαινόμενη εξωτερική πισίνα με κρυστάλλινα νερά – Ξενώνας Abstract, Γκόλετς',
      en: 'Heated Outdoor Pool with Crystal-Clear Water (April – October) – Abstract Guest House, Golets',
    },
  },
  {
    id: 100,
    src: '/Images/House/courtyard-pool-from-porch.jpg',
    category: 'exterior',
    title: {
      bg: 'Поглед изпод дървения навес към двора и басейна',
      el: 'Θέα από το ξύλινο χαγιάτι προς τον κήπο και την πισίνα',
      en: 'Courtyard & Pool Framed Under Dark Timber Porch Beams',
    },
    alt: {
      bg: 'Поглед изпод дървения навес към двора и басейна – Къща за гости Абстракт, с. Голец',
      el: 'Θέα από το ξύλινο χαγιάτι προς τον κήπο και την πισίνα – Ξενώνας Abstract, Γκόλετς',
      en: 'Courtyard & Pool Framed Under Dark Timber Porch Beams – Abstract Guest House, Golets',
    },
  },
  {
    id: 101,
    src: '/Images/House/courtyard-pool-dusk-lantern.jpg',
    category: 'pool',
    title: {
      bg: 'Вечерна атмосфера с ретро фенер и осветен двор',
      el: 'Βραδινή ατμόσφαιρα με παραδοσιακό φανάρι στην αυλή',
      en: 'Twilight Ambience with Glowing Porch Lantern & Lit Stone Wall',
    },
    alt: {
      bg: 'Вечерна атмосфера с ретро фенер и осветен двор – Къща за гости Абстракт, с. Голец',
      el: 'Βραδινή ατμόσφαιρα με παραδοσιακό φανάρι στην αυλή – Ξενώνας Abstract, Γκόλετς',
      en: 'Twilight Ambience with Glowing Porch Lantern & Lit Stone Wall – Abstract Guest House, Golets',
    },
  },
  {
    id: 102,
    src: '/Images/House/courtyard-pool-dusk-wide.jpg',
    category: 'exterior',
    title: {
      bg: 'Каменна пътека, тревен двор и басейн по здрач',
      el: 'Πέτρινο μονοπάτι, κήπος και πισίνα το σούρουπο',
      en: 'Flagstone Stepping Path, Lawn & Illuminated Pool Wall at Dusk',
    },
    alt: {
      bg: 'Каменна пътека, тревен двор и басейн по здрач – Къща за гости Абстракт, с. Голец',
      el: 'Πέτρινο μονοπάτι, κήπος και πισίνα το σούρουπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Flagstone Stepping Path, Lawn & Illuminated Pool Wall at Dusk – Abstract Guest House, Golets',
    },
  },
];

export const WINTER_PHOTOS: PhotoItem[] = [
  {
    id: 103,
    src: '/Images/House/house-winter-night-snowfall-spa.jpg',
    category: 'winter',
    title: {
      bg: 'Вечерен снеговалеж над осветената СПА зона',
      el: 'Βραδινή χιονόπτωση πάνω από τον φωτισμένο χώρο σπα',
      en: 'Evening Snowfall Over the Illuminated Spa Terrace',
    },
    alt: {
      bg: 'Вечерен снеговалеж над осветената СПА зона – Къща за гости Абстракт, с. Голец',
      el: 'Βραδινή χιονόπτωση πάνω από τον φωτισμένο χώρο σπα – Ξενώνας Abstract, Γκόλετς',
      en: 'Evening Snowfall Over the Illuminated Spa Terrace – Abstract Guest House, Golets',
    },
  },
  {
    id: 104,
    src: '/Images/House/house-courtyard-winter-snow-pool-jacuzzi.jpg',
    category: 'winter',
    title: {
      bg: 'Зимна приказка – снежен двор, басейн и горещо джакузи',
      el: 'Χειμωνιάτικο παραμύθι – χιονισμένος κήπος και ζεστό τζακούζι',
      en: 'Winter Wonderland – Snow-Covered Courtyard, Pool & Jacuzzi',
    },
    alt: {
      bg: 'Зимна приказка – снежен двор, басейн и горещо джакузи – Къща за гости Абстракт, с. Голец',
      el: 'Χειμωνιάτικο παραμύθι – χιονισμένος κήπος και ζεστό τζακούζι – Ξενώνας Abstract, Γκόλετς',
      en: 'Winter Wonderland – Snow-Covered Courtyard, Pool & Jacuzzi – Abstract Guest House, Golets',
    },
  },
  {
    id: 105,
    src: '/Images/House/house-winter-view-from-panoramic-room-1.jpg',
    category: 'winter',
    title: {
      bg: 'Топла Панорамна стая 1 с гледка към снежния двор',
      el: 'Ζεστό Πανοραμικό Δωμάτιο 1 με θέα στον χιονισμένο κήπο',
      en: 'Cozy View of the Snowy Courtyard from Panoramic Room 1',
    },
    alt: {
      bg: 'Топла Панорамна стая 1 с гледка към снежния двор – Къща за гости Абстракт, с. Голец',
      el: 'Ζεστό Πανοραμικό Δωμάτιο 1 με θέα στον χιονισμένο κήπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Cozy View of the Snowy Courtyard from Panoramic Room 1 – Abstract Guest House, Golets',
    },
  },
  {
    id: 106,
    src: '/Images/House/house-snowy-courtyard-aerial-winter.jpg',
    category: 'winter',
    title: {
      bg: 'Поглед отвисоко към заснежения двор и покривите',
      el: 'Πανοραμική θέα της χιονισμένης αυλής από ψηλά',
      en: 'Aerial View of the Snow-Blanketed Courtyard from Upstairs',
    },
    alt: {
      bg: 'Поглед отвисоко към заснежения двор и покривите – Къща за гости Абстракт, с. Голец',
      el: 'Πανοραμική θέα της χιονισμένης αυλής από ψηλά – Ξενώνας Abstract, Γκόλετς',
      en: 'Aerial View of the Snow-Blanketed Courtyard from Upstairs – Abstract Guest House, Golets',
    },
  },
  {
    id: 107,
    src: '/Images/House/house-exterior-village-street-winter-snow.jpg',
    category: 'winter',
    title: {
      bg: 'Заснежената възрожденска къща и портата откъм улицата',
      el: 'Το χιονισμένο αρχοντικό και η πύλη από τον δρόμο',
      en: 'Snow-Covered Revival Facade & Village Street Gate',
    },
    alt: {
      bg: 'Заснежената възрожденска къща и портата откъм улицата – Къща за гости Абстракт, с. Голец',
      el: 'Το χιονισμένο αρχοντικό και η πύλη από τον δρόμο – Ξενώνας Abstract, Γκόλετς',
      en: 'Snow-Covered Revival Facade & Village Street Gate – Abstract Guest House, Golets',
    },
  },
  {
    id: 108,
    src: '/Images/House/house-winter-night-illuminated-stone-wall.jpg',
    category: 'winter',
    title: {
      bg: 'Осветен каменен зид и заснежена алея през зимната нощ',
      el: 'Φωτισμένος πέτρινος τοίχος και χιονισμένο μονοπάτι τη νύχτα',
      en: 'Illuminated Stone Wall & Snowy Path at Winter Night',
    },
    alt: {
      bg: 'Осветен каменен зид и заснежена алея през зимната нощ – Къща за гости Абстракт, с. Голец',
      el: 'Φωτισμένος πέτρινος τοίχος και χιονισμένο μονοπάτι τη νύχτα – Ξενώνας Abstract, Γκόλετς',
      en: 'Illuminated Stone Wall & Snowy Path at Winter Night – Abstract Guest House, Golets',
    },
  },
  {
    id: 109,
    src: '/Images/House/house-winter-snow-pergola-courtyard.jpg',
    category: 'winter',
    title: {
      bg: 'Снежна утрин в тихия ограден двор на с. Голец',
      el: 'Χιονισμένο πρωινό στον ήσυχο περιφραγμένο κήπο',
      en: 'Crisp Snowy Morning Across the Private Courtyard',
    },
    alt: {
      bg: 'Снежна утрин в тихия ограден двор на с. Голец – Къща за гости Абстракт, с. Голец',
      el: 'Χιονισμένο πρωινό στον ήσυχο περιφραγμένο κήπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Crisp Snowy Morning Across the Private Courtyard – Abstract Guest House, Golets',
    },
  },
  {
    id: 110,
    src: '/Images/House/house-winter-view-from-panoramic-room-2.jpg',
    category: 'winter',
    title: {
      bg: 'Уют на топло в Панорамна стая 2 пред зимната картина',
      el: 'Θαλπωρή στο Πανοραμικό Δωμάτιο 2 μπροστά στο χιονισμένο τοπίο',
      en: 'Warm Retreat in Panoramic Room 2 Overlooking Winter Snow',
    },
    alt: {
      bg: 'Уют на топло в Панорамна стая 2 пред зимната картина – Къща за гости Абстракт, с. Голец',
      el: 'Θαλπωρή στο Πανοραμικό Δωμάτιο 2 μπροστά στο χιονισμένο τοπίο – Ξενώνας Abstract, Γκόλετς',
      en: 'Warm Retreat in Panoramic Room 2 Overlooking Winter Snow – Abstract Guest House, Golets',
    },
  },
  {
    id: 111,
    src: '/Images/House/house-winter-aerial-balkan-hills.jpg',
    category: 'winter',
    title: {
      bg: 'Заснежен двор и белите хълмове на Предбалкана',
      el: 'Χιονισμένος κήπος και τα λευκά βουνά του Αίμου',
      en: 'Snowy Courtyard Framed by White Pre-Balkan Mountain Hills',
    },
    alt: {
      bg: 'Заснежен двор и белите хълмове на Предбалкана – Къща за гости Абстракт, с. Голец',
      el: 'Χιονισμένος κήπος και τα λευκά βουνά του Αίμου – Ξενώνας Abstract, Γκόλετς',
      en: 'Snowy Courtyard Framed by White Pre-Balkan Mountain Hills – Abstract Guest House, Golets',
    },
  },
  {
    id: 112,
    src: '/Images/House/house-winter-stone-wall-snow-cap.jpg',
    category: 'winter',
    title: {
      bg: 'Каменната ограда под дебела зимна снежна шапка',
      el: 'Ο πέτρινος τοίχος σκεπασμένος με παχύ χειμωνιάτικο χιόνι',
      en: 'Traditional Dry-Stone Perimeter Wall Capped in Deep Snow',
    },
    alt: {
      bg: 'Каменната ограда под дебела зимна снежна шапка – Къща за гости Абстракт, с. Голец',
      el: 'Ο πέτρινος τοίχος σκεπασμένος με παχύ χειμωνιάτικο χιόνι – Ξενώνας Abstract, Γκόλετς',
      en: 'Traditional Dry-Stone Perimeter Wall Capped in Deep Snow – Abstract Guest House, Golets',
    },
  },
  {
    id: 113,
    src: '/Images/House/house-steaming-jacuzzi-winter-snow-night.jpg',
    category: 'winter',
    title: {
      bg: 'Парещо горещо джакузи сред падащия сняг през нощта',
      el: 'Αχνιστό ζεστό τζακούζι μέσα στο χιόνι τη νύχτα',
      en: 'Steaming Hot Jacuzzi Under Falling Snow at Night',
    },
    alt: {
      bg: 'Парещо горещо джакузи сред падащия сняг през нощта – Къща за гости Абстракт, с. Голец',
      el: 'Αχνιστό ζεστό τζακούζι μέσα στο χιόνι τη νύχτα – Ξενώνας Abstract, Γκόλετς',
      en: 'Steaming Hot Jacuzzi Under Falling Snow at Night – Abstract Guest House, Golets',
    },
  },
  {
    id: 114,
    src: '/Images/House/house-winter-deep-snow-lawn.jpg',
    category: 'winter',
    title: {
      bg: 'Пухкава снежна покривка върху цялата градина',
      el: 'Παχύ στρώμα χιονιού σε ολόκληρο τον κήπο',
      en: 'Blanket of Fresh Snow Across the 1,000+ sq.m Lawn',
    },
    alt: {
      bg: 'Пухкава снежна покривка върху цялата градина – Къща за гости Абстракт, с. Голец',
      el: 'Παχύ στρώμα χιονιού σε ολόκληρο τον κήπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Blanket of Fresh Snow Across the 1,000+ sq.m Lawn – Abstract Guest House, Golets',
    },
  },
  {
    id: 115,
    src: '/Images/House/house-winter-suite-sofa-snow-view.jpg',
    category: 'winter',
    title: {
      bg: 'Диванът пред френските прозорци с гледка към снега',
      el: 'Καναπές μπροστά στα μεγάλα παράθυρα με θέα το χιόνι',
      en: 'Sunlit Winter Snow Views Through Floor-to-Ceiling Suite Glass',
    },
    alt: {
      bg: 'Диванът пред френските прозорци с гледка към снега – Къща за гости Абстракт, с. Голец',
      el: 'Καναπές μπροστά στα μεγάλα παράθυρα με θέα το χιόνι – Ξενώνας Abstract, Γκόλετς',
      en: 'Sunlit Winter Snow Views Through Floor-to-Ceiling Suite Glass – Abstract Guest House, Golets',
    },
  },
  {
    id: 116,
    src: '/Images/House/house-winter-night-snowy-bbq-lights.jpg',
    category: 'winter',
    title: {
      bg: 'Зимна нощ – топла светлина край барбекюто и снежния двор',
      el: 'Χειμωνιάτικη νύχτα με ζεστό φωτισμό στον χιονισμένο κήπο',
      en: 'Warm Evening Lights Along the Snowy Courtyard & BBQ',
    },
    alt: {
      bg: 'Зимна нощ – топла светлина край барбекюто и снежния двор – Къща за гости Абстракт, с. Голец',
      el: 'Χειμωνιάτικη νύχτα με ζεστό φωτισμό στον χιονισμένο κήπο – Ξενώνας Abstract, Γκόλετς',
      en: 'Warm Evening Lights Along the Snowy Courtyard & BBQ – Abstract Guest House, Golets',
    },
  },
  {
    id: 117,
    src: '/Images/House/house-winter-snow-facade-lounge.jpg',
    category: 'winter',
    title: {
      bg: 'Възрожденската къща и остъкленият чардак в зимен сняг',
      el: 'Η παραδοσιακή πρόσοψη και η βεράντα μέσα στο χιόνι',
      en: 'Revival House Facade & Glazed Veranda in Deep Winter Snow',
    },
    alt: {
      bg: 'Възрожденската къща и остъкленият чардак в зимен сняг – Къща за гости Абстракт, с. Голец',
      el: 'Η παραδοσιακή πρόσοψη και η βεράντα μέσα στο χιόνι – Ξενώνας Abstract, Γκόλετς',
      en: 'Revival House Facade & Glazed Veranda in Deep Winter Snow – Abstract Guest House, Golets',
    },
  },
  {
    id: 118,
    src: '/Images/House/house-winter-snow-path-courtyard.jpg',
    category: 'winter',
    title: {
      bg: 'Разчистена пътека през снежния двор към барбекюто',
      el: 'Μονοπάτι μέσα από το χιόνι στον κήπο προς το BBQ',
      en: 'Cleared Snow Pathway Leading Through the Winter Yard',
    },
    alt: {
      bg: 'Разчистена пътека през снежния двор към барбекюто – Къща за гости Абстракт, с. Голец',
      el: 'Μονοπάτι μέσα από το χιόνι στον κήπο προς το BBQ – Ξενώνας Abstract, Γκόλετς',
      en: 'Cleared Snow Pathway Leading Through the Winter Yard – Abstract Guest House, Golets',
    },
  },
  {
    id: 119,
    src: '/Images/House/house-winter-courtyard-stone-snow.jpg',
    category: 'winter',
    title: {
      bg: 'Снежна пътека край каменните стени на двора',
      el: 'Χιονισμένο μονοπάτι δίπλα στους πέτρινους τοίχους',
      en: 'Snowy Courtyard Walkway Beside Hand-Stacked Stone Walls',
    },
    alt: {
      bg: 'Снежна пътека край каменните стени на двора – Къща за гости Абстракт, с. Голец',
      el: 'Χιονισμένο μονοπάτι δίπλα στους πέτρινους τοίχους – Ξενώνας Abstract, Γκόλετς',
      en: 'Snowy Courtyard Walkway Beside Hand-Stacked Stone Walls – Abstract Guest House, Golets',
    },
  },
  {
    id: 120,
    src: '/Images/House/house-winter-covered-bbq-snow-alley.jpg',
    category: 'winter',
    title: {
      bg: 'Покритият барбекю навес в снежна зимна премяна',
      el: 'Το στεγασμένο μπάρμπεκιου ντυμένο στα λευκά',
      en: 'Snow-Covered Timber BBQ Pavilion & Winter Courtyard',
    },
    alt: {
      bg: 'Покритият барбекю навес в снежна зимна премяна – Къща за гости Абстракт, с. Голец',
      el: 'Το στεγασμένο μπάρμπεκιου ντυμένο στα λευκά – Ξενώνας Abstract, Γκόλετς',
      en: 'Snow-Covered Timber BBQ Pavilion & Winter Courtyard – Abstract Guest House, Golets',
    },
  },
  {
    id: 121,
    src: '/Images/House/house-winter-deep-snow-pool-terrace.jpg',
    category: 'winter',
    title: {
      bg: 'Дълбок сняг около СПА терасата и джакузито',
      el: 'Βαθύ χιόνι γύρω από τη βεράντα του σπα και το τζακούζι',
      en: 'Deep Winter Snow Surrounding the Pool & Hot Jacuzzi Deck',
    },
    alt: {
      bg: 'Дълбок сняг около СПА терасата и джакузито – Къща за гости Абстракт, с. Голец',
      el: 'Βαθύ χιόνι γύρω από τη βεράντα του σπα και το τζακούζι – Ξενώνας Abstract, Γκόλετς',
      en: 'Deep Winter Snow Surrounding the Pool & Hot Jacuzzi Deck – Abstract Guest House, Golets',
    },
  },
];

export const ALL_PHOTOS: PhotoItem[] = [...MAIN_PHOTOS, ...WINTER_PHOTOS];
