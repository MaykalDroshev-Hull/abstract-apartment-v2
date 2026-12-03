'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/app/lib/translations';
import { RoomPhotoCarousel } from './components/RoomPhotoCarousel';
import {
  JacuzziIcon,
  SaunaIcon,
  PoolIcon,
  BbqIcon,
  FireplaceIcon,
} from '@/app/house/components/HouseAmenityIcons';
import {
  Users,
  Bed,
  Bath,
  Flame,
  Trees,
  SlidersHorizontal,
  UtensilsCrossed,
  Check,
  ArrowRight,
  PhoneCall,
  ThermometerSun,
  Wifi,
  Wind,
  Tv,
  Volume2,
  Car,
  Dog,
  Coffee,
  Snowflake,
  Shirt,
  Droplets,
} from 'lucide-react';

const ROOM_IMAGE_GALLERIES: string[][] = [
  // Стая с огнище (7311, 7315, 7319, 7320, 7323)
  [
    '/Images/House/house-hearth-room-wide-view.jpg',
    '/Images/House/house-hearth-room-fireplace-nook.jpg',
    '/Images/House/house-hearth-room-shelves-beams.jpg',
    '/Images/House/house-hearth-room-wine-platter-hearth.jpg',
    '/Images/House/house-hearth-room-double-bed-view.jpg',
  ],
  // Голяма стая (7342, 7332, 7334, 7337, 7340)
  [
    '/Images/House/house-large-room-full-perspective.jpg',
    '/Images/House/house-large-room-bed-and-windows.jpg',
    '/Images/House/house-bedroom-revival-suite-carved-wood.jpg',
    '/Images/House/house-large-room-twin-windows-view.jpg',
    '/Images/House/house-large-room-wardrobe-bed-wide.jpg',
  ],
  // Панорамна стая 1 (7373, 7375, 7376, 7377)
  [
    '/Images/House/house-annex-suite-timber-trusses-bed.jpg',
    '/Images/House/house-annex-suite-glass-doors-courtyard.jpg',
    '/Images/House/house-panoramic-room-1-stone-wall-bed.jpg',
    '/Images/House/house-panoramic-room-1-bed-front.jpg',
  ],
  // Панорамна стая 2 (7383, 7384, 7385, 7386, 7388, 7389, 7390)
  [
    '/Images/House/house-panoramic-room-2-wide-bed-sofa.jpg',
    '/Images/House/house-panoramic-room-2-glass-courtyard.jpg',
    '/Images/House/house-panoramic-room-2-timber-ceiling.jpg',
    '/Images/House/house-annex-suite-stone-wall-sofa.jpg',
    '/Images/House/house-panoramic-room-2-bed-front.jpg',
    '/Images/House/house-panoramic-room-2-overview-table.jpg',
    '/Images/House/house-panoramic-room-2-corner-view.jpg',
  ],
];

const EXTRA_AREA_GALLERIES: string[][] = [
  // Коридорче (7343, 7346, 7347)
  [
    '/Images/House/house-veranda-chardak-woven-rug.jpg',
    '/Images/House/house-corridor-doors-seating-nook.jpg',
    '/Images/House/house-corridor-mountain-windows-view.jpg',
  ],
  // Отвън (7352, 7354, 7356, 7358, 7361)
  [
    '/Images/House/house-exterior-street-stone-wall.jpg',
    '/Images/House/house-facade-street-stone-gate.jpg',
    '/Images/House/house-exterior-two-story-facade.jpg',
    '/Images/House/house-exterior-stone-facade-walkway.jpg',
    '/Images/House/house-exterior-timber-gate-closeup.jpg',
  ],
  // Бани
  [
    '/Images/House/bathroom-vintage-brass.jpg',
    '/Images/House/house-bathroom-floor-vintage-tiles.jpg',
    '/Images/House/house-bathroom-modern-ensuite-vanity.jpg',
    '/Images/House/house-bathroom-panoramic-room-2.jpg',
  ],
];

