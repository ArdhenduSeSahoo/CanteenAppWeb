export default function MenuItemCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-orange-50 dark:border-gray-700 overflow-hidden flex flex-col shadow-sm">
      {/* Image placeholder */}
      <div className="skeleton w-full h-44" style={{ borderRadius: 0 }} />

      <div className="p-4 flex flex-col gap-3">
        {/* Title */}
        <div className="skeleton h-4 w-3/4 rounded-lg" />
        {/* Description lines */}
        <div className="skeleton h-3 w-full rounded-lg" />
        <div className="skeleton h-3 w-2/3 rounded-lg" />
        {/* Prep time */}
        <div className="skeleton h-3 w-1/3 rounded-lg" />

        {/* Price + button row */}
        <div className="flex items-center justify-between mt-1 pt-3 border-t border-gray-50 dark:border-gray-700">
          <div className="skeleton h-5 w-10 rounded-lg" />
          <div className="skeleton h-8 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}
