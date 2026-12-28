import type { Users } from "../../types/userTypes";
import {
  saveStorage,
  getStorage,
  initializeStorage,
} from "../localStorage/initializeStorage";

type CreateUserProps = {
  email: string;
  name: string;
  password: string;
  role: "customer" | "creator" | "brand";
};

const createUserId = () => {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));

  return [
    hex.slice(0, 4).join(""),
    hex.slice(4, 6).join(""),
    hex.slice(6, 8).join(""),
    hex.slice(8, 10).join(""),
    hex.slice(10, 16).join(""),
  ].join("-");
};

export const createUser = ({
  email,
  name,
  password,
  role,
}: CreateUserProps) => {
  let newUser: Users;

  switch (role) {
    case "customer":
      newUser = {
        id: createUserId(),
        email,
        password,
        name,
        username: "",
        profilePic: "",
        coverPhoto: [],
        dateOfBirth: "",
        location: "",
        type: "user",
        role: "customer",
        following: 0,
        bio: ''
      };
      break;

    case "creator":
      newUser = {
        id: createUserId(),
        email,
        password,
        name,
        username: "",
        profilePic: "",
        coverPhoto: [],
        dateOfBirth: "",
        location: "",
        type: "user",
        role: "creator",
        followers: 0,
        likes: 0,
        outfits: [],
        bio:''
      };
      break;

    case "brand":
      newUser = {
        id: createUserId(),
        email,
        password,
        name,
        username: "",
        profilePic: "",
        coverPhoto: [],
        dateOfBirth: "",
        location: "",
        type: "user",
        role: "brand",
        followers: 0,
        likes: 0,
        products: [],
        bio:''
      };
      break;

    default:
      throw new Error("Invalid user role");
  }

  initializeStorage();

  const users = getStorage<Users>("users");

  users.push(newUser);

  saveStorage("users", users);

  localStorage.setItem("currentUserId", newUser.id);

  return newUser;
};

/**
 * 
 * // Initialization
initializeUsers()

// CRUD
createUser()
updateUser()
deleteUser()
getUsers()
getUserById()

// Authentication
loginUser()
logoutUser()
getCurrentUser()
setCurrentUser()

// Current user
getCurrentUserId()
setCurrentUserId()

// Social
followUser()
unfollowUser()
 */
