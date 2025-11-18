export const metadata = {
  title: "Gallery",
};

const photos = [
  "https://images.unsplash.com/photo-1517260911058-0f5fef201dcc?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504194104404-433180773017?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520975922201-6c8a5b7fd1b6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517467139951-f5a925c5f1ce?q=80&w=1200&auto=format&fit=crop",
];

import DomeGallery from "./DomeGallery";

export default function GalleryPage() {
  const pinImages = [
    {
      src: "https://i.pinimg.com/1200x/c5/d8/5d/c5d85d8e381e47992be607bcdb22a4ba.jpg",
      alt: "Photo 1"
    },
    {
      src: "https://i.pinimg.com/1200x/90/74/a6/9074a68f86e0f006a9ec7183530e66c0.jpg",
      alt: "Photo 2"
    },
    {
      src: "https://i.pinimg.com/736x/70/c8/55/70c8554e1d0bf6cfd99c2132942b1e7a.jpg",
      alt: "Photo 3"
    },
    {
      src: "https://i.pinimg.com/736x/e3/13/4f/e3134fa2a6389eb2affd2dc4ef80637f.jpg",
      alt: "Photo 4"
    },
    {
      src: "https://i.pinimg.com/474x/28/56/da/2856dae8865147356f44e0fe395fcc36.jpg",
      alt: "Photo 5"
    },
    {
      src: "https://i.pinimg.com/474x/30/1a/94/301a94c430a3e3635ad878bc5c930903.jpg",
      alt: "Photo 6"
    }
  ];

  return (
    <div className="fixed inset-0 z-0 m-0 p-0 grid place-items-center love-bg-full">
      <DomeGallery images={pinImages} />
    </div>
  );
}