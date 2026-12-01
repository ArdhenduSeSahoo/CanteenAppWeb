import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye, FileText, Loader2, Search, X } from "lucide-react";
import axios from "axios";
import { Api_Get_Call } from "../../store/ApiCallUtility/AxiosApiCall";
import { ApiEndpoints, API_Base_URL } from "../../constants/api";
import { getCookie } from "../../lib/CookiesHealper";
import type {
  CanteenOrdersReportModel,
  CanteenOrdersReportTableViewDataModelsItem,
  FoodOrdersDetailsItemDialogModel,
  FoodOrdersDetailsItem,
} from "../../models/VenderModel/OrderReportModels";

/* ── Helpers ─────────────────────────────────────────────────── */
type StatusFilter = "Completed" | "UnCompleted" | "All";

const STATUS_OPTIONS: { label: StatusFilter; value: string }[] = [
  { label: "Completed", value: "1" },
  { label: "UnCompleted", value: "2" },
  { label: "All", value: "3" },
];

/** Format a date-input value ("yyyy-MM-dd") to API format "MM-dd-yyyy" */
function toApiDate(isoDate: string): string {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-");
  return `${m}-${d}-${y}`;
}

function todayIso(): string {
  return new Date().toISOString().split("T")[0];
}

function thirtyDaysAgoIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 30);
  return d.toISOString().split("T")[0];
}

