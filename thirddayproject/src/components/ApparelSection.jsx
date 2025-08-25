import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "ALPINE HEAVY JACKET",
    price: 144.99,
    rating: 4,
    reviews: 88,
    img: "https://content.backcountry.com/images/items/1200/MHW/MHWZ9WT/BLA_D3.jpg",
    swatches: ["bg-gray-300", "bg-sky-700", "bg-lime-700", "bg-orange-600"],
  },
  {
    id: 2,
    name: "WATERPROOF JACKET",
    price: 194.99,
    rating: 4,
    reviews: 42,
    img: "https://wallpapers.com/images/hd/waterproof-coat-png-5-cj37v72as8hqx8k1.png",
    swatches: ["bg-gray-300", "bg-emerald-800", "bg-stone-700", "bg-orange-600"],
  },
  {
    id: 3,
    name: "CREW BASELAYER",
    price: 175.99,
    rating: 4,
    reviews: 56,
    img: "https://www.outdooraction.co.uk/images/sprayway-dornie-crew-baselayer-top-p11832-279015_image.jpg",
    swatches: ["bg-gray-300", "bg-sky-900", "bg-emerald-900", "bg-gray-700"],
  },
  {
    id: 4,
    name: "RANGER BUSHSHIRT",
    price: 135.99,
    rating: 4,
    reviews: 45,
    img: "https://files.ekmcdn.com/bduimportsltd/images/swanndri-ranger-wool-bushshirt-olive-61929-1-p.png?w=600&h=9999&v=7A667D0D-A875-4321-BC35-2DB0B85BECDD",
    swatches: ["bg-emerald-900", "bg-gray-400", "bg-stone-700", "bg-emerald-700"],
  },
];

function Rating({ value }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < value;
        return (
          <Star
            key={i}
            className="h-4 w-4"
            color={filled ? "#f59e0b" : "#9ca3af"}
            fill={filled ? "#f59e0b" : "none"}
          />
        );
      })}
    </div>
  );
}

function Swatches({ colors }) {
  return (
    <div className="flex items-center gap-2">
      {colors.slice(0, 4).map((c, idx) => (
        <span
          key={idx}
          className={`h-3.5 w-3.5 rounded-full ring-2 ring-white/80 shadow ${c}`}
          title="Color option"
        />
      ))}
      <span className="text-xs text-gray-600">+ More options</span>
    </div>
  );
}

function ProductCard({ p }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="rounded-3xl border border-gray-200 bg-white p-3 shadow-sm">
      {/* top row: swatches + heart */}
      <div className="flex items-center justify-between px-2 pt-2">
        <Swatches colors={p.swatches} />
        <button
          onClick={() => setLiked((v) => !v)}
          className={`h-8 w-8 grid place-items-center rounded-full border ${
            liked ? "border-rose-200 bg-rose-50" : "border-gray-200 bg-white"
          }`}
          aria-label="Wishlist"
          title="Wishlist"
        >
          <Heart
            className="h-4 w-4"
            color={liked ? "#e11d48" : "#111827"}
            fill={liked ? "#fecdd3" : "none"}
          />
        </button>
      </div>

      {/* image */}
      <div className="mt-2 grid place-items-center rounded-2xl bg-white">
        <img
          alt={p.name}
          src={p.img}
          className="h-80 w-auto object-contain"
          loading="lazy"
        />
      </div>

      {/* name + price + rating */}
      <div className="px-2 pb-2 pt-4">
        <h3 className="text-lg font-extrabold tracking-tight text-gray-900">
          {p.name}
        </h3>

        <div className="mt-1 flex items-center gap-2 text-gray-700">
          <span className="font-semibold">(${p.price.toFixed(2)})</span>
          <div className="flex items-center gap-1">
            <Rating value={p.rating} />
            <span className="text-sm text-gray-500">({p.reviews} reviews)</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ApparelSection() {
  return (
    <section className="w-full py-12 bg-gradient-to-b from-gray-50 to-amber-50/20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2
              className="text-3xl sm:text-4xl  lg:text-6xl  text-yellow-900"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              BEST APPAREL <br className="hidden sm:block" /> FOR YOU{" "}
              <span
                className="align-baseline text-orange-500"
                style={{ fontFamily: "'Pacifico', cursive" }}
              >
                Trending
              </span>
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <p className="max-w-md text-gray-700">
              <span className="font-bold text-xl">Adventure-ready apparel</span> to
              fuel your hiking and camping journey!
            </p>

            {/* arrows (non-functional placeholders for now) */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                className="h-10 w-10 grid place-items-center rounded-full border border-gray-300 bg-white hover:bg-gray-50"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5 text-gray-900" />
              </button>
              <button
                className="h-10 w-10 grid place-items-center rounded-full border border-gray-300 bg-white hover:bg-gray-50"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5 text-gray-900" />
              </button>
            </div>
          </div>
        </div>

        {/* Product grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
