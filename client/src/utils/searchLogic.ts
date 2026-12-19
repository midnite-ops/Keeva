import { getStorage } from "./localStorage/initializeStorage";
import type { Outfits, Products, ProductType } from "../types/productTypes";
import type { Users } from "../types/userTypes";

type Data = ProductType | Users;

const outfitData = getStorage<Outfits>("outfits");
const productsData = getStorage<Products>("products");
const usersData = getStorage<Users>("users");

const data: Data[] = [...outfitData, ...productsData, ...usersData];

export const searchLogic = (filters: string, query: string) => {
  const searchQuery = query.toLowerCase().trim();

  return data.filter((item) => {
    // PEOPLE
    if (filters === "People") {
      return (
        item.type === "user" &&
        (
          item.name.toLowerCase().includes(searchQuery) ||
          item.username.toLowerCase().includes(searchQuery)
        )
      );
    }

    // OUTFITS
    if (filters === "Outfits") {
      return (
        item.type === "outfits" &&
        item.name.toLowerCase().includes(searchQuery)
      );
    }

    // PRODUCTS
    if (filters === "Products") {
      return (
        item.type === "product" &&
        item.name.toLowerCase().includes(searchQuery)
      );
    }

    // TOP: SEARCH EVERYTHING
    if (filters === "Top") {
      return item.name.toLowerCase().includes(searchQuery) ||
        (item.type === "user" &&
          item.username.toLowerCase().includes(searchQuery));
    }

    return false;
  });
};

export const productSearchLogic = (name: string) => {
  const query = name.toLowerCase().trim();

  return productsData.filter((item) =>
    item.name.toLowerCase().includes(query)
  );
};