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

  return (
    <main className="text-white h-full min-h-0">
      <section className="h-full min-h-0 flex w-full gap-6  md:pt-10 md:pr-50">
        {/* Main feed */}
        <div className="min-w-0 min-h-0 flex-1">
           
          <div className="h-full min-h-0 w-full flex flex-col gap-10 overflow-y-auto no-scrollbar pb-20 ">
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

        {/* Right sidebar */}
        <SuggestedContent />
      </section>
    </main>
  );
};

export default AppHome;