/** Format a number as Indian Rupee */
function fmt(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

/* ── Skeleton row ────────────────────────────────────────────── */
function TableSkeleton() {
  return (
    <>
      {[1, 2, 3, 4, 5].map((i) => (
        <tr key={i} className="animate-pulse">
          {[...Array(7)].map((_, j) => (
            <td key={j} className="px-4 py-3.5">
              <div className="h-3 rounded bg-gray-200 dark:bg-gray-700 w-full max-w-22.5" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/* ── Detail modal ────────────────────────────────────────────── */

function DetailModal({
  orderDate,
  status,
  onClose,
}: {
  orderDate: string;
  status: StatusFilter;
  onClose: () => void;
}) {
  const [detailData, setDetailData] =
    useState<FoodOrdersDetailsItemDialogModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  console.log(orderDate, status);
  useEffect(() => {
    let cancelled = false;
    Api_Get_Call(ApiEndpoints.OrderReportDetailsByDate, {
      orderStatusOptions: status,
      IsSubsidiary: "true",
      detailDate: orderDate.split("T")[0],
    })
      .then((result) => {
        if (cancelled) return;
        if (result?.data) {
          setDetailData(result.data as FoodOrdersDetailsItemDialogModel);
        } else {
          setErr("No detail data received.");
        }
      })
      .catch(() => {
        if (!cancelled) setErr("Failed to load details.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [orderDate, status]);

  const details: FoodOrdersDetailsItem[] = detailData?.foodOrdersDetails ?? [];

  const displayDate = orderDate
    ? new Date(orderDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : orderDate;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col border border-gray-100 dark:border-gray-700"
        >
          {/* Modal header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700 shrink-0">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
                Order Details — {displayDate}
              </h2>
              {!loading && (
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  {details.length} record{details.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-auto flex-1">
            {loading ? (
              <table className="w-full text-sm min-w-160">
                <thead className="sticky top-0">
                  <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
                    {[
                      "#",
                      "Employee Name",
                      "Food Item",
                      "Food Type",
                      "Qty",
                      "Total Price",
                      "Emp. Price",
                      "Subsidy Price",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="px-4 py-3">
                        <div className="h-3 w-5 rounded bg-gray-200 dark:bg-gray-700" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-32 rounded bg-gray-200 dark:bg-gray-700" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-700" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-5 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="h-3 w-6 rounded bg-gray-200 dark:bg-gray-700 mx-auto" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-14 rounded bg-gray-200 dark:bg-gray-700" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-14 rounded bg-gray-200 dark:bg-gray-700" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-14 rounded bg-gray-200 dark:bg-gray-700" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : err ? (
              <div className="px-6 py-10 text-center text-sm text-red-500 font-semibold">
                {err}
              </div>
            ) : details.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-gray-400 font-medium">
                No records found.
              </div>
            ) : (
              <table className="w-full text-sm min-w-160">
                <thead className="sticky top-0">
                  <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
                    {[
                      "#",
                      "Employee Name",
                      "Food Item",
                      "Food Type",
                      "Qty",
                      "Total Price",
                      "Emp. Price",
                      "Subsidy Price",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {details.map((row, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.22 }}
                      className="hover:bg-orange-50/50 dark:hover:bg-gray-800/60 transition-colors"
                    >
                      <td className="px-4 py-3 text-xs font-bold text-gray-400 dark:text-gray-600">
                        {i + 1}
                      </td>
                      <td className="px-4 py-3 font-semibold text-gray-800 dark:text-gray-100 whitespace-nowrap">
                        {row.employeeName}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                        {row.foodName}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
                          {row.foodTypeName}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-gray-700 dark:text-gray-200">
                        {row.quantity}
                      </td>
                      <td className="px-4 py-3 font-bold text-gray-800 dark:text-gray-100">
                        {fmt(row.totalPrice)}
                      </td>
                      <td className="px-4 py-3 font-bold text-orange-600 dark:text-orange-400">
                        {fmt(row.employeePrice)}
                      </td>
                      <td className="px-4 py-3 font-bold text-green-600 dark:text-green-400">
                        {fmt(row.subsidiaryPrice)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end shrink-0">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm font-bold text-gray-700 dark:text-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Main page ───────────────────────────────────────────────── */
export default function VendorSubsidiaryReport() {
  const [fromDate, setFromDate] = useState(thirtyDaysAgoIso());
  const [toDate, setToDate] = useState(todayIso());
  const [status, setStatus] = useState<StatusFilter>("Completed");
  const [modal, setModal] = useState<string | null>(null);
  const [reportData, setReportData] = useState<CanteenOrdersReportModel | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const fetchReport = useCallback(
    async (from: string, to: string, st: StatusFilter) => {
      const statusValue =
        STATUS_OPTIONS.find((s) => s.label === st)?.value ?? "3";
      setIsLoading(true);
      setError(null);
      try {
        const result = await Api_Get_Call(ApiEndpoints.GetOrderReport, {
          fromDatePicker: toApiDate(from),
          toDatePicker: toApiDate(to),
          orderStatusOptions: statusValue,
        });
        if (result?.data) {
          setReportData(result.data as CanteenOrdersReportModel);
        } else {
          setError("No data received from server.");
        }
      } catch {
        setError("Failed to load report. Please try again.");
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const t = setTimeout(() => fetchReport(fromDate, toDate, status), 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch() {
    fetchReport(fromDate, toDate, status);
  }

  async function handleExcelDownload() {
    const statusValue =
      STATUS_OPTIONS.find((s) => s.label === status)?.value ?? "3";
    setIsExporting(true);
    try {
      const token = getCookie("auth_token");
      const response = await axios.post(
        `${API_Base_URL}${ApiEndpoints.ExportToExcel}`,
        null,
        {
          params: {
            fromDatePicker: toApiDate(fromDate),
            toDatePicker: toApiDate(toDate),
            orderStatusOptions: statusValue,
            IsNonSubsidiary: "false",
          },
          responseType: "blob",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );
      const url = URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `OrderReport_${toApiDate(fromDate)}_${toApiDate(
        toDate
      )}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // silently fail — could show a toast here
    } finally {
      setIsExporting(false);
    }
  }

  const allRows: CanteenOrdersReportTableViewDataModelsItem[] =
    reportData?.canteenOrdersReportTableViewDataModels ?? [];

  // Last item from the API is the totals row — separate it out
  const totalRow = allRows.length > 0 ? allRows[allRows.length - 1] : null;
  const rows = allRows.length > 0 ? allRows.slice(0, -1) : [];

  const totals = totalRow
    ? {
        qty: totalRow.totalQuantity,
        emp: totalRow.totalEmployeeCount,
        orders: totalRow.totalOrderCount,
        price: totalRow.totalPrice,
        empPr: totalRow.totalEmployeePrice,
        subsidy: totalRow.totalSubsidyPrice,
      }
    : { qty: 0, emp: 0, orders: 0, price: 0, empPr: 0, subsidy: 0 };

  return (
    <>
      <div>
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-5"
        >
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
            Order Report
          </h1>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            (Subsidiary)
          </p>
        </motion.div>

        {/* Filter card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.32 }}
          className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5 mb-5"
        >
          {/* Date range */}
          <div className="flex items-end gap-4 flex-wrap mb-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                From
              </label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 dark:focus:ring-orange-700 transition-shadow"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                To
              </label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 dark:focus:ring-orange-700 transition-shadow"
              />
            </div>
          </div>

          {/* Status radio + Search */}
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-5">
              {STATUS_OPTIONS.map(({ label }) => (
                <label
                  key={label}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <div
                    onClick={() => setStatus(label)}
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                      status === label
                        ? "border-orange-500 bg-orange-500"
                        : "border-gray-300 dark:border-gray-600 hover:border-orange-400"
                    }`}
                  >
                    {status === label && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {label}
                  </span>
                </label>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSearch}
              disabled={isLoading}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 dark:disabled:bg-orange-800 text-white text-sm font-bold px-5 py-2 rounded-xl shadow-md shadow-orange-200 dark:shadow-orange-900/40 transition-colors"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              {isLoading ? "Loading…" : "Search"}
            </motion.button>
          </div>
        </motion.div>

        {/* Error banner */}
        {error && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
            {error}
          </div>
        )}

        {/* Results area */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.3 }}
        >
          {/* Download + summary strip */}
          {!isLoading && rows.length > 0 && (
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleExcelDownload}
                  disabled={isExporting}
                  className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white text-sm font-bold px-4 py-2 rounded-xl shadow-md shadow-emerald-200 dark:shadow-emerald-900/40 transition-colors"
                >
                  {isExporting ? (
                    <svg
                      className="w-4 h-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  {isExporting ? "Exporting…" : "Download Excel"}
                </motion.button>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                  {rows.length} date{rows.length !== 1 ? "s" : ""} · Status:{" "}
                  {status}
                </span>
              </div>

              {/* Totals pills */}
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  {
                    label: "Total",
                    value: `${fmt(totals.price)}`,
                    color:
                      "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200",
                  },
                  {
                    label: "Employee",
                    value: `${fmt(totals.empPr)}`,
                    color:
                      "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
                  },
                  {
                    label: "Subsidy",
                    value: `${fmt(totals.subsidy)}`,
                    color:
                      "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400",
                  },
                ].map((t) => (
                  <div
                    key={t.label}
                    className={`${t.color} rounded-xl px-3 py-1.5 text-center`}
                  >
                    <p className="text-sm font-extrabold">{t.value}</p>
                    <p className="text-[9px] font-semibold text-gray-400 dark:text-gray-500">
                      {t.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Table */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
            {!isLoading && rows.length === 0 && !error ? (
              <div className="py-14 text-center">
                <FileText className="w-10 h-10 text-gray-200 dark:text-gray-700 mx-auto mb-3" />
                <p className="text-sm font-semibold text-gray-400 dark:text-gray-500">
                  No records found for this date range
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-205">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800/80 border-b border-gray-100 dark:border-gray-700">
                      {[
                        "Order Date",
                        "Order Quantity",
                        "Employee Count",
                        "Order Count",
                        "Total Price",
                        "Total Employee Price",
                        "Total Subsidy Price",
                        "More Details",
                      ].map((h) => (
                        <th
                          key={h}
                          className="text-left px-4 py-3.5 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-700/60">
                    {isLoading ? (
                      <TableSkeleton />
                    ) : (
                      rows.map((row, i) => (
                        <motion.tr
                          key={i}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.04, duration: 0.25 }}
                          className="hover:bg-orange-50/40 dark:hover:bg-gray-700/30 transition-colors"
                        >
                          <td className="px-4 py-3.5 font-semibold text-gray-800 dark:text-gray-100 whitespace-nowrap">
                            {row.orderDate
                              ? new Date(row.orderDate).toLocaleDateString(
                                  "en-GB",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )
                              : "\u2014"}
                          </td>
                          <td className="px-4 py-3.5 font-bold text-gray-700 dark:text-gray-200">
                            {row.totalQuantity}
                          </td>
                          <td className="px-4 py-3.5 font-bold text-gray-700 dark:text-gray-200">
                            {row.totalEmployeeCount}
                          </td>
                          <td className="px-4 py-3.5 font-bold text-gray-700 dark:text-gray-200">
                            {row.totalOrderCount}
                          </td>
                          <td className="px-4 py-3.5 font-bold text-gray-800 dark:text-gray-100">
                            {fmt(row.totalPrice)}
                          </td>
                          <td className="px-4 py-3.5 font-bold text-orange-600 dark:text-orange-400">
                            {fmt(row.totalEmployeePrice)}
                          </td>
                          <td className="px-4 py-3.5 font-bold text-green-600 dark:text-green-400">
                            {fmt(row.totalSubsidyPrice)}
                          </td>
                          <td className="px-4 py-3.5">
                            <motion.button
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.92 }}
                              onClick={() => setModal(row.orderDate)}
                              className="p-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-sm shadow-orange-200 dark:shadow-orange-900/40 transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </motion.button>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>

                  {!isLoading && rows.length > 0 && (
                    <tfoot>
                      <tr className="bg-gray-50 dark:bg-gray-800 border-t-2 border-orange-100 dark:border-orange-900/40">
                        <td className="px-4 py-3 text-xs font-extrabold text-gray-500 dark:text-gray-400 uppercase">
                          Totals
                        </td>
                        <td className="px-4 py-3 font-extrabold text-gray-800 dark:text-gray-100">
                          {totals.qty}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-gray-800 dark:text-gray-100">
                          {totals.emp}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-gray-800 dark:text-gray-100">
                          {totals.orders}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-gray-800 dark:text-gray-100">
                          {fmt(totals.price)}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-orange-600 dark:text-orange-400">
                          {fmt(totals.empPr)}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-green-600 dark:text-green-400">
                          {fmt(totals.subsidy)}
                        </td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            )}
          </div>
        </motion.div>
      </div>
      {/* Detail modal */}
      {modal && (
        <DetailModal
          orderDate={modal}
          status={status}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
