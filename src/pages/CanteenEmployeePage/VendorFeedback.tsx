import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Star, ThumbsUp, ThumbsDown, Minus } from "lucide-react";

export const feedbackList = [
  {
    id: 1,
    user: "Rahul S.",
    date: "15-05-2026",
    item: "Veg Thali",
    rating: 5,
    comment: "Excellent taste, very fresh!",
  },
  {
    id: 2,
    user: "Priya M.",
    date: "15-05-2026",
    item: "Chicken Biryani",
    rating: 4,
    comment: "Good flavour, slightly less spicy than usual.",
  },
  {
    id: 3,
    user: "Amit K.",
    date: "14-05-2026",
    item: "Maggie",
    rating: 3,
    comment: "Average. Could be more masaledaar.",
  },
  {
    id: 4,
    user: "Sneha R.",
    date: "14-05-2026",
    item: "Aloo Paratha",
    rating: 5,
    comment: "Best paratha in the canteen!",
  },
  {
    id: 5,
    user: "Vikram T.",
    date: "13-05-2026",
    item: "Cold Coffee",
    rating: 4,
    comment: "Refreshing, perfect sweetness.",
  },
  {
    id: 6,
    user: "Deepa N.",
    date: "12-05-2026",
    item: "Bread Omelette",
    rating: 2,
    comment: "Was a bit dry today.",
  },
  {
    id: 7,
    user: "Rohit B.",
    date: "11-05-2026",
    item: "Dal Rice",
    rating: 5,
    comment: "Homely taste, love it.",
  },
  {
    id: 8,
    user: "Kavya L.",
    date: "10-05-2026",
    item: "Samosa",
    rating: 4,
    comment: "Crispy and hot. Great snack.",
  },
];

type SentimentFilter = "All" | "Positive" | "Neutral" | "Negative";

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3 h-3 ${
            s <= rating
              ? "text-amber-400 fill-amber-400"
              : "text-gray-200 dark:text-gray-700"
          }`}
        />
      ))}
    </div>
  );
}

function SentimentBadge({ rating }: { rating: number }) {
  if (rating >= 4)
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
        <ThumbsUp className="w-2.5 h-2.5" /> Positive
      </span>
    );
  if (rating === 3)
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
        <Minus className="w-2.5 h-2.5" /> Neutral
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
      <ThumbsDown className="w-2.5 h-2.5" /> Negative
    </span>
  );
}

export default function VendorFeedback() {
  const [filter, setFilter] = useState<SentimentFilter>("All");

  const filtered = feedbackList.filter((f) => {
    if (filter === "Positive") return f.rating >= 4;
    if (filter === "Neutral") return f.rating === 3;
    if (filter === "Negative") return f.rating <= 2;
    return true;
  });

  const avgRating = (
    feedbackList.reduce((s, f) => s + f.rating, 0) / feedbackList.length
  ).toFixed(1);
  const positive = feedbackList.filter((f) => f.rating >= 4).length;
  const neutral = feedbackList.filter((f) => f.rating === 3).length;
  const negative = feedbackList.filter((f) => f.rating <= 2).length;

  const FILTERS: {
    label: SentimentFilter;
    color: string;
    activeColor: string;
  }[] = [
    {
      label: "All",
      color: "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400",
      activeColor: "bg-orange-500 text-white",
    },
    {
      label: "Positive",
      color: "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400",
      activeColor: "bg-green-500 text-white",
    },
    {
      label: "Neutral",
      color: "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400",
      activeColor: "bg-gray-500 text-white",
    },
    {
      label: "Negative",
      color: "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400",
      activeColor: "bg-red-500 text-white",
    },
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-5"
      >
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
          Customer Feedback
        </h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
          {feedbackList.length} reviews received
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Avg Rating",
            value: avgRating,
            sub: "out of 5",
            bg: "bg-amber-50 dark:bg-amber-900/20",
            border: "border-amber-100 dark:border-amber-800",
            text: "text-amber-600 dark:text-amber-400",
          },
          {
            label: "Positive",
            value: positive,
            sub: "reviews",
            bg: "bg-green-50 dark:bg-green-900/20",
            border: "border-green-100 dark:border-green-800",
            text: "text-green-600 dark:text-green-400",
          },
          {
            label: "Neutral",
            value: neutral,
            sub: "reviews",
            bg: "bg-gray-50 dark:bg-gray-800",
            border: "border-gray-100 dark:border-gray-700",
            text: "text-gray-600 dark:text-gray-400",
          },
          {
            label: "Negative",
            value: negative,
            sub: "reviews",
            bg: "bg-red-50 dark:bg-red-900/20",
            border: "border-red-100 dark:border-red-800",
            text: "text-red-500 dark:text-red-400",
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`${s.bg} border ${s.border} rounded-2xl px-4 py-3 text-center`}
          >
            <p className={`text-2xl font-extrabold ${s.text}`}>{s.value}</p>
            <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 mt-0.5">
              {s.label}
            </p>
            <p className="text-[9px] text-gray-300 dark:text-gray-600">
              {s.sub}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        {FILTERS.map((f) => {
          const cnt =
            f.label === "All"
              ? feedbackList.length
              : f.label === "Positive"
              ? positive
              : f.label === "Neutral"
              ? neutral
              : negative;
          return (
            <button
              key={f.label}
              onClick={() => setFilter(f.label)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                filter === f.label ? f.activeColor : f.color
              }`}
            >
              {f.label}
              <span
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                  filter === f.label
                    ? "bg-white/25"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                }`}
              >
                {cnt}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.map((fb, i) => (
            <motion.div
              key={fb.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.05,
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-4 flex flex-col gap-3"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
                    {fb.user}
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    {fb.date}
                  </p>
                </div>
                <SentimentBadge rating={fb.rating} />
              </div>

              {/* Item + rating */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2.5 py-1 rounded-lg">
                  {fb.item}
                </span>
                <StarRow rating={fb.rating} />
              </div>

              {/* Comment */}
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-50 dark:border-gray-700 pt-2">
                "{fb.comment}"
              </p>
            </motion.div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12">
              <MessageSquare className="w-10 h-10 text-gray-200 dark:text-gray-700 mx-auto mb-3" />
              <p className="text-sm font-semibold text-gray-400 dark:text-gray-500">
                No {filter.toLowerCase()} reviews
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
