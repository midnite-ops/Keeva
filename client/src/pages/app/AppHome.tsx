import { useState } from "react";
import PostCard from "../../components/app/PostCard";
import { getStorage } from "../../utils/localStorage/initializeStorage";
import type { Outfits, Products, ProductType } from "../../types/productTypes";
import { getCurrentUser } from "../../utils/user/getCurrentUser";
import { useCart } from "../../context/CartContext";
import SuggestedContent from "../../components/app/home/suggestedContent";

const AppHome = () => {
  const outfits = getStorage<Outfits>("outfits");
  const products = getStorage<Products>("products");
  const { cart, addToCart, removeFromCart } = useCart();

  const posts: ProductType[] = [...outfits, ...products];

  const feedFilter = ["For You", "Trending", "Following", "New", "Brands"];
  const [currentFeed, setCurrentFeed] = useState("For You");
  return (
    <main className=" text-white h-full ">
      <section className="h-screen flex w-full gap-2 pr-50 overflow-scroll">
        <div className="relative overflow-hidden h-full flex-1 flex md:block justify-center">
          <div className="absolute pb-5 w-full top-0 pt-4 ">
            <ul className="flex gap-4 justify-center xl:justify-start items-center w-full  overflow-x-auto no-scrollbar text-foreground">
              {feedFilter.map((item) => (
                <li
                  className={`${item === currentFeed ? "border-b border-foreground" : ""} text-sm font-bold tracking-wide pb-1 cursor-pointer`}
                  onClick={() => setCurrentFeed(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-y-scroll h-full w-full flex gap-10 md:gap-10 flex-col no-scrollbar pb-60 md:pb-40 mt-15 md:mt-10">
            {posts.map((item) => (
              <PostCard
                key={item.id}
                data={item}
                currentUser={getCurrentUser()!}
                inCart={cart.some((cartItem) => cartItem.id === item.id)}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>
        </div>
        <SuggestedContent />
      </section>
    </main>
  );
};

export default AppHome;
