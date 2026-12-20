
/* ─── Home Feed ─── */
export const feedPosts = [
  {
    id: "feed-1",
    creator: "Nadia El-Amin",
    handle: "@nadiaedits",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&h=240&fit=crop&auto=format",
    location: "Barbican, London",
    caption: "A study in proportion. Soft tailoring, hard lines, and the trousers I keep reaching for.",
    likes: 12842,
    comments: 318,
    time: "42m",
    products: [
      { name: "Architect blazer", brand: "Aster Studio", price: 340 },
      { name: "Draped trouser", brand: "Atelier No. 7", price: 225 },
      { name: "Soft leather tote", brand: "Marge Sherwood", price: 310 },
    ],
  },
  {
    id: "feed-2",
    creator: "Luna Chen",
    handle: "@luna.archive",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop&auto=format",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&h=1250&fit=crop&auto=format",
    location: "SoHo, New York",
    caption: "The city uniform, reconsidered. One strong coat does most of the talking.",
    likes: 8491,
    comments: 164,
    time: "2h",
    products: [
      { name: "Longline wool coat", brand: "Totême", price: 890 },
      { name: "Column skirt", brand: "Studio Nicholson", price: 280 },
      { name: "Slim ankle boot", brand: "Aeyde", price: 495 },
    ],
  },
  {
    id: "feed-3",
    creator: "Amara Okafor",
    handle: "@amara.styles",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop&auto=format",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&h=1250&fit=crop&auto=format",
    location: "Copenhagen, Denmark",
    caption: "A little color theory for grey days. Saved the full breakdown for you.",
    likes: 6240,
    comments: 92,
    time: "5h",
    products: [
      { name: "Brushed knit", brand: "Samsøe Samsøe", price: 190 },
      { name: "Relaxed denim", brand: "Our Legacy", price: 260 },
    ],
  },
];

export const storyCreators = [
  { name: "Your story", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&h=100&fit=crop&auto=format", own: true },
  { name: "Nadia", image: feedPosts[0].avatar },
  { name: "Luna", image: feedPosts[1].avatar },
  { name: "Amara", image: feedPosts[2].avatar },
  { name: "Theo", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format" },
  { name: "Mina", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format" },
  { name: "Aster", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format" },
];
