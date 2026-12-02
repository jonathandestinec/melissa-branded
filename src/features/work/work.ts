/** Photos and video of Melissa's real work. Files live in public/work/. */
export type WorkItem = {
  src: string;
  alt: string;
  caption: string;
  /** Videos play muted and loop; `poster` shows while they load. */
  video?: { poster: string };
};

export const work: WorkItem[] = [
  {
    src: "/work/berudah-process.mp4",
    video: { poster: "/work/berudah-process-poster.jpg" },
    alt: "Travel agency posters going from screen design, to printing, to installation on office glass",
    caption: "Berudah Travels: design, print, install",
  },
  {
    src: "/work/hand-fans.jpg",
    alt: "Pink branded hand fans for a hair business, with QR codes",
    caption: "Branded hand fans",
  },
  {
    src: "/work/gift-boxes.jpg",
    alt: "Branded gift boxes, bags and a cap for a luxury hair business",
    caption: "Gift boxes and bags",
  },
  {
    src: "/work/birthday-towels.jpg",
    alt: "White towels printed with a 70th birthday design",
    caption: "Birthday towels",
  },
  {
    src: "/work/event-banner.jpg",
    alt: "Large printed backdrop banner for a community health event",
    caption: "Event backdrop",
  },
  {
    src: "/work/framed-art.jpg",
    alt: "A large framed abstract print held up on a balcony",
    caption: "Large framed print",
  },
  {
    src: "/work/framed-prints.jpg",
    alt: "Two framed wall prints on a shelf",
    caption: "Framed wall prints",
  },
  {
    src: "/work/hoodie-mockup.jpg",
    alt: "Black hoodie with a white crown and lettering design on the back",
    caption: "Hoodie design",
  },
];
