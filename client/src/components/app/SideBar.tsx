import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ShoppingBag,
  Home,
  Search,
  Bell,
  PlusSquare,
  Bookmark,
  Settings,
  Compass
} from "lucide-react";
import { getStorage } from "../../utils/localStorage/initializeStorage";
import type { Users } from "../../types/userTypes";

const SideBar = () => {
  const [activeLink, setActiveLink] = useState(window.location.pathname);
  const navigate = useNavigate()
  const users = getStorage<Users>("users");
  const currentUserId = localStorage.getItem("currentUserId");
  const currentUser = users.find((user) => user.id === currentUserId!);
  const sidebarLinks = [
    {
      link: "/app/home",
      icon: Home,
    },
    {
      link: "/app/search",
      icon: Search,
    },
    {
      link: "/app/explore",
      icon: Compass,
    },

    {
      link: "/app/notifications",
      icon: Bell,
    },
    {
      link: "/app/create-post",
      icon: PlusSquare,
    },
    {
      link: "/app/saved",
      icon: Bookmark,
    },
    {
      link: "/app/cart",
      icon: ShoppingBag,
    },
  ];
  return (
    <section className="hidden  md:flex flex-col border-r border-subtitleText/25 w-fit pb-10 px-3 pt-10 bg-white">
      <ul className="flex flex-col gap-3 font-semibold">
        {sidebarLinks.map((item) =>
          currentUser!.role === "customer" &&
          item.link === "/app/create-post" ? null : (
            <Link
              key={item.link}
              to={item.link}
              className={`${
                activeLink === item.link
                  ? "bg-bgBlack text-background"
                  : "text-subtitleText"
              } cursor-pointer rounded-lg p-2 w-fit`}
              onClick={() => setActiveLink(item.link)}
            >
              <item.icon size={20} />
            </Link>
          ),
        )}
      </ul>

      <div className="flex-1 items-center flex flex-col justify-end">
          <Link to={'/app/settings'}>
          <Settings color="#6E6A60" size={20}/>
        </Link>
        <div className="w-full pt-5 cursor-pointer" onClick={() => navigate('/app/account')}>
          <div className="size-8 ">
            <img
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=80&h=80&fit=crop&auto=format"
              alt=""
              className="rounded-full"
            />
          </div>
        </div>
      
      </div>
    </section>
  );
};

export default SideBar;
