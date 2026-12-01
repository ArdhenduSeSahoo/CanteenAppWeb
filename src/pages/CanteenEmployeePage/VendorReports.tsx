// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   BarChart2,
//   TrendingUp,
//   CheckCircle,
//   AlertCircle,
//   Download,
// } from "lucide-react";

// const MONTHS = ["May 2026", "Apr 2026", "Mar 2026", "Feb 2026", "Jan 2026"];

// const monthStats = [
//   {
//     month: "May 2026",
//     total: 115,
//     completed: 108,
//     uncompleted: 7,
//     revenue: 9480,
//   },
//   {
//     month: "Apr 2026",
//     total: 320,
//     completed: 314,
//     uncompleted: 6,
//     revenue: 27400,
//   },
//   {
//     month: "Mar 2026",
//     total: 415,
//     completed: 408,
//     uncompleted: 7,
//     revenue: 35200,
//   },
//   {
//     month: "Feb 2026",
//     total: 390,
//     completed: 382,
//     uncompleted: 8,
//     revenue: 33100,
//   },
//   {
//     month: "Jan 2026",
//     total: 280,
//     completed: 277,
//     uncompleted: 3,
//     revenue: 23600,
//   },
// ];

// export default function VendorReports() {
//   const [selectedMonth, setSelectedMonth] = useState("May 2026");
//   const stats =
//     monthStats.find((m) => m.month === selectedMonth) ?? monthStats[0];
//   const completionRate = Math.round((stats.completed / stats.total) * 100);
//   const allOrdersHistory = [];
//   return (
//     <div>
//       <motion.div
//         initial={{ opacity: 0, y: -8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3 }}
//         className="mb-5 flex items-start justify-between"
//       >
//         <div>
//           <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
//             Orders Reports
//           </h1>
//           <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
//             Monthly order analytics and breakdown
//           </p>
//         </div>
//         <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-colors shadow-md shadow-orange-200">
//           <Download className="w-3.5 h-3.5" /> Export
//         </button>
//       </motion.div>

//       {/* Month selector */}
//       <div className="flex items-center gap-2 mb-6 flex-wrap">
//         {MONTHS.map((m) => (
//           <button
//             key={m}
//             onClick={() => setSelectedMonth(m)}
//             className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
//               selectedMonth === m
//                 ? "bg-orange-500 text-white shadow-sm shadow-orange-200"
//                 : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-gray-700"
//             }`}
//           >
//             {m}
//           </button>
//         ))}
//       </div>

//       <AnimatePresence mode="wait">
//         <motion.div
//           key={selectedMonth}
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.22 }}
//         >
//           {/* Summary cards */}
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
//             {[
//               {
//                 label: "Total Orders",
//                 value: stats.total,
//                 Icon: BarChart2,
//                 bg: "bg-orange-50 dark:bg-orange-900/20",
//                 border: "border-orange-100 dark:border-orange-800",
//                 text: "text-orange-600 dark:text-orange-400",
//               },
//               {
//                 label: "Completed",
//                 value: stats.completed,
//                 Icon: CheckCircle,
//                 bg: "bg-green-50 dark:bg-green-900/20",
//                 border: "border-green-100 dark:border-green-800",
//                 text: "text-green-600 dark:text-green-400",
//               },
//               {
//                 label: "Pending",
//                 value: stats.uncompleted,
//                 Icon: AlertCircle,
//                 bg: "bg-red-50 dark:bg-red-900/20",
//                 border: "border-red-100 dark:border-red-800",
//                 text: "text-red-500 dark:text-red-400",
//               },
//               {
//                 label: "Revenue (₹)",
//                 value: `₹${stats.revenue.toLocaleString()}`,
//                 Icon: TrendingUp,
//                 bg: "bg-emerald-50 dark:bg-emerald-900/20",
//                 border: "border-emerald-100 dark:border-emerald-800",
//                 text: "text-emerald-600 dark:text-emerald-400",
//               },
//             ].map((s, i) => (
//               <motion.div
//                 key={s.label}
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.06 }}
//                 className={`${s.bg} border ${s.border} rounded-2xl px-4 py-4`}
//               >
//                 <s.Icon className={`w-4 h-4 ${s.text} mb-2`} />
//                 <p className={`text-2xl font-extrabold ${s.text}`}>{s.value}</p>
//                 <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 mt-0.5">
//                   {s.label}
//                 </p>
//               </motion.div>
//             ))}
//           </div>

//           {/* Completion rate bar */}
//           <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5 mb-5">
//             <div className="flex items-center justify-between mb-3">
//               <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
//                 Completion Rate
//               </span>
//               <span className="text-sm font-extrabold text-orange-500">
//                 {completionRate}%
//               </span>
//             </div>
//             <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
//               <motion.div
//                 initial={{ width: 0 }}
//                 animate={{ width: `${completionRate}%` }}
//                 transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                 className="h-3 bg-gradient-to-r from-orange-400 to-green-400 rounded-full"
//               />
//             </div>
//             <div className="flex justify-between mt-1.5">
//               <span className="text-[10px] text-gray-400">
//                 {stats.completed} completed
//               </span>
//               <span className="text-[10px] text-gray-400">
//                 {stats.uncompleted} pending
//               </span>
//             </div>
//           </div>

//           {/* Order history breakdown */}
//           <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
//             <div className="px-5 py-3.5 border-b border-gray-50 dark:border-gray-700">
//               <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-100">
//                 Order Breakdown — {selectedMonth}
//               </h3>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b border-gray-50 dark:border-gray-700">
//                     <th className="text-left px-5 py-3 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
//                       Date
//                     </th>
//                     <th className="text-left px-4 py-3 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
//                       Food
//                     </th>
//                     <th className="text-left px-4 py-3 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
//                       Category
//                     </th>
//                     <th className="text-center px-4 py-3 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
//                       Qnt.
//                     </th>
//                     <th className="text-center px-4 py-3 text-[11px] font-bold text-green-500 uppercase tracking-wide">
//                       Com.
//                     </th>
//                     <th className="text-center px-4 py-3 text-[11px] font-bold text-red-400 uppercase tracking-wide">
//                       UnCom.
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-50 dark:divide-gray-700/60">
//                   {allOrdersHistory.flatMap((cat) =>
//                     cat.items.map((item, i) => (
//                       <tr
//                         key={`${cat.name}-${i}`}
//                         className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors"
//                       >
//                         <td className="px-5 py-3 text-[11px] text-gray-500 dark:text-gray-400 whitespace-nowrap font-medium">
//                           {item.date}
//                         </td>
//                         <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-100">
//                           {item.food}
//                         </td>
//                         <td className="px-4 py-3">
//                           <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">
//                             {cat.emoji} {cat.name}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3 text-center text-sm font-bold text-gray-700 dark:text-gray-200">
//                           {item.qty}
//                         </td>
//                         <td className="px-4 py-3 text-center text-sm font-bold text-green-600 dark:text-green-400">
//                           {item.completed}
//                         </td>
//                         <td className="px-4 py-3 text-center">
//                           <span
//                             className={`text-sm font-bold ${
//                               item.uncompleted > 0
//                                 ? "text-red-500"
//                                 : "text-gray-300 dark:text-gray-600"
//                             }`}
//                           >
//                             {item.uncompleted}
//                           </span>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   );
// }
