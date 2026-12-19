import { useState } from "react";
import type React from "react";
import { Bell, Package, UserPlus, AtSign, Flame } from "lucide-react";
import { feedPosts, storyCreators } from "../../data/feedData";

/* ─── Notifications Page ─── */
type NotificationKind = "social" | "mention" | "shopping" | "order";
type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  copy: string;
  time: string;
  group: "Today" | "This week";
  read: boolean;
  avatar?: string;
  image?: string;
  action?: string;
};

const initialNotifications: AppNotification[] = [
  { id: "n1", kind: "social", title: "Nadia El-Amin liked your saved edit", copy: "After Dark Tailoring and 2 other looks", time: "8m", group: "Today", read: false, avatar: feedPosts[0].avatar, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&h=240&fit=crop&auto=format" },
  { id: "n2", kind: "mention", title: "Luna Chen mentioned you", copy: "“This color story made me think of @sofiamarlowe.”", time: "34m", group: "Today", read: false, avatar: feedPosts[1].avatar, image: feedPosts[1].image, action: "View post" },
  { id: "n3", kind: "shopping", title: "A saved piece is almost gone", copy: "Fine Merino Knit is down to 2 units in your size.", time: "1h", group: "Today", read: false, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&h=240&fit=crop&auto=format", action: "View saved" },
  { id: "n4", kind: "social", title: "Theo James started following you", copy: "Menswear editor · 18.4K followers", time: "3h", group: "Today", read: true, avatar: storyCreators[4].image, action: "Follow back" },
  { id: "n5", kind: "order", title: "Your order is out for delivery", copy: "Order DRP-284109 is arriving today between 2–5 PM.", time: "Yesterday", group: "This week", read: true, action: "Track order" },
  { id: "n6", kind: "shopping", title: "Price drop on a saved item", copy: "Sculpted Leather Bag is now $336, previously $420.", time: "Mon", group: "This week", read: true, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&h=240&fit=crop&auto=format", action: "Shop now" },
  { id: "n7", kind: "social", title: "Your collection is getting noticed", copy: "24 people saved looks from your Quiet Luxury collection.", time: "Sun", group: "This week", read: true, action: "View insights" },
];

export default function NotificationsPage() {
 function onViewSaved(){
  console.log('onviewsaved')
 }
 function onViewCart(){
  console.log('onviewsaved')
 }
 
  const [tab, setTab] = useState("All");
  const [notifications, setNotifications] = useState(initialNotifications);
  const unread = notifications.filter((item) => !item.read).length;
  const filtered = notifications.filter((item) => {
    if (tab === "Activity") return item.kind === "social" || item.kind === "mention";
    if (tab === "Shopping") return item.kind === "shopping" || item.kind === "order";
    return true;
  });

  function openNotification(item: AppNotification) {
    setNotifications((current) => current.map((notification) => notification.id === item.id ? { ...notification, read: true } : notification));
    if (item.action === "View saved") onViewSaved();
    if (item.action === "Track order" || item.action === "Shop now") onViewCart();
  }

  return (
    <div className="h-full overflow-y-auto" style={{ scrollbarWidth: "none" }}>
      <div className="max-w-3xl  px-4 sm:px-7 py-8 sm:py-10">
        <div className="flex items-start justify-between gap-5 mb-7">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-3xl font-serif sm:text-4xl text-gray-900" style={{ letterSpacing: "-0.03em" }}>Notifications</h1>
              {unread > 0 && <span className="w-6 h-6 rounded-full bg-gray-950 text-white text-[9px] font-bold flex items-center justify-center">{unread}</span>}
            </div>
            <p className="text-sm text-gray-400 mt-2">What’s happening around your style.</p>
          </div>
          {unread > 0 && (
            <button onClick={() => setNotifications((current) => current.map((item) => ({ ...item, read: true })))}
              className="text-[10px] font-semibold text-gray-600 py-2 flex-shrink-0">
              Mark all as read
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 border-b border-[#e9e5df] mb-6">
          {["All", "Activity", "Shopping"].map((item) => (
            <button key={item} onClick={() => setTab(item)} className="relative px-4 py-3 text-xs font-semibold"
              style={{ color: tab === item ? "#111" : "#aaa" }}>
              {item}
              {tab === item && <span className="absolute left-3 right-3 bottom-0 h-0.5 bg-gray-950" />}
            </button>
          ))}
        </div>

        {(["Today", "This week"] as const).map((group) => {
          const grouped = filtered.filter((item) => item.group === group);
          if (!grouped.length) return null;
          return (
            <section key={group} className="mb-8">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-3 px-1">{group}</p>
              <div className="bg-white rounded-2xl border border-[#e9e5df] overflow-hidden">
                {grouped.map((item) => (
                  <NotificationRow key={item.id} item={item} onOpen={() => openNotification(item)} />
                ))}
              </div>
            </section>
          );
        })}

        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <Bell size={30} className="mx-auto text-gray-200 mb-4" />
            <p className="text-sm font-semibold text-gray-700">You’re all caught up</p>
            <p className="text-xs text-gray-400 mt-1">New activity will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function NotificationRow({ item, onOpen }: { item: AppNotification; onOpen: () => void }) {
  const [following, setFollowing] = useState(false);
  const iconMap = {
    social: <UserPlus size={15} />,
    mention: <AtSign size={15} />,
    shopping: <Flame size={15} />,
    order: <Package size={15} />,
  };

  function handleAction(event: React.MouseEvent) {
    event.stopPropagation();
    if (item.action === "Follow back") setFollowing(!following);
    else onOpen();
  }

  return (
    <button onClick={onOpen} className="w-full flex items-center gap-3 sm:gap-4 p-4 sm:p-5 text-left border-b border-[#f0ede8] last:border-0 transition-colors hover:bg-[#faf9f7]"
      style={{ background: item.read ? undefined : "#fdfcfb" }}>
      <div className="relative flex-shrink-0">
        {item.avatar ? (
          <img src={item.avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
        ) : (
          <div className="w-11 h-11 rounded-full bg-[#f1eee9] text-gray-600 flex items-center justify-center">{iconMap[item.kind]}</div>
        )}
        {!item.read && <span className="absolute -left-1 top-1 w-2 h-2 rounded-full bg-[#e91e63] ring-2 ring-white" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <p className="text-xs text-gray-800 leading-snug flex-1"><span className="font-semibold">{item.title}</span></p>
          <span className="text-[9px] text-gray-300 flex-shrink-0">{item.time}</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">{item.copy}</p>
        {item.action && (
          <span onClick={handleAction} className="inline-flex mt-2.5 px-3 py-1.5 rounded-lg bg-gray-950 text-white text-[9px] font-semibold">
            {item.action === "Follow back" && following ? "Following" : item.action}
          </span>
        )}
      </div>
      {item.image && <img src={item.image} alt="" className="w-12 h-14 sm:w-14 sm:h-16 rounded-xl object-cover flex-shrink-0" />}
    </button>
  );
}
