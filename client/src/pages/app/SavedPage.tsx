import { useState } from "react";
import { Bookmark, ShoppingBag, SlidersHorizontal, MoreHorizontal, FolderHeart, Check } from "lucide-react";
import { savedLooks } from "../../data/savedLooks";

export interface ProductItem {
  kind: "product";
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  selectedSize: string;
  sizes: { label: string; available: number }[];
  color: string;
  quantity: number;
  sku: string;
}
export default function SavedPage() {
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState(savedLooks);
  const [added, setAdded] = useState<Set<string>>(new Set());
  const visible = filter === "All" ? saved : saved.filter((item) => item.type === filter);
  setAdded

  // function addItem(item: typeof savedLooks[number]) {
  //   onAddToCart({
  //     kind: "product",
  //     id: item.id,
  //     name: item.title,
  //     brand: item.author,
  //     image: item.image,
  //     price: item.price,
  //     selectedSize: "M",
  //     sizes: [{ label: "S", available: 4 }, { label: "M", available: 6 }, { label: "L", available: 2 }],
  //     color: "As shown",
  //     quantity: 1,
  //     sku: `DRP-${item.id.toUpperCase()}`,
  //   });
  //   setAdded((current) => new Set(current).add(item.id));
  // }

  return (
    <div className="h-full overflow-y-auto" style={{ scrollbarWidth: "none" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Your edit</p>
            <h1 className="text-3xl sm:text-4xl text-gray-900" style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}>
              Saved pieces
            </h1>
            <p className="text-sm text-gray-400 mt-2">{saved.length} looks and pieces, all in one place.</p>
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white text-gray-700 border border-[#e9e5df]">
            <FolderHeart size={15} /> Create collection
          </button>
        </div>

        <div className="flex items-center gap-2 mb-7 overflow-x-auto pb-1">
          {["All", "Outfit", "Product"].map((item) => (
            <button key={item} onClick={() => setFilter(item)}
              className="px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap"
              style={{ background: filter === item ? "#111" : "#fff", color: filter === item ? "#fff" : "#777", border: filter === item ? "1px solid #111" : "1px solid #e9e5df" }}>
              {item === "All" ? "All saved" : `${item}s`}
            </button>
          ))}
          <div className="h-5 w-px bg-gray-200 mx-1" />
          <button className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 whitespace-nowrap">
            <SlidersHorizontal size={13} /> Recently saved
          </button>
        </div>

        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <Bookmark size={34} className="mx-auto text-gray-200 mb-4" />
            <p className="text-sm text-gray-400">No saved pieces in this collection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
            {visible.map((item, index) => (
              <article key={item.id} className="group">
                <div className="relative rounded-2xl overflow-hidden bg-stone-200" style={{ aspectRatio: index % 3 === 1 ? "4 / 4.6" : "4 / 5" }}>
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/90 text-gray-800 backdrop-blur-sm">
                    {item.type}
                  </span>
                  <button onClick={() => setSaved((current) => current.filter((savedItem) => savedItem.id !== item.id))}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center bg-white text-gray-900 shadow-sm"
                    aria-label={`Remove ${item.title} from saved`}>
                    <Bookmark size={16} fill="currentColor" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="text-white min-w-0">
                      <p className="text-base font-semibold truncate">{item.title}</p>
                      <p className="text-[11px] text-white/70 mt-0.5">{item.type === "Outfit" ? `${item.pieces} pieces · by ${item.author}` : item.author}</p>
                    </div>
                    <span className="text-sm font-semibold text-white">${item.price}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <button disabled={added.has(item.id)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                    style={{ background: added.has(item.id) ? "#edf7ed" : "#111", color: added.has(item.id) ? "#2e7d32" : "#fff" }}>
                    {added.has(item.id) ? <><Check size={13} /> Added to cart</> : <><ShoppingBag size={13} /> Add to cart</>}
                  </button>
                  <button className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-[#e9e5df] text-gray-500" aria-label="More options">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Settings & Dashboard ─── */
