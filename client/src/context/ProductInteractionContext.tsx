import { useContext, createContext, useState } from "react";
import {
  getLikedProducts,
  saveLikedProducts,
} from "../utils/localStorage/likedProducts";
import { type likedProducts } from "../types/ProductInteractions";
import { getCurrentUser } from "../utils/user/getCurrentUser";

interface ProductInteractionContextType {
  isLiked: (productId: string) => boolean;
  //   setLiked: React.Dispatch<React.SetStateAction<boolean>>;
  toggleLiked: (productId: string) => void;
  //   saved: boolean;
  //   setSaved: React.Dispatch<React.SetStateAction<boolean>>;
}

const ProductInteractionContext =
  createContext<ProductInteractionContextType | null>(null);

export const ProductInteractionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [likedProducts, setLikedProducts] = useState<likedProducts[]>(() =>
    getLikedProducts(),
  );
  const isLiked = (productId: string) => {
    const user = getCurrentUser();

    const liked = likedProducts.some(
      (product) =>
        product.userId === user!.id && product.productId === productId,
    );
    return liked;
  };

  const toggleLiked = (productId: string) => {
    const user = getCurrentUser();

    if (!user) return;

    setLikedProducts((current) => {
      const alreadyLiked = current.some(
        (product) =>
          product.productId === productId && product.userId === user.id,
      );

      if (alreadyLiked) {
        return current.filter(
          (product) =>
            !(product.productId === productId && product.userId === user.id),
        );
      }
      

      return [
        ...current,
        {
          userId: user.id,
          productId,
          createdAt: new Date().toISOString(),
        },
      ];
    });
  };
  

  saveLikedProducts(likedProducts);
  console.log(likedProducts)

  return (
    <ProductInteractionContext.Provider value={{ isLiked, toggleLiked }}>
      {children}
    </ProductInteractionContext.Provider>
  );
};

export const useProductInteraction = () => {
  const context = useContext(ProductInteractionContext);
  if (!context) {
    throw new Error(
      "useProductInteraction must be used within a ProductInteractionProvider",
    );
  }
  return context;
};
