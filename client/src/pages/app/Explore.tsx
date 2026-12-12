import { useState } from "react";
import { Search, Bookmark, ArrowRight, Sparkles } from "lucide-react";
import { getStorage } from "../../utils/localStorage/initializeStorage";
import type { ProductType } from "../../types/productTypes";


/* ─── Explore Page ─── */
const exploreLooks = [
  { id: "e1", title: "New proportions", creator: "Nadia El-Amin", category: "Trending", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&h=1000&fit=crop&auto=format", height: "aspect-[4/5]", saves: "2.8k" },
  { id: "e2", title: "The evening edit", creator: "Maya D.", category: "Occasion", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900&h=1100&fit=crop&auto=format", height: "aspect-[4/6]", saves: "1.4k" },
  { id: "e3", title: "Off-duty layers", creator: "Luna Chen", category: "Street style", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&h=1000&fit=crop&auto=format", height: "aspect-[4/4.5]", saves: "986" },
  { id: "e4", title: "Soft architecture", creator: "Aster Studio", category: "Minimal", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&h=1200&fit=crop&auto=format", height: "aspect-[4/5.5]", saves: "3.1k" },
  { id: "e5", title: "One good coat", creator: "Theo James", category: "Menswear", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=900&h=1050&fit=crop&auto=format", height: "aspect-[4/5]", saves: "742" },
  { id: "e6", title: "Color, quietly", creator: "Amara Okafor", category: "Trending", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=1150&fit=crop&auto=format", height: "aspect-[4/5.5]", saves: "1.9k" },
  { id: "e7", title: "Modern romance", creator: "Mina Park", category: "Occasion", image: "https://images.unsplash.com/photo-1502716119720-b23a1e3b8c5d?w=900&h=1000&fit=crop&auto=format", height: "aspect-[4/4.7]", saves: "864" },
  { id: "e8", title: "Denim study", creator: "Luna Chen", category: "Street style", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&h=1200&fit=crop&auto=format", height: "aspect-[4/5.6]", saves: "2.2k" },
  { id: "e9", title: "Tonal essentials", creator: "Studio No. 7", category: "Minimal", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&h=1050&fit=crop&auto=format", height: "aspect-[4/5]", saves: "1.1k" },
];

export default function ExplorePage() {
    const products = getStorage('products')
    const outfits = getStorage('outfits')
    const product_outfits = [...products, ...outfits]
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const categories = ["All", "Trending", "Street style", "Minimal", "Occasion", "Menswear"];
  const visible = exploreLooks.filter((look) =>
    (category === "All" || look.category === category) &&
    (`${look.title} ${look.creator} ${look.category}`.toLowerCase().includes(query.toLowerCase()))
  );

  function toggleSaved(id: string) {
    setSaved((current) => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="h-full overflow-y-auto" style={{ scrollbarWidth: "none" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Discover your next look</p>
            <h1 className="text-3xl sm:text-4xl text-gray-900" style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}>Explore</h1>
          </div>
          <div className="relative w-full md:w-80">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search looks, creators, aesthetics"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#e9e5df] text-xs text-gray-800 outline-none focus:border-gray-400 transition-colors" />
          </div>
        </div>

        <section className="relative rounded-[24px] bg-[#171717] text-white overflow-hidden min-h-[300px] sm:min-h-[350px] mb-8">
          <div className="grid sm:grid-cols-2 min-h-[inherit]">
            <div className="p-7 sm:p-10 flex flex-col justify-between relative z-10">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center"><Sparkles size={15} /></div>
              <div className="mt-16 sm:mt-8">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 mb-3">The edit · No. 34</p>
                <h2 className="text-3xl sm:text-4xl leading-[1.05]" style={{ fontFamily: "'Playfair Display', serif" }}>The art of<br />getting dressed.</h2>
                <p className="text-[11px] text-white/50 leading-relaxed max-w-xs mt-4">Unexpected proportions, thoughtful layers, and the people making personal style feel personal again.</p>
                <button className="mt-6 flex items-center gap-2 text-[10px] font-semibold">Explore the story <ArrowRight size={12} /></button>
              </div>
            </div>
            <div className="relative min-h-64 sm:min-h-full">
              <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&h=1000&fit=crop&auto=format" alt="Editorial tailoring" className="absolute inset-0 w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-transparent to-transparent hidden sm:block" />
              <span className="absolute right-4 bottom-4 px-3 py-1.5 rounded-full text-[9px] font-semibold bg-black/50 backdrop-blur-md">Styled by Nadia El-Amin</span>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6" style={{ scrollbarWidth: "none" }}>
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)}
              className="px-4 py-2.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all"
              style={{ background: category === item ? "#111" : "#fff", color: category === item ? "#fff" : "#777", border: category === item ? "1px solid #111" : "1px solid #e9e5df" }}>
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{category === "All" ? "Today’s inspiration" : category}</h2>
          <span className="text-[10px] text-gray-400">{visible.length} looks</span>
        </div>

        {visible.length > 0 ? (
          <div className="columns-2 lg:columns-3 gap-3 sm:gap-5">
            {visible.map((look) => (
              <article key={look.id} className="break-inside-avoid mb-5 group">
                <div className={`relative overflow-hidden rounded-2xl bg-stone-200 ${look.height}`}>
                  <img src={look.image} alt={look.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                  <button onClick={() => toggleSaved(look.id)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-900 shadow-sm" aria-label="Save look">
                    <Bookmark size={15} fill={saved.has(look.id) ? "currentColor" : "none"} />
                  </button>
                  <span className="absolute left-3 top-3 hidden sm:block px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm text-[8px] font-bold uppercase tracking-wider text-white">{look.category}</span>
                  <div className="absolute inset-x-3 bottom-3 text-white">
                    <p className="text-xs sm:text-sm font-semibold">{look.title}</p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <span className="text-[9px] text-white/65 truncate">by {look.creator}</span>
                      <span className="text-[9px] text-white/65 flex items-center gap-1"><Bookmark size={9} /> {look.saves}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <Search size={30} className="mx-auto text-gray-200 mb-4" />
            <p className="text-sm font-semibold text-gray-700">No looks found</p>
            <p className="text-xs text-gray-400 mt-1">Try a different search or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
