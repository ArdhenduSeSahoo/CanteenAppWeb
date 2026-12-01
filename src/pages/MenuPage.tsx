// import { useState, useEffect } from "react";
// import { menuItems } from "../data/menuData";
// import type { Category } from "../data/menuData";
// import MenuItemCard from "../components/MenuItemCard";
// import MenuItemCardSkeleton from "../components/MenuItemCardSkeleton";
// import DateStrip from "../components/DateStrip";

// const categoryMeta: Record<
//   Category,
//   { title: string; desc: string; emoji: string }
// > = {
//   dashboard: { title: "Dashboard", desc: "", emoji: "" },
//   breakfast: {
//     title: "Breakfast",
//     desc: "Start your day right with our morning specials",
//     emoji: "🌅",
//   },
//   lunch: {
//     title: "Lunch",
//     desc: "Wholesome midday meals to keep you energized",
//     emoji: "☀️",
//   },
//   snacks: {
//     title: "Snacks",
//     desc: "Quick bites and beverages to satisfy your cravings",
//     emoji: "🍟",
//   },
//   dinner: {
//     title: "Dinner",
//     desc: "End your day with a hearty and satisfying meal",
//     emoji: "🌙",
//   },
// };

// const SKELETON_COUNT = 6;

// interface Props {
//   category: Category;
// }

// export default function MenuPage({ category }: Props) {
//   const [loading, setLoading] = useState(true);
//   const items = menuItems.filter((item) => item.category === category);
//   const meta = categoryMeta[category];

//   // Simulate a brief loading phase whenever the category changes
//   useEffect(() => {
//     setLoading(true);
//     const timer = setTimeout(() => setLoading(false), 700);
//     return () => clearTimeout(timer);
//   }, [category]);

//   return (
//     <div>
//       <div className="max-w-7xl mx-auto px-4 py-6">
//         <DateStrip title={meta.title} desc={meta.desc} emoji={meta.emoji} />
//         <div className="mb-6">
//           <div className="flex items-center gap-2">
//             <span className="text-3xl">{meta.emoji}</span>
//             {loading ? (
//               <div className="skeleton h-7 w-32 rounded-xl" />
//             ) : (
//               <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                 {meta.title}
//               </h1>
//             )}
//           </div>
//           {loading ? (
//             <div className="skeleton h-4 w-64 rounded-lg mt-2" />
//           ) : (
//             <>
//               <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
//                 {meta.desc}
//               </p>
//               <p className="text-xs text-orange-500 font-medium mt-1">
//                 {items.length} items available
//               </p>
//             </>
//           )}
//         </div>

//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//           {loading
//             ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
//                 <MenuItemCardSkeleton key={i} />
//               ))
//             : items.map((item, i) => (
//                 <MenuItemCard
//                   key={item.id}
//                   foods={item}
//                   index={i}
//                   showAddBtn={true}
//                 />
//               ))}
//         </div>
//       </div>
//     </div>
//   );
// }
