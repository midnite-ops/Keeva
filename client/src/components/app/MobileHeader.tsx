import { Check, ChevronDown, Plus, Search, Settings } from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import { useState } from "react";

export function MobileHeader() {
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState("For You");
  const filter = ["For You", "Trending", "Following", "New", "Brands"];
  const location = useLocation().pathname;
  console.log(location);
  return (
    <header className="flex items-center justify-between text-black px-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] py-3">
      <div>
        <Link to={"/app/create-post"}>
          <Plus size={20} />
        </Link>
      </div>
      <div className="flex items-center relative">
        <h3 className="font-serif uppercase tracking-[0.3em] text-sm">Keeva</h3>
        {location === "/app/home" && (
          <button onClick={() => setShowFilter((prev) => !prev)}>
            <ChevronDown size={15} />
          </button>
        )}
        {showFilter && (
          <div className="absolute z-30 -bottom-35 -right-20 bg-white px-3 py-2 w-25 flex flex-col gap-3 rounded-lg">
            {filter.map((link) => (
              <div
                onClick={() => {
                  setActiveFilter(link);
                  setShowFilter(false);
                }}
                className={`${link === activeFilter ? "flex items-center gap-2" : ""} text-xs font-semibold font-sans`}
              >
                <p>{link}</p>
                {activeFilter === link && <Check size={10} />}
              </div>
            ))}
          </div>
        )}
      </div>
      {location === "/app/account" ? (
        <Link to={'/app/settings'}>
        <Settings size={20}/></Link>
        
      ) : (
        <div>
          <Link to={"/app/search"}>
            <Search size={20} />
          </Link>
        </div>
      )}
    </header>
  );
}
