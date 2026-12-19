import { useEffect, useState } from "react";
import { Plus, Search, TrendingUp } from "lucide-react";

import type { Outfits, Products } from "../../types/productTypes";
import type { Users } from "../../types/userTypes";

import { ProductCard } from "../../components/app/ProfileCards";
import { searchLogic } from "../../utils/searchLogic";
import SuggestedContent from "../../components/app/home/suggestedContent";

type SearchResult = Outfits | Products | Users;

const categories = ["Top", "Outfits", "People", "Products"];

export default function SearchPage() {
  const [activeCategory, setActiveCategory] = useState("Top");
  const [search, setSearch] = useState("");
  const [displaySearch, setDisplaySearch] = useState<SearchResult[]>([]);

  const [hasSearched, setHasSearched] = useState(false);
  const [showTrending, setShowTrending] = useState(true);

  const trending = [
    {
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=60",
      spike: 18,
      title: "Wedding Attire",
      looks: 12.4,
    },
    {
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=60",
      spike: 18,
      title: "Wedding Attire",
      looks: 12.4,
    },
    {
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=60",
      spike: 18,
      title: "Wedding Attire",
      looks: 12.4,
    },
    {
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=60",
      spike: 18,
      title: "Wedding Attire",
      looks: 12.4,
    },
  ];

  const query = search.trim().toLowerCase();

  //---------------------------------------------------
  // Search
  //---------------------------------------------------

  const performSearch = (value: string) => {
    if (!value.trim()) {
      setDisplaySearch([]);
      return;
    }

    const results = searchLogic("Top", value.trim().toLowerCase());

    setDisplaySearch(results);
    setHasSearched(true);
  };

  //---------------------------------------------------
  // Input
  //---------------------------------------------------

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    if (query) {
      setShowTrending(false);
      setHasSearched(true);
      performSearch(query);
    } else {
      setShowTrending(true);
      setHasSearched(false);
      setDisplaySearch([]);
    }
  }, [query]);

  //---------------------------------------------------
  // Result availability
  //---------------------------------------------------

  const hasPeople = displaySearch.some((item) => item.type === "user");

  const hasOutfits = displaySearch.some((item) => item.type === "outfits");

  const hasProducts = displaySearch.some((item) => item.type === "product");

  console.log(hasOutfits, activeCategory);
  //---------------------------------------------------
  // Filter results
  //---------------------------------------------------

  const peopleResults = displaySearch.filter(
    (item): item is Users => item.type === "user",
  );

  const outfitResults = displaySearch.filter(
    (item): item is Outfits => item.type === "outfits",
  );

  const productResults = displaySearch.filter(
    (item): item is Products => item.type === "product",
  );

  return (
    <section className="text-foreground px-4 md:px-5 lg:px-0 lg:pr-50 pt-10 overflow-y-scroll pb-70 md:pb-40 h-screen">
      <p className="text-[10px] uppercase tracking-widest mb-2 font-bold grayColor">
        Find Your Point Of View
      </p>

      <h2>Search</h2>

      <div className="mt-5">
        {/* Search input */}

        <div className="relative">
          <div className="absolute left-5 top-6">
            <Search size={20} className="text-subtitleText/50" />
          </div>

          <input
            value={search}
            onChange={handleChange}
            onKeyDown={(e) => {
              if (e.key === "Enter") performSearch(search);
            }}
            placeholder="Search outfits, creators, brands"
            className="w-full py-5 pl-15 bg-white rounded-3xl border border-bgBlack/10 outline-none focus:border-gray-400"
          />
        </div>

        {/* Trending */}

        {showTrending && (
          <section className="mt-5 flex gap-6">
            <div className="flex-2">
              <header>
                <p className="uppercase text-[10px] text-actionsColor font-medium tracking-widest">
                  what's moving
                </p>

                <h3 className="font-serif font-medium text-2xl mt-2">
                  Trending now
                </h3>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
                {trending.map((trend, index) => (
                  <div
                    key={index}
                    onClick={() => setSearch(trend.title)}
                    className="relative rounded-3xl flex h-30 pb-5 px-5 bg-cover bg-center text-white cursor-pointer"
                    style={{
                      backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${trend.img})`,
                    }}
                  >
                    <header className="flex text-white z-10 items-center font-semibold absolute right-5 top-2">
                      <TrendingUp size={10} />
                      <p className="text-xs">{"+" + trend.spike + "%"}</p>
                    </header>

                    <div className="z-10 self-end">
                      <h3 className="font-bold text-sm">{trend.title}</h3>
                      <p className="text-[10px] text-grayColor">
                        {trend.looks}k new looks
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:flex-1 block">
              <SuggestedContent />
            </div>
          </section>
        )}

        {/* Search results */}

        {hasSearched && (
          <section>
            {/* Categories */}

            <div className="w-full border-gray-300 border-b flex gap-6 items-center font-sans mt-5 text-sm">
              {categories.map((cat) => (
                <div
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`${
                    activeCategory === cat
                      ? "border-b border-black font-semibold text-black"
                      : ""
                  } py-3 grayColor cursor-pointer`}
                >
                  {cat}
                </div>
              ))}
            </div>

            <div className="mt-10">
              {/* PEOPLE */}

              {(activeCategory === "Top" || activeCategory === "People") &&
                hasPeople && (
                  <div>
                    <header className="flex justify-between items-center">
                      <h3 className="font-serif text-xl font-medium">People</h3>

                      <p
                        className="text-[10px] font-medium grayColor cursor-pointer"
                        onClick={() => setActiveCategory("People")}
                      >
                        View all
                      </p>
                    </header>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
                      {peopleResults.map((result) => (
                        <div
                          key={result.id}
                          className="bg-white rounded-2xl py-5 px-5 border border-gray-200 flex justify-between items-center"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={result.profilePic}
                              alt=""
                              className="rounded-full size-10 object-cover"
                            />

                            <div>
                              <p className="font-semibold text-xs">
                                {result.name}
                              </p>

                              <p className="text-[10px] font-medium grayColor">
                                {result.username}
                              </p>
                            </div>
                          </div>

                          <div className="size-10 flex items-center justify-center rounded-full bg-bgBlack cursor-pointer">
                            <Plus color="white" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* OUTFITS */}

              {(activeCategory === "Top" || activeCategory === "Outfits") &&
                hasOutfits && (
                  <div className="mt-10">
                    <header className="flex justify-between items-center">
                      <h3 className="font-serif text-xl font-medium">
                        Outfits
                      </h3>

                      <p
                        className="text-[10px] font-medium grayColor cursor-pointer"
                        onClick={() => setActiveCategory("Outfits")}
                      >
                        View all
                      </p>
                    </header>

                    <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-5">
                      {outfitResults.map((result) => (
                        <div key={result.id}>
                          <ProductCard product={result} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* PRODUCTS */}

              {(activeCategory === "Top" || activeCategory === "Products") &&
                hasProducts && (
                  <div className="mt-10">
                    <header className="flex justify-between items-center">
                      <h3 className="font-serif text-xl font-medium">
                        Products
                      </h3>

                      <p
                        className="text-[10px] font-medium grayColor cursor-pointer"
                        onClick={() => setActiveCategory("Products")}
                      >
                        View all
                      </p>
                    </header>

                    <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-5">
                      {productResults.map((result) => (
                        <ProductCard product={result} />
                      ))}
                    </div>
                  </div>
                )}

              {/* NO RESULTS */}

              {((activeCategory === "People" && !hasPeople) ||
                (activeCategory === "Outfits" && !hasOutfits) ||
                (activeCategory === "Products" && !hasProducts) ||
                (activeCategory === "Top" && displaySearch.length === 0)) && (
                <div className="text-center py-16">
                  <p className="font-medium">No results found</p>
                  <p className="text-sm grayColor mt-2">
                    Try searching for something else.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
