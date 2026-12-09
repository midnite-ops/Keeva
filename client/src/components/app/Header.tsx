import { useState } from "react";
import { Link } from "react-router"

const Header = () => {
  const feedFilter = ["For You", "Trending", "Following", "New", "Brands"];
  const [currentFeed, setCurrentFeed] = useState("For You");
  return (
    <section className="border-b border-subtitleText/25 absolute w-full  py-5 z-5 px-5  md:px-50 bg-background/80 flex items-center justify-between">
        <Link to={'/app/home'} className="text-xl md:text-2xl text-foreground font-medium font-serif tracking-[0.2em] hidden md:block">KEEVA</Link>

       <div className="flex gap-3 items-center">
          {feedFilter.map((item) => (
            <button
              key={item}
              onClick={() => setCurrentFeed(item)}
              className={`text-sm font-medium tracking-wide ${
                currentFeed === item
                  ? "text-foreground border-b "
                  : "text-subtitleText/50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
    </section>
  )
}

export default Header