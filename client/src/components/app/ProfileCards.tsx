import { Tag, Heart } from "lucide-react";
import { Bookmark } from "lucide-react";
import { useState } from "react";
import { formatCount } from "../../utils/formatCount";
import type { Outfits, Products } from "../../types/productTypes";
import { findUser } from "../../utils/user/findUser";

interface ProfileCardProps {
  id: string;
  profilePic: string;
  username: string;
  name: string;
  likes: number;
  followers: number;
  role: "creator" | "brand";
  coverPhoto: string[];
  outfits?: Outfits[];
  products?: Products[];
}

interface ProductCardProps {
  product: {
    id: string;
    images: string[];
    creatorId?: string;
    brandId?: string;
    type: "outfits" | "product";
    likes: number;
    username?: string;
    items?: object[];
    price?: number;
  };
}

export const ProductCard = ({ product }: ProductCardProps) => {
  // const creatorIdNum = creatorId
  return (
    <article className="group">
  <div className="relative aspect-[4/5] rounded-2xl bg-stone-200 overflow-hidden">
    <img
      src={product.images[0]}
      alt={'image'}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"></div>

    <button className="absolute right-3 top-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
      <Bookmark size={16} strokeWidth={1.5} className="text-black" />
    </button>

    {product.type === "outfits" && (
      <div className="absolute inset-x-3 bottom-3 text-white">
        <p className="text-xs font-semibold">New proportions</p>
        <p className="text-[9px] text-white/60 mt-1">by {findUser(product.creatorId!)?.name}</p>
      </div>
    )}
  </div>

  {product.type === "product" && (
    <div className="mt-3 text-black flex justify-between items-end">
      <div>
        <p className="text-[9px] text-stone-500">{findUser(product.brandId!)?.name}</p>
      <p className="text-xs  font-semibold mt-1">Leather</p>
      </div>
      <p className="text-xs text-black/80 font-bold">${product.price}</p>
      
    </div>
  )}
</article>
  );
};

export const ProfileCard = ({
  profilePic,
  followers,
  likes,
  name,
  username,
  outfits,
  products,
  role,
  coverPhoto,
}: ProfileCardProps) => {
  const [following, setFollowing] = useState(false);
  return (
    <div
      className={`bg-card rounded-2xl overflow-hidden border border-subtitleText hover:border-foreground/20 transition-all duration-300 flex flex-col row-span-1`}
    >
      {/* Look grid preview */}
      <div
        className={`relative grid grid-cols-3 gap-0.5  h-40 bg-secondary overflow-hidden [mask-image:linear-gradient(to_top,transparent_0%,black_30%)]
    [-webkit-mask-image:linear-gradient(to_top,transparent_0%,black_30%)]`}
      >
        {coverPhoto.map((item, i) => (
          <div key={i} className="overflow-hidden bg-secondary">
            <img
              src={item}
              alt=""
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 opacity-80"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-card/60" />

        <span className="absolute top-3 left-3 text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-accent/10 text-accent backdrop-blur-sm border border-accent/30!">
          <p className="text-white">{role === "brand" ? "brand" : "Creator"}</p>
        </span>
      </div>

      {/* Avatar + name */}
      <div className="px-5 -mt-6 mb-3 relative flex items-end gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-card bg-secondary shrink-0">
          <img
            src={profilePic}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="pb-0.5">
          <p className="text-[14px] font-semibold text-foreground leading-tight">
            {name}
          </p>
          <p className="text-[10px] text-subtitleText tracking-wider">
            @{username}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 flex flex-col gap-4 flex-1">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 border-t border-subtitleText pt-4">
          {[
            { label: "Followers", value: followers },
            {
              label: "Looks",
              value: role === "creator" ? outfits?.length : products?.length,
            },
            { label: "Earned", value: likes },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-[14px] font-medium text-foreground">{value}</p>
              <p className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground font-semibold">
                {label}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => setFollowing((p) => !p)}
          className={`flex items-center justify-center gap-2 text-[10px] tracking-[0.18em] uppercase rounded-full py-2.5 transition-all duration-200 ${"border border-border text-muted-foreground bg-bgBlack hover:border-foreground/30 text-background"}`}
        >
          <Bookmark size={13} strokeWidth={1.5} />
          {following ? "Following" : "Follow"}
        </button>
      </div>
    </div>
  );
};
