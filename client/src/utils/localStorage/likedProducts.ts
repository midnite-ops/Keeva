import {type likedProducts} from "../../types/ProductInteractions";
const LIKES = 'likedProducts';

export const getLikedProducts = (): likedProducts[] => {
  const storedProducts = localStorage.getItem("likedProducts");

  // Nothing has been saved yet.
  if (!storedProducts) {
    return [];
  }

  try {
    return JSON.parse(storedProducts);
  } catch (error) {
    console.error("Failed to parse liked products:", error);
    return [];
  }
};

export const getLikedIds = (
 ) => {
  const likedProducts = getLikedProducts();
  return ( likedProducts.map((id) => id.productId)
  );
};

export const saveLikedProducts = (likedProducts: likedProducts[]) => {
    localStorage.setItem(LIKES, JSON.stringify(likedProducts))
}

// export const addLikedProduct = (likedProduct: likedProducts): void => {
//   const likedProducts = getLikedProducts();
//   likedProducts.push(likedProduct);
//   localStorage.setItem(LIKES, JSON.stringify(likedProducts));
// };

// export const removeLikedProduct = (productId: string): void => {
//   const likedProducts = getLikedProducts();
//   const updatedLikedProducts = likedProducts.filter(
//     (product) => product.productId !== productId
//   );
//   localStorage.setItem(LIKES, JSON.stringify(updatedLikedProducts));
// };