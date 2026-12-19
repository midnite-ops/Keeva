import { getLikedProducts } from "./likedProducts"
export const countProductLikes = (id:string) => {
   const products = getLikedProducts()
   let count = 0
   products.forEach((item) => {
    if(item.productId === id){
        count++
    }
   })
   return count
}