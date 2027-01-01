import { useState } from "react";
import {
  Bell,
  Bookmark,
  Truck,
  CreditCard,
  ArrowRight,
  Package,
  Layers,
  AlertCircle,
  User,
  Lock,
  Palette,
  Eye,
  MousePointerClick,
  DollarSign,
  TrendingUp,
  Users,
  Grid3X3,
  FolderHeart,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { savedLooks } from "../../data/savedLooks";
import {
  PaymentSettings,
  PrivacySettings,
} from "../../components/app/settings/SettingsUi";
import { NotificationSettings } from "@/components/app/settings/NotificationSettings";
import { AccountSettings } from "@/components/app/settings/AccountSettings";
import type { UserRole } from "../../types/userTypes";

const settingsNav = [
  { id: "dashboard", label: "Dashboard", icon: Grid3X3 },
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy & security", icon: Lock },
  { id: "payments", label: "Payments & payouts", icon: CreditCard },
];

export default function SettingsPage() {
  const [section, setSection] = useState("dashboard");
  const [role, setRole] = useState<UserRole>("brand");

  return (
    <div className="h-full overflow-y-auto" style={{ scrollbarWidth: "none" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
            Your space
          </p>
          <h1
            className="text-3xl sm:text-4xl text-gray-900"
            style={{
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "-0.03em",
            }}
          >
            Settings
          </h1>
        </div>
        {section === "account" ? (
          <AccountSettings role={role} onBack={setSection} />
        ) : (
          <>
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
              <aside className="lg:w-56 flex-shrink-0">
                <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2">
                  {settingsNav.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setSection(id)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap text-left"
                      style={{
                        background: section === id ? "#fff" : "transparent",
                        color: section === id ? "#111" : "#888",
                        border:
                          section === id
                            ? "1px solid #e9e5df"
                            : "1px solid transparent",
                      }}
                    >
                      <Icon size={15} /> {label}
                    </button>
                  ))}
                </div>
                <div className="hidden lg:block h-px bg-[#e9e5df] my-4" />
                <button className="hidden lg:flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-red-400">
                  <LogOut size={15} /> Log out
                </button>
              </aside>

              <main className="flex-1 min-w-0">
                {section === "dashboard" && (
                  <Dashboard role={role} onRoleChange={setRole} />
                )}
                {section === "notifications" && <NotificationSettings />}
                {section === "privacy" && <PrivacySettings />}
                {section === "payments" && <PaymentSettings role={role} />}
              </main>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Dashboard({
  role,
  onRoleChange,
}: {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
}) {
  const roleLabels: Record<UserRole, string> = {
    customer: "Fashion customer",
    creator: "Style Creator",
    brand: "Brand / Retailer",
  };
  const data = {
    brand: {
      eyebrow: "Brand performance",
      title: "Good morning, Aster Studio.",
      copy: "Your looks reached 18% more shoppers this week.",
      metrics: [
        {
          label: "Published outfits",
          value: "48",
          change: "+6 this month",
          icon: Layers,
        },
        {
          label: "Total earnings",
          value: "$12,840",
          change: "+14.2%",
          icon: DollarSign,
        },
        {
          label: "Product clicks",
          value: "8,492",
          change: "+22.8%",
          icon: MousePointerClick,
        },
        {
          label: "Conversion",
          value: "4.8%",
          change: "+0.7%",
          icon: TrendingUp,
        },
      ],
    },
    creator: {
      eyebrow: "Creator overview",
      title: "Your style is traveling.",
      copy: "Three of your outfits are trending with new audiences.",
      metrics: [
        {
          label: "Published outfits",
          value: "32",
          change: "+4 this month",
          icon: Layers,
        },
        {
          label: "Creator earnings",
          value: "$3,240",
          change: "+9.6%",
          icon: DollarSign,
        },
        { label: "Profile views", value: "24.6K", change: "+18.4%", icon: Eye },
        { label: "Followers", value: "12.8K", change: "+624", icon: Users },
      ],
    },
    customer: {
      eyebrow: "Personal overview",
      title: "Your wardrobe, curated.",
      copy: "You saved 12 new pieces across three style collections.",
      metrics: [
        {
          label: "Saved looks",
          value: "86",
          change: "+12 this month",
          icon: Bookmark,
        },
        {
          label: "Collections",
          value: "7",
          change: "2 shared",
          icon: FolderHeart,
        },
        {
          label: "Following",
          value: "164",
          change: "+8 this month",
          icon: Users,
        },
        { label: "Orders", value: "14", change: "2 in transit", icon: Package },
      ],
    },
  }[role];
  const postPerformance = [
    {
      image: savedLooks[0].image,
      name: "After Dark Tailoring",
      published: "Aug 18",
      views: "8.4K",
      saves: "1,204",
      clicks: "642",
      earnings: "$824",
    },
    {
      image: savedLooks[2].image,
      name: "Soft Structure",
      published: "Aug 12",
      views: "6.1K",
      saves: "896",
      clicks: "418",
      earnings: "$612",
    },
    {
      image: savedLooks[4].image,
      name: "Weekend Copenhagen",
      published: "Aug 04",
      views: "4.8K",
      saves: "724",
      clicks: "305",
      earnings: "$428",
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.17em] font-bold text-gray-400 mb-2">
            {data.eyebrow}
          </p>
          <h2
            className="text-2xl text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.title}
          </h2>
          <p className="text-sm text-gray-400 mt-1.5">{data.copy}</p>
        </div>
        <div>
          <label className="text-[9px] uppercase tracking-wider font-bold text-gray-400 block mb-1.5">
            Preview dashboard
          </label>
          <select
            value={role}
            onChange={(e) => onRoleChange(e.target.value as UserRole)}
            className="px-3 py-2.5 rounded-xl text-xs font-semibold bg-white border border-[#e9e5df] text-gray-700 outline-none"
          >
            {(Object.keys(roleLabels) as UserRole[]).map((item) => (
              <option key={item} value={item}>
                {roleLabels[item]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
        {data.metrics.map(({ label, value, change, icon: Icon }) => (
          <div
            key={label}
            className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e9e5df]"
          >
            <div className="w-8 h-8 rounded-xl bg-[#f5f2ee] flex items-center justify-center text-gray-600 mb-5">
              <Icon size={15} />
            </div>
            <p className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
              {value}
            </p>
            <p className="text-[11px] text-gray-500 mt-1">{label}</p>
            <p className="text-[10px] font-semibold text-green-700 mt-2">
              {change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-4">
        <div className="bg-[#171717] rounded-2xl p-5 sm:p-6 text-white min-h-[260px] overflow-hidden relative">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm font-semibold">
                  {role === "customer" ? "Style activity" : "Performance"}
                </p>
                <p className="text-[10px] text-white/40 mt-1">Last 6 months</p>
              </div>
              <button className="text-[10px] font-semibold text-white/60 flex items-center gap-1">
                View report <ExternalLink size={10} />
              </button>
            </div>
            <div className="flex items-end gap-3 sm:gap-5 h-32">
              {[38, 55, 46, 72, 64, 92].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center justify-end gap-2 h-full"
                >
                  <div
                    className="w-full max-w-10 rounded-t-md bg-white/90"
                    style={{ height: `${height}%`, opacity: 0.45 + i * 0.09 }}
                  />
                  <span className="text-[9px] text-white/35">
                    {["Mar", "Apr", "May", "Jun", "Jul", "Aug"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#e9e5df]">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-gray-900">
              {role === "customer" ? "Recent orders" : "Top outfits"}
            </h3>
            <button className="text-[10px] font-semibold text-gray-400">
              See all
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                image: savedLooks[0].image,
                name:
                  role === "customer"
                    ? "Aster wool coat"
                    : "After Dark Tailoring",
                stat: role === "customer" ? "Arrives Friday" : "2.4K views",
              },
              {
                image: savedLooks[2].image,
                name:
                  role === "customer"
                    ? "Soft Structure look"
                    : "Soft Structure",
                stat: role === "customer" ? "Delivered" : "1.8K views",
              },
              {
                image: savedLooks[4].image,
                name:
                  role === "customer"
                    ? "Leather slingbacks"
                    : "Weekend Copenhagen",
                stat: role === "customer" ? "Delivered" : "1.2K views",
              },
            ].map((item, i) => (
              <div key={item.name} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt=""
                  className="w-11 h-12 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-gray-800 truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1">{item.stat}</p>
                </div>
                <span className="text-[10px] font-semibold text-gray-300">
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {role !== "customer" ? (
        <div className="bg-white rounded-2xl border border-[#e9e5df] mt-4 overflow-hidden">
          <div className="flex items-center justify-between p-5 sm:p-6 border-b border-[#f0ede8]">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Post performance
              </h3>
              <p className="text-[10px] text-gray-400 mt-1">
                See how each published look turns attention into earnings.
              </p>
            </div>
            <button className="text-[10px] font-semibold text-gray-500 flex items-center gap-1.5">
              Export report <ExternalLink size={10} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[680px]">
              <div className="grid grid-cols-[2fr_repeat(4,0.75fr)] gap-4 px-5 sm:px-6 py-3 bg-[#faf9f7] text-[9px] font-bold uppercase tracking-wider text-gray-400">
                <span>Post</span>
                <span>Views</span>
                <span>Saves</span>
                <span>Product clicks</span>
                <span>Earnings</span>
              </div>
              {postPerformance.map((post) => (
                <div
                  key={post.name}
                  className="grid grid-cols-[2fr_repeat(4,0.75fr)] gap-4 items-center px-5 sm:px-6 py-4 border-t border-[#f3f0ec] first:border-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={post.image}
                      alt=""
                      className="w-10 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-800 truncate">
                        {post.name}
                      </p>
                      <p className="text-[9px] text-gray-400 mt-1">
                        Published {post.published}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-gray-700">
                    {post.views}
                  </span>
                  <span className="text-xs font-semibold text-gray-700">
                    {post.saves}
                  </span>
                  <span className="text-xs font-semibold text-gray-700">
                    {post.clicks}
                  </span>
                  <span className="text-xs font-semibold text-green-700">
                    {post.earnings}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {[
            {
              title: "Complete your style profile",
              copy: "Tell us your sizes and favorite labels for sharper recommendations.",
              action: "Update preferences",
              icon: Palette,
            },
            {
              title: "Two orders are on the way",
              copy: "Your Aster coat arrives Friday. The slingbacks arrive Monday.",
              action: "Track orders",
              icon: Truck,
            },
            {
              title: "7 saved items are low in stock",
              copy: "Review your saved edit before your size sells out.",
              action: "Review saved",
              icon: AlertCircle,
            },
          ].map(({ title, copy, action, icon: Icon }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-[#e9e5df] p-5"
            >
              <div className="w-8 h-8 rounded-xl bg-[#f5f2ee] flex items-center justify-center text-gray-600 mb-4">
                <Icon size={15} />
              </div>
              <h3 className="text-xs font-semibold text-gray-900">{title}</h3>
              <p className="text-[10px] text-gray-400 leading-relaxed mt-2 min-h-10">
                {copy}
              </p>
              <button className="text-[10px] font-semibold text-gray-800 flex items-center gap-1 mt-4">
                {action} <ArrowRight size={10} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
