/* ==========================================================================
   Luke Wells Creative — Portfolio Data Catalog
   --------------------------------------------------------------------------
   Edit or add entries below to update the portfolio gallery automatically.
   `file` must match the exact filename (and capitalization) inside Images/Portfolio/.
   Valid `category` values: "book-covers" | "fantasy-art" | "personal"
   ========================================================================== */

(function (window) {
  "use strict";

  const PORTFOLIO_CATEGORIES = {
    all: { id: "all", label: "All Works" },
    "book-covers": { id: "book-covers", label: "Book Covers" },
    "fantasy-art": { id: "fantasy-art", label: "Fantasy Art" },
    personal: { id: "personal", label: "Personal" }
  };

  const PORTFOLIO_ITEMS = [
    /* ---------- Book Covers ---------- */
    {
      id: "heritage-of-loss-crop",
      title: "Heritage of Loss — Cover Art",
      file: "Cover Illustration_Crop.png",
      category: "book-covers",
      featured: false,
      year: "Client Commission",
      medium: "Digital Illustration",
      description:
        "Front-cover illustration for Heritage of Loss (A Tears of the Aashahl Novel) by Arden Emil — a lone rider overlooking a burning walled city at dawn."
    },
    {
      id: "heritage-of-loss-promo-textless",
      title: "Heritage of Loss — Key Art",
      file: "Promotional_No Title.png",
      category: "book-covers",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Client Commission",
      medium: "Digital Illustration",
      description:
        "Textless ensemble key art uniting the main cast of Heritage of Loss beneath storm-heavy skies and the looming walls of the realm."
    },
    {
      id: "heritage-of-loss-full",
      title: "Heritage of Loss — Wraparound Art",
      file: "Cover Illustration_Full.png",
      category: "book-covers",
      featured: false,
      year: "Client Commission",
      medium: "Digital Illustration",
      description:
        "Full uncropped wraparound painting crafted for the paperback jacket, spanning wind-swept grasslands to the besieged citadel beyond."
    },
    {
      id: "heritage-of-loss-jacket",
      title: "Heritage of Loss — Full Jacket",
      file: "Cover Illustration_Text.png",
      category: "book-covers",
      featured: false,
      year: "Book Cover Design",
      medium: "Illustration & Typography",
      description:
        "Complete front, spine, and back cover jacket layout featuring custom typography, gilded ornamental framing, and back-cover synopsis design."
    },
    {
      id: "heritage-of-loss-promo",
      title: "Heritage of Loss — Poster",
      file: "Promotional_Heritage of Loss.png",
      category: "book-covers",
      featured: false,
      year: "Promotional Design",
      medium: "Illustration & Title Treatment",
      description:
        "Promotional poster variant pairing the ensemble cast painting with custom carved gold display lettering."
    },
    {
      id: "heritage-of-loss-hardback",
      title: "Heritage of Loss — Hardback Foil Edition",
      file: "Cover Design_Hardback.jpg",
      category: "book-covers",
      featured: true,
      featuredLayout: "wide",
      year: "Book Cover Design",
      medium: "Graphic & Foil Stamp Design",
      description:
        "Collector's hardback case-wrap concept featuring gold-on-obsidian linework, emblem heraldry, and custom scripted accents."
    },
    {
      id: "at-full-draw-cover",
      title: "At Full Draw — Novella Jacket",
      file: "Cover Design_At Full Draw.png",
      category: "book-covers",
      featured: false,
      year: "Book Cover Design",
      medium: "Illustration & Layout",
      description:
        "Wraparound cover design for At Full Draw (Novellas of Miljah, Vol. 1) by Arden Emil — stained-glass iconography framed in forest green and silver."
    },

    /* ---------- Fantasy Art ---------- */
    {
      id: "balrog-2",
      title: "Shadow & Flame (Balrog II)",
      file: "Balrog_2.webp",
      category: "fantasy-art",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Fantasy Illustration",
      medium: "Digital Painting",
      description:
        "Darker reimagining of the demonic shadow and flame — volcanic skin, smoldering halo, blade of fire, and a trailing ember whip."
    },
    {
      id: "aspect-of-the-wild",
      title: "Aspect of the Wild",
      file: "Aspect of the Wild.jpg",
      category: "fantasy-art",
      featured: true,
      featuredLayout: "wide",
      year: "Fantasy Illustration",
      medium: "Digital Painting",
      description:
        "A twilight druid channels a spectral wolf sigil in the misty reeds while her silent pack emerges from the treeline."
    },
    {
      id: "werewolf-moonlit",
      title: "Moonlit Stalker",
      file: "Werewolf_Luke Wells_Low Resolution.jpg",
      category: "fantasy-art",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Fantasy Illustration",
      medium: "Digital Painting",
      description:
        "Silhouetted against a massive harvest moon and gnarled pines, a lycanthrope pauses on the ridge before the hunt."
    },
    {
      id: "balrog-1",
      title: "Flame of Udûn (Balrog I)",
      file: "Balrog_1.webp",
      category: "fantasy-art",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Fantasy Illustration",
      medium: "Digital Painting",
      description:
        "Earlier high-key exploration of ancient fire and fury, bathed in molten gold, incandescent ash, and sweeping flame."
    },
    {
      id: "ralenn",
      title: "Ralenn",
      file: "Ralenn.png",
      category: "fantasy-art",
      featured: false,
      year: "Character Illustration",
      medium: "Digital Painting",
      description:
        "Character portrait of Ralenn drawn against a storm-lit alpine horizon, detailed with hammered breastplate heraldry and winged hilt."
    },
    {
      id: "lirah-and-riidak",
      title: "Lirah and Riidak",
      file: "Lirah and Riidak.PNG",
      category: "fantasy-art",
      featured: false,
      year: "Character Illustration",
      medium: "Digital Painting",
      description:
        "Full-resolution character illustration — placeholder description ready to customize with story notes and project details."
    },
    {
      id: "malcontent",
      title: "Malcontent",
      file: "Malcontent.PNG",
      category: "fantasy-art",
      featured: false,
      year: "Fantasy Illustration",
      medium: "Digital Painting",
      description:
        "Deep beneath green-lit waters, a brooding sea-dweller gazes down at a sunken blade resting motionless in the abyss."
    },
    {
      id: "ebon-and-ivory",
      title: "Ebon and Ivory",
      file: "Ebon and Ivory.PNG",
      category: "fantasy-art",
      featured: false,
      year: "Fantasy Illustration",
      medium: "Digital Painting",
      description:
        "A pale unicorn treads forward through fog-drenched woodland, framed by hanging charms and a single shaft of canopy light."
    },

    /* ---------- Personal ---------- */
    {
      id: "pale-priestess",
      title: "Pale Priestess",
      file: "Pale Priestess_Artstation.png",
      category: "personal",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Personal Study",
      medium: "Digital Portrait",
      description:
        "Atmospheric character portrait exploring translucent skin tones, rose-gold filigree, braided silver hair, and luminous upturned eyes."
    },
    {
      id: "remember-we-die",
      title: "Remember We Die",
      file: "luke-wells-remember-we-die.jpg",
      category: "personal",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Personal Work",
      medium: "Digital Portrait",
      description:
        "A memento mori portrait crowned in antlers and muted roses, blending classical stillness with crumbling obsidian textures."
    },
    {
      id: "alabrijes",
      title: "Alabrijes",
      file: "LukeWells_Alabrijes.jpg",
      category: "personal",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Personal Work",
      medium: "Digital Illustration",
      description:
        "Candlelit sanctuary scene inspired by Día de los Muertos folklore, uniting marigold offerings with a glowing spirit bull."
    },
    {
      id: "fat-lady-portrait",
      title: "Portrait of the Fat Lady",
      file: "Fat Lady Portrait.png",
      category: "personal",
      featured: true,
      featuredLayout: "portrait-top",
      year: "Personal Tribute",
      medium: "Digital Painting",
      description:
        "Classical oil-inspired character portrait set on a rose-draped balcony overlooking a distant riverside castle."
    }
  ];

  function getImageSrc(file) {
    return "Images/Portfolio/" + encodeURI(file);
  }

  function getCategoryLabel(categoryId) {
    const entry = PORTFOLIO_CATEGORIES[categoryId];
    return entry ? entry.label : "Portfolio";
  }

  window.LWPortfolioData = {
    categories: PORTFOLIO_CATEGORIES,
    items: PORTFOLIO_ITEMS,
    getImageSrc: getImageSrc,
    getCategoryLabel: getCategoryLabel
  };
})(window);
