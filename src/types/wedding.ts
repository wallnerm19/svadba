/**
 * Typy pre centrálnu konfiguráciu svadobnej stránky (src/config/wedding.ts).
 * Vďaka nim TypeScript upozorní na chýbajúce alebo zle zadané údaje.
 */

/** Identifikátory sekcií – používajú sa ako HTML kotvy (#o-nas …). */
export type SectionId = 'uvod' | 'o-nas' | 'svadba' | 'harmonogram' | 'fotogaleria' | 'informacie' | 'dary' | 'rsvp';

/** Názvy ikon, ktoré je možné použiť v konfigurácii (mapované na Lucide ikony). */
export type IconName =
  | 'arrival'
  | 'rings'
  | 'camera'
  | 'dinner'
  | 'dance'
  | 'music'
  | 'cake'
  | 'moon'
  | 'heart'
  | 'champagne'
  | 'gift'
  | 'plane'
  | 'home'
  | 'car'
  | 'bus'
  | 'parking'
  | 'shirt'
  | 'child'
  | 'phone'
  | 'mail'
  | 'sparkles'
  | 'map'
  | 'coffee'
  | 'flower'
  | 'photobooth'
  | 'couple'
  | 'plate'
  | 'bonnet'
  | 'firstDance';

export interface ImageAsset {
  /** Cesta k obrázku v priečinku /public, napr. "images/hero.jpg" (bez úvodnej lomky). */
  src: string;
  /** Popis obrázka pre čítačky obrazovky a vyhľadávače. */
  alt: string;
  /** Rozmery v pixeloch – zabraňujú „poskakovaniu“ stránky pri načítaní. */
  width?: number;
  height?: number;
  /** Zaostrenie výrezu (CSS object-position), napr. "50% 30%". */
  focus?: string;
}

export interface Venue {
  /** Úvodná veta karty, napr. „Obrad aj hostina sa budú konať na jednom mieste.“ */
  label: string;
  name: string;
  /** Časy programu vo formáte HH:MM (miestny čas svadby), napr. obrad a hostina. */
  times: { label: string; time: string }[];
  address: string;
  description?: string;
  /** Vlastný odkaz na Google Maps. Ak chýba, vytvorí sa automaticky z adresy. */
  mapsUrl?: string;
  /** Detské fotky snúbencov s popisom – ľavá polovica karty miesta konania. */
  childhood?: {
    caption: string;
    /** Jedna spojená fotka; label = text v spodnom okraji „výtlačku“. */
    image: ImageAsset & { label: string };
  };
}

export interface ScheduleItem {
  /** Čas vo formáte HH:MM, prípadne rozsah „HH:MM – HH:MM“. */
  time: string;
  title: string;
  description?: string;
  icon: IconName;
}

export interface GalleryImage extends ImageAsset {
  caption?: string;
}

export interface InfoCard {
  icon: IconName;
  title: string;
  paragraphs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Contact {
  name: string;
  role: string;
  phone?: string;
  email?: string;
}

export interface GiftOption {
  icon: IconName;
  title: string;
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  intro?: string;
}

export interface WeddingConfig {
  couple: {
    bride: string;
    groom: string;
    /** Spojka medzi menami – zvyčajne „&“. */
    separator: string;
    /** Poradie mien na stránke: 'bride-first' (nevesta & ženích) alebo 'groom-first' (ženích & nevesta). */
    order: 'bride-first' | 'groom-first';
  };

  date: {
    /** Začiatok svadby v miestnom čase: "RRRR-MM-DDTHH:MM". Odpočet beží do tohto okamihu. */
    start: string;
    /** Predpokladaný koniec osláv (pre kalendár), tiež v miestnom čase. */
    end: string;
    /** IANA časové pásmo miesta svadby, napr. "Europe/Bratislava". */
    timeZone: string;
  };

  /** Mesto / oblasť zobrazená v úvode. */
  location: string;

  seo: {
    title: string;
    description: string;
    /** Obrázok pre náhľad pri zdieľaní (ideálne 1200 × 630 px, JPG/PNG). */
    ogImage: string;
    /** Plná verejná adresa stránky, napr. "https://meno.github.io/svadba/". Voliteľné. */
    siteUrl?: string;
  };

  /** Ktoré voliteľné sekcie sa majú zobraziť. */
  sections: {
    story: boolean;
    schedule: boolean;
    gallery: boolean;
    info: boolean;
    gifts: boolean;
    rsvp: boolean;
  };

  /** Položky navigácie v poradí, v akom sa zobrazia. Skryté sekcie sa vynechajú automaticky. */
  navigation: { id: SectionId; label: string }[];

  /** Úvodná animácia – stránka sa najprv ukáže ako zapečatená obálka. */
  envelope: {
    enabled: boolean;
    /** Malý nadpis nad obálkou. */
    eyebrow: string;
    /** Text tlačidla na otvorenie. */
    openLabel: string;
    /** Text na pozvánke, ktorá sa vysunie z obálky. */
    cardText: string;
  };

  hero: {
    eyebrow: string;
    headline: string;
    quote: string;
    image: ImageAsset;
  };

  countdown: {
    title: string;
    /** Text, ktorý nahradí odpočet po začiatku svadby. */
    afterTitle: string;
    afterMessage: string;
  };

  /** Krátky blok „O nás“ – jedna fotka a pár viet. */
  story: {
    eyebrow: string;
    title: string;
    text: string;
    image: ImageAsset;
  };

  details: SectionHeading & {
    /** Miesto obradu aj hostiny. */
    venue: Venue;
    calendar: {
      title: string;
      /** Názov udalosti v kalendári hosťa, napr. „Svadba Michaely a Martina“. */
      eventTitle: string;
      description: string;
      /** Popis udalosti v kalendári hosťa. */
      eventDescription: string;
    };
    /** Mapa miesta svadby (Google Maps, bez API kľúča). */
    map: {
      enabled: boolean;
      title: string;
      description?: string;
      /** GPS súradnice bodu na mape. */
      lat: number;
      lng: number;
      /** Priblíženie mapy (1 = celý svet, 18 = jednotlivé budovy). */
      zoom: number;
    };
  };

  schedule: SectionHeading & {
    items: ScheduleItem[];
    /** Poznámka pod harmonogramom (napr. že je orientačný). */
    note?: string;
  };

  rsvp: SectionHeading & {
    /** Odkaz na Google formulár (tvar https://docs.google.com/forms/d/e/…/viewform). */
    formUrl: string;
    /** Termín potvrdenia účasti vo formáte RRRR-MM-DD. */
    deadline: string;
    buttonLabel: string;
    /** Zobraziť formulár aj priamo vložený v stránke (iframe) pod tlačidlom. */
    embed: boolean;
    note?: string;
  };

  gallery: SectionHeading & {
    images: GalleryImage[];
  };

  info: SectionHeading & {
    cards: InfoCard[];
    faqTitle: string;
    faq: FaqItem[];
    contactsTitle: string;
    contacts: Contact[];
  };

  gifts: SectionHeading & {
    message: string;
    options: GiftOption[];
    signature: string;
  };

  closing: {
    eyebrow: string;
    title: string;
    message: string;
    image: ImageAsset;
  };

  footer: {
    note: string;
  };
}
