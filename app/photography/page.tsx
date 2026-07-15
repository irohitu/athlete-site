import PhotoGrid, { Photo } from "@/components/PhotoGrid";

// Placeholder images — replace src with your own photos in /public/images
// or a CDN, and swap categories to match.
const photos: Photo[] = [
  {
    src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800",
    alt: "Cyclist on a mountain road",
    category: "Race",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
    alt: "Open water swim start",
    category: "Race",
  },
  {
    src: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800",
    alt: "Mountain landscape",
    category: "Landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
    alt: "Coastal cliffs",
    category: "Landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
    alt: "Runner mid-stride",
    category: "Race",
  },
  {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800",
    alt: "Portrait outdoors",
    category: "Portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
    alt: "European coastal town",
    category: "Travel",
  },
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    alt: "Road trip landscape",
    category: "Travel",
  },
];

export default function PhotographyPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <span className="bib-number">PHOTOGRAPHY</span>
      <h1 className="mt-4 font-display text-6xl tracking-wide text-bone md:text-7xl">
        Captured Along the Way
      </h1>
      <p className="mt-6 max-w-2xl text-stone">
        Race day, training grounds, and the landscapes in between. Filter by
        category below.
      </p>

      <div className="mt-16">
        <PhotoGrid photos={photos} />
      </div>
    </div>
  );
}
