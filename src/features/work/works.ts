/**
 * Melissa's real work, shown in the works section and its case studies.
 * The case study text is written from what each photo shows, with no invented numbers
 * or quotes. Swap in Melissa's own story for each piece when she sends it.
 */
export type Work = {
  slug: string;
  title: string;
  chip: string;
  src: string;
  video?: string;
  /** CSS object-position for the photo. */
  pos: string;
  alt: string;
  body: string;
  client: string;
  line: string;
  brief: string;
  made: string;
  outcome: string;
  delivered: string[];
};

export const works: Work[] = [
  {
    slug: "berudah-travels",
    title: "Berudah Travels",
    chip: "Design · print · install",
    src: "/work/berudah-process-poster.jpg",
    video: "/work/berudah-process.mp4",
    pos: "50% 40%",
    alt: "Travel agency posters going from screen design, to printing, to installation on office glass",
    body: "From the idea on screen, to print, to the posters going up on the office glass. One studio for the whole job.",
    client: "Berudah Travels · travel agency",
    line: "The office window, told as one story.",
    brief:
      "The agency wanted its office front to tell people walking past what it does, from visas to holiday packages, without a cluttered window.",
    made: "A poster series designed on screen, printed by the studio and fitted onto the office glass by the same team.",
    outcome:
      "The front of the office now reads as one clear message, and Berudah had a single studio handling design, print and fitting from start to finish.",
    delivered: ["Poster design", "Large format print", "Glass installation"],
  },
  {
    slug: "hand-fans",
    title: "Branded hand fans",
    chip: "Print",
    src: "/work/hand-fans.jpg",
    pos: "50% 40%",
    alt: "Pink branded hand fans for a hair business, with QR codes",
    body: "Pink branded hand fans for a hair business, with QR codes that take customers straight to the shop.",
    client: "A hair business",
    line: "A giveaway people actually keep.",
    brief:
      "Something useful to hand out at events that keeps the brand in people's hands long after the day ends.",
    made: "Pink hand fans in the brand's colours, each with a QR code that opens the shop.",
    outcome: "Every fan doubles as a way back to the shop, long after the event is over.",
    delivered: ["Fan design", "QR code", "Print"],
  },
  {
    slug: "gift-boxes",
    title: "Gift boxes and bags",
    chip: "Packaging",
    src: "/work/gift-boxes.jpg",
    pos: "50% 35%",
    alt: "Branded gift boxes, bags and a cap for a luxury hair business",
    body: "Branded gift boxes, bags and a cap for a luxury hair business.",
    client: "A luxury hair business",
    line: "Packaging that feels like the product.",
    brief: "Packaging that feels as premium as the hair inside it, for orders and for gifting.",
    made: "Branded gift boxes, carrier bags and a matching cap, all in one consistent look.",
    outcome:
      "Every order now arrives looking like a gift, and the brand looks the same on every piece a customer touches.",
    delivered: ["Box design", "Carrier bags", "Cap", "Print"],
  },
  {
    slug: "birthday-towels",
    title: "Birthday towels",
    chip: "Print",
    src: "/work/birthday-towels.jpg",
    pos: "45% 50%",
    alt: "White towels printed with a 70th birthday design",
    body: "White towels printed with a 70th birthday design, made as keepsakes for the guests.",
    client: "A family celebration",
    line: "A 70th birthday guests take home.",
    brief:
      "A keepsake for the guests at a 70th birthday, something more lasting than the usual souvenir.",
    made: "Soft white towels printed with a custom 70th birthday design, one for every guest.",
    outcome: "Guests went home with something they will use for years, and remember the day by.",
    delivered: ["Celebration design", "Textile print"],
  },
  {
    slug: "event-backdrop",
    title: "Event backdrop",
    chip: "Large format",
    src: "/work/event-banner.jpg",
    pos: "50% 30%",
    alt: "Large printed backdrop banner for a community health event",
    body: "A large printed backdrop banner for a community health event.",
    client: "A community health event",
    line: "A name in every photo.",
    brief:
      "A backdrop that shows the event's name clearly on stage and in every photo taken on the day.",
    made: "A large printed backdrop banner with the event name and partners, sized to the venue.",
    outcome:
      "Every photo from the day carries the event's name, long after the chairs are packed away.",
    delivered: ["Banner layout", "Large format print"],
  },
  {
    slug: "large-framed-print",
    title: "Large framed print",
    chip: "Wall art",
    src: "/work/framed-art.jpg",
    pos: "50% 50%",
    alt: "A large framed abstract print held up on a balcony",
    body: "A large framed abstract print, printed and framed by the studio.",
    client: "A private client",
    line: "One big piece for one big wall.",
    brief: "A statement piece to fill a large, empty wall at home.",
    made: "A large abstract print, printed and framed by the studio.",
    outcome: "Collected ready to hang, with no trip to a separate framer.",
    delivered: ["Print", "Framing"],
  },
  {
    slug: "framed-wall-prints",
    title: "Framed wall prints",
    chip: "Wall art",
    src: "/work/framed-prints.jpg",
    pos: "40% 50%",
    alt: "Two framed wall prints on a shelf",
    body: "Two framed wall prints, ready to hang in a home or office.",
    client: "A home owner",
    line: "A pair made to sit together.",
    brief: "A matching pair of prints to finish a shelf.",
    made: "Two framed prints, chosen and sized to sit side by side.",
    outcome: "A finished corner, delivered ready to display.",
    delivered: ["Print", "Framing"],
  },
  {
    slug: "hoodie",
    title: "Hoodie design",
    chip: "Apparel",
    src: "/work/hoodie-mockup.jpg",
    pos: "50% 40%",
    alt: "Black hoodie with a white crown and lettering design on the back",
    body: "A black hoodie with a white crown and lettering design on the back.",
    client: "A clothing brand",
    line: "A back print worn like a badge.",
    brief: "A back print bold enough to become the brand's signature piece.",
    made: "A white crown and lettering design, printed on black hoodies.",
    outcome: "A piece customers wear as a badge of the brand.",
    delivered: ["Apparel graphic", "Garment print"],
  },
];

/** The process strip at the bottom of every case study. */
export const studioSteps = [
  { n: "01", title: "Listen", text: "Your business, your customers and your budget come first." },
  { n: "02", title: "Design", text: "Drafts shared with you until it feels like you." },
  {
    n: "03",
    title: "Print and deliver",
    text: "Produced by the studio and handed over ready to use.",
  },
];