export default function HouseDetailsPage() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'rooms' | 'tavern' | 'spa' | 'amenities'>('rooms');

  const content = {
    bg: {
      eyebrow: 'КЪЩА ЗА ГОСТИ АБСТРАКТ • С. ГОЛЕЦ',
      title: 'Пространство, комфорт и балканджийски уют',
      subtitle: 'Самостоятелна възрожденска къща със СПА зона, механа и ограден двор за до 15 гости.',
      capacityBadge: 'До 15 гости',
      wholeHouseBadge: '100% самостоятелно наемане',
      heroAlts: [
        'Възрожденска фасада на Къща за гости Абстракт в с. Голец с остъклен чардак, ограден зелен двор и отопляем открит басейн',
        'Автентична стая с огнище и българска фолклорна атмосфера в Къща за гости Абстракт',
        'Отопляем открит басейн с тюркоазена вода и каменна настилка (април – октомври)',
        'Просторна възрожденска спалня с двойно легло, вълнено покривало, дантелен диван и черга',
      ],
      roomAlts: [
        'Стая с огнище в Къща за гости Абстракт – автентично глинено огнище с висящо котле, бакъри, черга и двойно легло',
        'Голяма стая в Къща за гости Абстракт – просторна спалня с двойно легло, разтегателен диван с дантела, дървена маса и черга',
        'Панорамна стая 1 в Къща за гости Абстракт – слънчева спалня с два прозореца с дантелени пердета, дървена ракла и масивни тавански греди',
        'Панорамна стая 2 в Къща за гости Абстракт – уютна спалня с директен излаз към слънчевия чардак и автентични дървени рафтове',
      ],
      detailStripAlts: [
        'Остъклено коридорче с пъстра тъкана черга, масичка за кафе и изглед към планината',
        'Външна фасада на Къща за гости Абстракт в с. Голец с каменна зидария, ограда и дървена порта',
        'Ретро и модерни бани в Къща за гости Абстракт с душ и каменни акценти',
      ],
      detailStripCaptions: [
        'Коридорче',
        'Отвън',
        'Бани',
      ],
      tavernAlts: [
        'Автентично каменно огнище с висящо котле и дървени полици с керамика в Къща за гости Абстракт',
        'Уютен кът с люлеещ се стол и тъкани черги край огнището',
      ],
      spaAlts: [
        'Близък план на отопляемия открит басейн с кристално чиста тюркоазена вода и гранитни стъпала',
        'Изглед изпод дървените греди на навеса към оградения зелен двор и басейна',
        'Вечерен изглед по здрач към осветения двор, каменната пътека и басейна на Къща за гости Абстракт',
      ],
      tabs: {
        rooms: '4 Спални',
        tavern: 'Механа & Кухня',
        spa: 'СПА & Двор',
        amenities: 'Удобства',
      },
      roomsTitle: '4 самостоятелни спални',
      roomsSubtitle: 'Възрожденска топлина, модерни матраци и гледки към планината или басейна.',
      specLabels: {
        guests: 'Гости',
        beds: 'Двойно + диван',
        bath: 'Баня',
      },
      rooms: [
        {
          name: 'Стая с огнище',
          badge: 'Етаж 1 • Планински изглед',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'На етажа',
          features: ['Автентично огнище', 'Панорамна тераса', 'Централно парно', 'Бърз Wi-Fi'],
        },
        {
          name: 'Голяма стая',
          badge: 'Етаж 1 • Просторна',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'На етажа',
          features: ['Голяма площ', 'Планинска тераса', 'Централно парно', 'Бърз Wi-Fi'],
        },
        {
          name: 'Панорамна стая 1',
          badge: 'Самостоятелна баня',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Собствена',
          features: ['Изглед басейн & двор', 'Климатик', 'Излаз към двора', 'Бърз Wi-Fi'],
        },
        {
          name: 'Панорамна стая 2',
          badge: 'Самостоятелна баня',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Собствена',
          features: ['Изглед басейн & двор', 'Климатик', 'Излаз към двора', 'Бърз Wi-Fi'],
        },
      ],
      tavernBadge: 'Механа с камина на пелети',
      tavernFloatingTag: '15+ места • Смарт ТВ & Камина',
      tavernTitle: 'Традиционна механа за цялата компания',
      tavernText: 'Широка трапезария с камина на пелети, Смарт телевизор, музика без вечерен час и собствена баня.',
      tavernPills: [
        'Камина на пелети',
        'Смарт телевизор',
        'Bluetooth парти колонка',
        'Собствен санитарен възел',
      ],
      kitchenBadge: 'Пълно оборудване',
      kitchenTitle: 'Модерна кухня към механата',
      kitchenItems: [
        { title: 'Фурна и котлони', tag: '+ микровълнова' },
        { title: 'Кафемашина', tag: 'За мляно кафе' },
        { title: 'Съдомиялна', tag: 'С включени таблетки' },
        { title: 'Голям хладилник', tag: 'С фризерна част' },
        { title: 'Пълна посуда', tag: 'Тостер и ел. кана' },
        { title: 'Домашен комфорт', tag: 'Пералня, ютия, сешоар' },
      ],
      spaTitle: 'Целогодишен СПА и градински оазис',
      spaItems: [
        {
          stat: '365 дни • Горещо',
          title: 'Външно горещо джакузи',
          desc: 'Постоянно топла вода на открито, включително сред зимен сняг.',
        },
        {
          stat: '3 места • Релакс',
          title: 'Инфрачервена сауна',
          desc: 'Дълбоко затопляне и възстановяване след разходка в Балкана.',
        },
        {
          stat: 'Април – Октомври',
          title: 'Отопляем външен басейн',
          desc: 'Кристална вода, каменна тераса и шезлонги за слънчеви бани.',
        },
        {
          stat: '15+ места • Навес',
          title: 'Барбекю и външна трапезария',
          desc: 'Барбекю на дърва, ел. скара, Смарт ТВ и голяма маса под покрит навес.',
        },
        {
          stat: '1000+ кв.м • Сигурен',
          title: 'Изцяло ограден зелен двор',
          desc: 'Просторна поляна за безопасна игра на деца и домашни любимци.',
        },
      ],
      amenitiesTitle: 'Технологии и удобства без доплащане',
      amenitiesList: [
        { badge: 'Автоматично', label: 'Пелетно парно', desc: 'Топлина във всяка стая през зимата' },
        { badge: 'Бърз обхват', label: 'Високоскоростен Wi-Fi', desc: 'В къщата и двора за хоумофис' },
        { badge: 'Лятна прохлада', label: 'Климатизация', desc: 'Индивидуален контрол по стаите' },
        { badge: 'Механа & BBQ', label: 'Смарт телевизори', desc: 'В механата и барбекю навеса' },
        { badge: 'За празници', label: 'Bluetooth колонка', desc: 'Озвучаване в закритата механа' },
        { badge: 'Пред входа', label: '4 паркоместа', desc: 'Асфалтов достъп до самата порта' },
        { badge: '0 € такса', label: 'Домашни любимци', desc: 'Добре дошли в оградения двор' },
        { badge: 'Без лимит', label: 'Дърва за огрев', desc: 'За камината и външното барбекю' },
      ],
      ctaTitle: 'Готови ли сте за почивка в Балкана?',
      ctaSubtitle: 'Запазете директно цялата къща без комисиони.',
      ctaReserve: 'Резервирайте къщата',
      ctaContact: 'Свържете се с нас',
    },
    el: {
      eyebrow: 'ΞΕΝΩΝΑΣ ABSTRACT • ΧΩΡΙΟ ΓΚΟΛΕΤΣ',
      title: 'Χώρος, άνεση και αυθεντική φιλοξενία',
      subtitle: 'Αποκλειστική ενοικίαση παραδοσιακού ξενώνα με σπα, ταβέρνα και κήπο για έως 15 άτομα.',
      capacityBadge: 'Έως 15 άτομα',
      wholeHouseBadge: '100% αποκλειστική χρήση',
      heroAlts: [
        'Παραδοσιακή πρόσοψη του Ξενώνα Abstract στο Γκόλετς με ξύλινη βεράντα, καταπράσινο κήπο και θερμαινόμενη πισίνα',
        'Αυθεντικό βουλγαρικό δωμάτιο με παραδοσιακό τζάκι και λαογραφική ατμόσφαιρα στον Ξενώνα Abstract',
        'Θερμαινόμενη εξωτερική πισίνα με τιρκουάζ νερά και πέτρινη επένδυση (Απρίλιος – Οκτώβριος)',
        'Ευρύχωρο παραδοσιακό υπνοδωμάτιο με διπλό κρεβάτι, καναπέ με δαντέλα και υφαντό χαλί',
      ],
      roomAlts: [
        'Δωμάτιο με τζάκι στον Ξενώνα Abstract – αυθεντική παραδοσιακή εστία, χάλκινα σκεύη, υφαντό χαλί και διπλό κρεβάτι',
        'Μεγάλο δωμάτιο στον Ξενώνα Abstract – ευρύχωρο υπνοδωμάτιο με διπλό κρεβάτι, καναπέ-κρεβάτι και ξύλινα έπιπλα',
        'Πανοραμικό δωμάτιο 1 στον Ξενώνα Abstract – φωτεινό υπνοδωμάτιο με δαντελένιες κουρτίνες, ξύλινη κασέλα και δοκάρια οροφής',
        'Πανοραμικό δωμάτιο 2 στον Ξενώνα Abstract – άνετο υπνοδωμάτιο με άμεση πρόσβαση στην ηλιόλουστη βεράντα',
      ],
      detailStripAlts: [
        'Κλειστός διάδρομος με παραδοσιακό υφαντό χαλί, γωνιά καφέ και θέα στο βουνό',
        'Εξωτερική πρόσοψη του Ξενώνα Abstract στο Γκόλετς με πέτρινη τοιχοποιία και ξύλινη πύλη',
        'Ρετρό και μοντέρνα μπάνια στον Ξενώνα Abstract με ντους και πέτρινες λεπτομέρειες',
      ],
      detailStripCaptions: [
        'Διάδρομος',
        'Εξωτερικό',
        'Μπάνια',
      ],
      tavernAlts: [
        'Παραδοσιακό πέτρινο τζάκι με χάλκινο καζάνι και ξύλινα ράφια στον Ξενώνα Abstract',
        'Κουνιστή πολυθρόνα και υφαντά χαλιά δίπλα στην παραδοσιακή εστία',
      ],
      spaAlts: [
        'Κοντινή λήψη της θερμαινόμενης εξωτερικής πισίνας με κρυστάλλινα τιρκουάζ νερά και πέτρινα σκαλοπάτια',
        'Θέα κάτω από τα ξύλινα δοκάρια του χαγιατιού προς τον περιφραγμένο κήπο και την πισίνα',
        'Βραδινή όψη του φωτισμένου κήπου, του πέτρινου μονοπατιού και της πισίνας το σούρουπο',
      ],
      tabs: {
        rooms: '4 Υπνοδωμάτια',
        tavern: 'Ταβέρνα & Κουζίνα',
        spa: 'Σπα & Κήπος',
        amenities: 'Παροχές',
      },
      roomsTitle: '4 άνετα υπνοδωμάτια',
      roomsSubtitle: 'Παραδοσιακή ζεστασιά, σύγχρονη άνεση και θέα στο βουνό ή την πισίνα.',
      specLabels: {
        guests: 'Άτομα',
        beds: 'Διπλό + καναπές',
        bath: 'Μπάνιο',
      },
      rooms: [
        {
          name: 'Δωμάτιο με τζάκι',
          badge: '1ος Όροφος • Θέα βουνό',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Ορόφου',
          features: ['Παραδοσιακό τζάκι', 'Βεράντα βουνού', 'Κεντρική θέρμανση', 'Γρήγορο Wi-Fi'],
        },
        {
          name: 'Μεγάλο δωμάτιο',
          badge: '1ος Όροφος • Ευρύχωρο',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Ορόφου',
          features: ['Μεγάλη άνεση', 'Βεράντα με θέα', 'Κεντρική θέρμανση', 'Γρήγορο Wi-Fi'],
        },
        {
          name: 'Πανοραμικό δωμάτιο 1',
          badge: 'Ιδιωτικό μπάνιο',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Ιδιωτικό',
          features: ['Θέα πισίνα & κήπο', 'Κλιματισμός', 'Έξοδος στον κήπο', 'Γρήγορο Wi-Fi'],
        },
        {
          name: 'Πανοραμικό δωμάτιο 2',
          badge: 'Ιδιωτικό μπάνιο',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Ιδιωτικό',
          features: ['Θέα πισίνα & κήπο', 'Κλιματισμός', 'Έξοδος στον κήπο', 'Γρήγορο Wi-Fi'],
        },
      ],
      tavernBadge: 'Ταβέρνα με τζάκι πέλλετ',
      tavernFloatingTag: '15+ θέσεις • Smart TV & Τζάκι',
      tavernTitle: 'Παραδοσιακή ταβέρνα για όλη την παρέα',
      tavernText: 'Μεγάλη τραπεζαρία με τζάκι πέλλετ, Smart TV, μουσική χωρίς ωράριο και ιδιωτικό μπάνιο.',
      tavernPills: [
        'Τζάκι πέλλετ',
        'Smart TV',
        'Ηχείο Bluetooth',
        'Δικό της μπάνιο',
      ],
      kitchenBadge: 'Πλήρης εξοπλισμός',
      kitchenTitle: 'Σύγχρονη κουζίνα δίπλα στην ταβέρνα',
      kitchenItems: [
        { title: 'Φούρνος & εστίες', tag: '+ μικροκυμάτων' },
        { title: 'Καφετιέρα', tag: 'Για αλεσμένο καφέ' },
        { title: 'Πλυντήριο πιάτων', tag: 'Με ταμπλέτες' },
        { title: 'Μεγάλο ψυγείο', tag: 'Με καταψύκτη' },
        { title: 'Πλήρη σκεύη', tag: 'Τοστιέρα & βραστήρας' },
        { title: 'Άνεση σπιτιού', tag: 'Πλυντήριο & σίδερο' },
      ],
      spaTitle: 'Σπα και κήπος όλο τον χρόνο',
      spaItems: [
        {
          stat: '365 ημέρες • Ζεστό',
          title: 'Εξωτερικό ζεστό τζακούζι',
          desc: 'Σταθερά ζεστό νερό όλο τον χρόνο, ακόμη και στο χιόνι.',
        },
        {
          stat: '3 θέσεις • Χαλάρωση',
          title: 'Σάουνα υπερύθρων',
          desc: 'Βαθιά αποτοξίνωση και ξεκούραση μετά τη βόλτα στο βουνό.',
        },
        {
          stat: 'Απρίλιος – Οκτώβριος',
          title: 'Θερμαινόμενη πισίνα',
          desc: 'Κρυστάλλινα νερά, πέτρινη βεράντα και ξαπλώστρες.',
        },
        {
          stat: '15+ θέσεις • Στέγαστρο',
          title: 'Μπάρμπεκιου & τραπεζαρία',
          desc: 'Ψησταριά με ξύλα, ηλεκτρική σχάρα, Smart TV και μεγάλο τραπέζι έξω.',
        },
        {
          stat: '1.000+ τ.μ. • Ασφαλής',
          title: 'Περιφραγμένος κήπος',
          desc: 'Καταπράσινο γκαζόν ασφαλές για παιδιά και κατοικίδια.',
        },
      ],
      amenitiesTitle: 'Τεχνολογία και παροχές χωρίς χρέωση',
      amenitiesList: [
        { badge: 'Αυτόματη', label: 'Θέρμανση πέλλετ', desc: 'Ζεστασιά σε όλο το σπίτι τον χειμώνα' },
        { badge: 'Υψηλή ταχύτητα', label: 'Γρήγορο Wi-Fi', desc: 'Σε όλα τα δωμάτια και τον κήπο' },
        { badge: 'Δροσιά', label: 'Κλιματισμός', desc: 'Σε υπνοδωμάτια και κοινόχρηστους χώρους' },
        { badge: 'Ταβέρνα & BBQ', label: 'Smart TV', desc: 'Στην ταβέρνα και στο στεγασμένο BBQ' },
        { badge: 'Για πάρτι', label: 'Ηχείο Bluetooth', desc: 'Μουσική στην εσωτερική ταβέρνα' },
        { badge: 'Στην είσοδο', label: '4 θέσεις στάθμευσης', desc: 'Άμεση πρόσβαση από άσφαλτο' },
        { badge: '0 € χρέωση', label: 'Κατοικίδια δωρεάν', desc: 'Ευπρόσδεκτα στον ασφαλή κήπο' },
        { badge: 'Απεριόριστα', label: 'Δωρεάν καυσόξυλα', desc: 'Για το τζάκι και το μπάρμπεκιου' },
      ],
      ctaTitle: 'Έτοιμοι για απόδραση στο βουνό;',
      ctaSubtitle: 'Κάντε απευθείας κράτηση ολόκληρου του σπιτιού.',
      ctaReserve: 'Κράτηση σπιτιού',
      ctaContact: 'Επικοινωνία',
    },
    en: {
      eyebrow: 'ABSTRACT GUEST HOUSE • GOLETS VILLAGE',
      title: 'Space, Comfort & Balkan Mountain Charm',
      subtitle: 'Exclusive whole-house Revival estate with private spa, fireplace tavern, and fenced garden for up to 15 guests.',
      capacityBadge: 'Up to 15 guests',
      wholeHouseBadge: '100% Exclusive Whole House',
      heroAlts: [
        'Bulgarian Revival facade of Guest House Abstract in Golets with glazed timber veranda, enclosed green lawn, and heated outdoor pool',
        'Authentic Bulgarian Hearth Room showcasing traditional folkloric heritage at Guest House Abstract',
        'Crystal-clear heated outdoor swimming pool with natural stone coping (open April through October)',
        'Spacious Revival bedroom with wool-draped double bed, lace sofa bed, rustic wooden table, and handwoven cherga rug',
      ],
      roomAlts: [
        'Room with Fireplace at Guest House Abstract – open clay hearth with hanging iron cauldron, copper vessels, cherga rug, and double bed',
        'Large Room at Guest House Abstract – spacious bedroom with double bed, lace-draped pull-out sofa bed, rustic table, and woven cherga rug',
        'Panoramic Room 1 at Guest House Abstract – sunlit bedroom with twin lace-curtained windows, carved wooden chest, and dark ceiling beams',
        'Panoramic Room 2 at Guest House Abstract – cozy bedroom opening onto the sunlit veranda framed by antique wooden shelves',
      ],
      detailStripAlts: [
        'Glazed upper corridor with traditional woven Bulgarian rug, coffee nook, and mountain windows',
        'Exterior stone masonry facade and solid timber village gate of Abstract Guest House in Golets',
        'Vintage Revival and modern en-suite bathrooms with rain showers and natural stone accents',
      ],
      detailStripCaptions: [
        'Hallway & Veranda',
        'Exterior & Gate',
        'Bathrooms',
      ],
      tavernAlts: [
        'Authentic stone hearth with hanging iron cauldron and carved wooden pottery shelves at Guest House Abstract',
        'Fireside rocking chair and handwoven cherga rugs beside the stone hearth',
      ],
      spaAlts: [
        'Close-up of the sunlit turquoise heated outdoor swimming pool and granite steps',
        'View from beneath the dark timber porch beams across the enclosed green courtyard lawn toward the pool',
        'Wide twilight view across the illuminated courtyard garden, flagstone stepping path, and pool at dusk',
      ],
      tabs: {
        rooms: '4 Bedrooms',
        tavern: 'Tavern & Kitchen',
        spa: 'Spa & Garden',
        amenities: 'All Amenities',
      },
      roomsTitle: '4 Private Revival Bedrooms',
      roomsSubtitle: 'Handcrafted heritage warmth, plush mattresses, and mountain or pool views.',
      specLabels: {
        guests: 'Guests',
        beds: 'Double + Sofa',
        bath: 'Bathroom',
      },
      rooms: [
        {
          name: 'Room with Fireplace',
          badge: '1st Floor • Mountain View',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Floor Bath',
          features: ['Authentic hearth', 'Mountain terrace', 'Central heating', 'Fast Wi-Fi'],
        },
        {
          name: 'Large Room',
          badge: '1st Floor • Generous Space',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'Floor Bath',
          features: ['Spacious footprint', 'Mountain terrace', 'Central heating', 'Fast Wi-Fi'],
        },
        {
          name: 'Panoramic Room 1',
          badge: 'En-Suite Bathroom',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'En-Suite',
          features: ['Pool & garden view', 'Air conditioning', 'Direct yard access', 'Fast Wi-Fi'],
        },
        {
          name: 'Panoramic Room 2',
          badge: 'En-Suite Bathroom',
          guestsVal: '3–4',
          bedsVal: '2 + 2',
          bathVal: 'En-Suite',
          features: ['Pool & garden view', 'Air conditioning', 'Direct yard access', 'Fast Wi-Fi'],
        },
      ],
      tavernBadge: 'Tavern with Pellet Fireplace',
      tavernFloatingTag: '15+ Seats • Smart TV & Fireplace',
      tavernTitle: 'Traditional Balkan Tavern (Mehana)',
      tavernText: 'Communal timber dining hall with a pellet fireplace, Smart TV, no indoor curfew, and private guest bath.',
      tavernPills: [
        'Pellet Fireplace',
        'Smart TV',
        'Bluetooth Party Speaker',
        'Dedicated Guest Bath',
      ],
      kitchenBadge: 'Full Chef Setup',
      kitchenTitle: 'Modern Open Kitchen',
      kitchenItems: [
        { title: 'Oven & Cooktop', tag: '+ Microwave' },
        { title: 'Coffee Maker', tag: 'Ground coffee' },
        { title: 'Dishwasher', tag: 'Tablets included' },
        { title: 'Full Fridge', tag: 'With freezer' },
        { title: 'Full Cookware', tag: 'Toaster & kettle' },
        { title: 'Home Essentials', tag: 'Washer, iron, dryer' },
      ],
      spaTitle: 'Four-Season Spa & Private Grounds',
      spaItems: [
        {
          stat: '365 Days • Heated',
          title: 'Outdoor Hot Jacuzzi',
          desc: 'Constant hot water year-round, including snowy winter nights.',
        },
        {
          stat: '3 Seats • Detox',
          title: 'Infrared Sauna',
          desc: 'Restorative warmth after a day exploring mountain trails.',
        },
        {
          stat: 'April – October',
          title: 'Heated Outdoor Pool',
          desc: 'Sunlit turquoise water, stone deck, and poolside loungers.',
        },
        {
          stat: '15+ Seats • Covered',
          title: 'Stone BBQ & Dining Patio',
          desc: 'Wood grill, electric grill, Smart TV, and dining table under timber beams.',
        },
        {
          stat: '1,000+ sq.m • Fenced',
          title: 'Enclosed Green Garden',
          desc: 'Child- and pet-safe private lawn surrounded by clean mountain air.',
        },
      ],
      amenitiesTitle: 'All-Inclusive Comfort & Connectivity',
      amenitiesList: [
        { badge: 'Automated', label: 'Pellet Heating', desc: 'Toasty central warmth in every room' },
        { badge: 'Remote-Ready', label: 'High-Speed Wi-Fi', desc: 'Full house and courtyard coverage' },
        { badge: 'Summer Cool', label: 'Air Conditioning', desc: 'Climate units in bedrooms & living' },
        { badge: 'Tavern & BBQ', label: 'Smart TVs', desc: 'In the mehana tavern and BBQ pavilion' },
        { badge: 'Celebrations', label: 'Bluetooth Speaker', desc: 'Party sound system for the tavern' },
        { badge: 'At the Gate', label: '4 Free Parking Spots', desc: 'Paved asphalt right to the door' },
        { badge: '0 € Fee', label: 'Pets Stay Free', desc: 'Full run of the fenced garden' },
        { badge: 'Unlimited', label: 'Free Firewood', desc: 'Logs for fireplace & stone BBQ' },
      ],
      ctaTitle: 'Ready for Your Private Mountain Escape?',
      ctaSubtitle: 'Book the entire house directly with zero platform fees.',
      ctaReserve: 'Book The House',
      ctaContact: 'Get in Touch',
    },
  };

  const t = content[language as keyof typeof content] || content.en;

  const kitchenIcons = [Flame, Coffee, Droplets, Snowflake, UtensilsCrossed, Shirt];
  const amenityIcons = [ThermometerSun, Wifi, Wind, Tv, Volume2, Car, Dog, FireplaceIcon];

  return (
    <div className="min-h-screen bg-[#F5F2ED] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="rounded-2xl border border-zinc-300/80 bg-white/70 backdrop-blur-xs p-6 md:p-10 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#5B7A3A]">
              {t.eyebrow}
            </p>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-zinc-700 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#5B7A3A]" aria-hidden="true" />
                <span className="tabular-nums font-semibold text-zinc-900">{t.capacityBadge}</span>
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-300" aria-hidden="true" />
              <span>{t.wholeHouseBadge}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-zinc-900 tracking-tight text-balance mb-3">
            {t.title}
          </h1>
          <p className="text-sm md:text-base text-zinc-700 max-w-2xl text-pretty mb-8">
            {t.subtitle}
          </p>

          {/* Image Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 rounded-xl overflow-hidden">
            <div className="relative md:col-span-2 h-72 md:h-96">
              <Image
                src="/Images/House/house-facade-pool-courtyard.jpg"
                alt={t.heroAlts[0]}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="relative h-72 md:h-96">
              <Image
                src="/Images/House/hearth-room-folk-costume.jpg"
                alt={t.heroAlts[1]}
                fill
                className="object-cover object-top rounded-lg"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
            <div className="grid grid-rows-2 gap-4 h-72 md:h-96">
              <div className="relative h-full">
                <Image
                  src="/Images/House/pool-turquoise-water-closeup.jpg"
                  alt={t.heroAlts[2]}
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <div className="relative h-full">
                <Image
                  src="/Images/House/large-room-wide.jpg"
                  alt={t.heroAlts[3]}
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Tabs (Cohesive Segmented Control with Mathematical Radius) */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-zinc-200/70 border border-zinc-300/80 backdrop-blur-xs"
          >
            {(['rooms', 'tavern', 'spa', 'amenities'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={'house-details-tab-' + tab}
                aria-selected={activeTab === tab}
                aria-controls={'house-details-panel-' + tab}
                onClick={() => setActiveTab(tab)}
                className={[
                  'inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all',
                  activeTab === tab
                    ? 'bg-[#5B7A3A] text-white shadow-xs'
                    : 'text-zinc-700 hover:text-zinc-900 hover:bg-white/60',
                ].join(' ')}
              >
                {tab === 'rooms' && <Bed className="w-4 h-4" aria-hidden="true" />}
                {tab === 'tavern' && <FireplaceIcon className="w-4 h-4" />}
                {tab === 'spa' && <JacuzziIcon className="w-4 h-4" />}
                {tab === 'amenities' && <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />}
                <span>{t.tabs[tab]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Bedrooms */}
        {activeTab === 'rooms' && (
          <div
            id="house-details-panel-rooms"
            role="tabpanel"
            aria-labelledby="house-details-tab-rooms"
            className="space-y-6"
          >
            <div className="text-center max-w-xl mx-auto mb-6">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-zinc-900 text-balance mb-1.5">
                {t.roomsTitle}
              </h2>
              <p className="text-zinc-600 text-sm md:text-base text-pretty">
                {t.roomsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.rooms.map((room, idx) => (
                <article
                  key={idx}
                  className="bg-white/80 backdrop-blur-xs rounded-2xl border border-zinc-300/80 overflow-hidden shadow-xs hover:border-[#5B7A3A]/40 transition-colors"
                >
                  <RoomPhotoCarousel
                    images={ROOM_IMAGE_GALLERIES[idx] || ROOM_IMAGE_GALLERIES[0]}
                    altBase={t.roomAlts[idx] || room.name}
                    badge={room.badge}
                    title={room.name}
                    heightClass="h-64 sm:h-72"
                  />

                  <div className="p-5">
                    {/* Unified Mathematical Spec Strip (No Box-in-a-Box) */}
                    <div className="grid grid-cols-3 divide-x divide-zinc-200 border-y border-zinc-200/80 py-3 mb-4 text-center">
                      <div className="px-2">
                        <p className="tabular-nums text-sm font-bold text-zinc-900 leading-tight">{room.guestsVal}</p>
                        <p className="text-xs text-zinc-600 mt-0.5">{t.specLabels.guests}</p>
                      </div>
                      <div className="px-2">
                        <p className="tabular-nums text-sm font-bold text-zinc-900 leading-tight">{room.bedsVal}</p>
                        <p className="text-xs text-zinc-600 mt-0.5">{t.specLabels.beds}</p>
                      </div>
                      <div className="px-2">
                        <p className="tabular-nums text-sm font-bold text-zinc-900 leading-tight">{room.bathVal}</p>
                        <p className="text-xs text-zinc-600 mt-0.5">{t.specLabels.bath}</p>
                      </div>
                    </div>

                    {/* Scannable Feature Checklist */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {room.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-700"
                        >
                          <Check className="w-3.5 h-3.5 text-[#5B7A3A] shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            {/* Corridor, Exterior & Bathrooms Interactive Carousels */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3">
              {EXTRA_AREA_GALLERIES.map((gallery, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden border border-zinc-300/80 shadow-xs"
                >
                  <RoomPhotoCarousel
                    images={gallery}
                    altBase={t.detailStripAlts[idx]}
                    title={t.detailStripCaptions[idx]}
                    heightClass="h-60 sm:h-64"
                    compactCaption
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Tavern & Kitchen */}
        {activeTab === 'tavern' && (
          <div
            id="house-details-panel-tavern"
            role="tabpanel"
            aria-labelledby="house-details-tab-tavern"
            className="rounded-2xl border border-zinc-300/80 bg-white/70 backdrop-blur-xs p-6 md:p-10 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Heritage Photo Collage */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="col-span-2 relative h-60 sm:h-64 rounded-xl overflow-hidden border border-zinc-300/80">
                  <Image
                    src="/Images/House/house-mehana-fireplace-woodstove-tavern.jpg"
                    alt={t.tavernAlts[0]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-black/60 backdrop-blur-md text-white">
                    <FireplaceIcon className="w-3.5 h-3.5 text-amber-300" />
                    <span>{t.tavernFloatingTag}</span>
                  </span>
                </div>
                <div className="col-span-2 relative h-44 rounded-xl overflow-hidden border border-zinc-300/80">
                  <Image
                    src="/Images/House/house-mehana-kitchen-counter-dining.jpg"
                    alt={t.tavernAlts[1]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              {/* Right Scannable Specs */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase text-[#5B7A3A] mb-2">
                    {t.tavernBadge}
                  </p>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-zinc-900 text-balance mb-2">
                    {t.tavernTitle}
                  </h2>
                  <p className="text-zinc-700 text-sm md:text-base text-pretty mb-4">
                    {t.tavernText}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {t.tavernPills.map((pill, pIdx) => (
                      <span
                        key={pIdx}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200/80 bg-white/80 text-xs sm:text-sm font-medium text-zinc-800"
                      >
                        {pIdx === 0 && <FireplaceIcon className="w-3.5 h-3.5 text-[#5B7A3A]" />}
                        {pIdx === 1 && <Volume2 className="w-3.5 h-3.5 text-[#5B7A3A]" aria-hidden="true" />}
                        {pIdx === 2 && <Bath className="w-3.5 h-3.5 text-[#5B7A3A]" aria-hidden="true" />}
                        <span>{pill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-200/80">
                  <p className="text-xs font-bold tracking-widest uppercase text-[#5B7A3A] mb-2">
                    {t.kitchenBadge}
                  </p>
                  <h3 className="text-lg md:text-xl font-serif font-bold text-zinc-900 text-balance mb-4">
                    {t.kitchenTitle}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {t.kitchenItems.map((item, idx) => {
                      const Icon = kitchenIcons[idx] || UtensilsCrossed;
                      return (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border border-zinc-200/80 bg-white/80 flex items-start gap-2.5"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#5B7A3A]/10 text-[#5B7A3A] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-zinc-900 leading-tight">
                              {item.title}
                            </p>
                            <p className="text-xs text-zinc-600 mt-0.5">{item.tag}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Spa & Yard */}
        {activeTab === 'spa' && (
          <div
            id="house-details-panel-spa"
            role="tabpanel"
            aria-labelledby="house-details-tab-spa"
            className="space-y-6"
          >
            <h2 className="sr-only text-balance">{t.spaTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                '/Images/House/house-outdoor-hot-jacuzzi-bubbles.jpg',
                '/Images/House/house-infrared-sauna-glass-cabin.jpg',
                '/Images/House/house-pool-courtyard-stone-walkway.jpg',
              ].map((src, idx) => (
                <div
                  key={src}
                  className="relative h-60 rounded-xl overflow-hidden border border-zinc-300/80 shadow-xs"
                >
                  <Image
                    src={src}
                    alt={t.spaAlts[idx]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {t.spaItems.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 backdrop-blur-xs rounded-2xl border border-zinc-300/80 p-5 flex flex-col justify-between hover:border-[#5B7A3A]/50 transition-colors shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-[#5B7A3A]/10 text-[#5B7A3A] flex items-center justify-center shrink-0">
                        {idx === 0 ? <JacuzziIcon className="w-4 h-4" /> :
                          idx === 1 ? <SaunaIcon className="w-4 h-4" /> :
                            idx === 2 ? <PoolIcon className="w-4 h-4" /> :
                              idx === 3 ? <BbqIcon className="w-4 h-4" /> :
                                <Trees className="w-4 h-4" aria-hidden="true" />}
                      </div>
                      <span className="text-xs font-semibold text-[#5B7A3A] tabular-nums">
                        {item.stat}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-zinc-900 mb-1.5 text-balance">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed text-pretty">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: All Amenities */}
        {activeTab === 'amenities' && (
          <div
            id="house-details-panel-amenities"
            role="tabpanel"
            aria-labelledby="house-details-tab-amenities"
            className="rounded-2xl border border-zinc-300/80 bg-white/70 backdrop-blur-xs p-6 md:p-10 shadow-xs"
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-zinc-900 mb-6 text-center text-balance">
              {t.amenitiesTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.amenitiesList.map((item, idx) => {
                const Icon = amenityIcons[idx] || Droplets;
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl border border-zinc-200/80 bg-white/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-[#5B7A3A]/10 text-[#5B7A3A] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-[#5B7A3A]">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-zinc-900 mb-1 text-sm sm:text-base text-balance">{item.label}</h3>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed text-pretty">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Atmospheric Bottom CTA Card */}
        <div className="mt-12 relative rounded-2xl overflow-hidden border border-zinc-900/10 shadow-xs">
          {/* Authentic Property Background */}
          <div className="absolute inset-0">
            <Image
              src="/Images/House/courtyard-pool-dusk-wide.jpg"
              alt={t.heroAlts[0]}
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          {/* Calm Scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/60"
            aria-hidden="true"
          />
          {/* Content */}
          <div className="relative z-10 px-6 py-12 md:px-12 md:py-16 text-center max-w-2xl mx-auto text-white">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mb-3 text-balance drop-shadow-xs">
              {t.ctaTitle}
            </h2>
            <p className="text-white/85 max-w-xl mx-auto mb-8 text-sm md:text-base text-pretty drop-shadow-xs">
              {t.ctaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/house/reserve"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#5B7A3A] text-white font-semibold text-sm hover:bg-[#4d6831] active:scale-[0.98] transition-all shadow-xs"
              >
                <span>{t.ctaReserve}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/house/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/30 bg-white/10 backdrop-blur-xs text-white font-semibold text-sm hover:bg-white/20 active:scale-[0.98] transition-all"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>{t.ctaContact}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
