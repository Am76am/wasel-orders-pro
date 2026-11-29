
import { useMemo, useState } from "react";
import { Search, ArrowUpDown, PackageSearch } from "lucide-react";

import type { Order } from "../types/order";
import StatusBadge from "./statusBadge";

interface OrdersTableProps {
  orders: Order[];
}

type SortOption = "newest" | "oldest" | "highest" | "lowest";

export default function OrdersTable({ orders }: OrdersTableProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredOrders = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const result = orders.filter((order) => {
      return (
        order.customer.toLowerCase().includes(keyword) ||
        order.id.toLowerCase().includes(keyword)
      );
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return (
            new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime()
          );

        case "oldest":
          return (
            new Date(a.created_at).getTime() -
            new Date(b.created_at).getTime()
          );

        case "highest":
          return b.total - a.total;

        case "lowest":
          return a.total - b.total;

        default:
          return 0;
      }
    });
  }, [orders, search, sortBy]);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("ar-YE").format(amount) + " ر.ي";

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("ar-YE", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(date));

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            جميع الطلبات
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            متابعة وإدارة طلبات العملاء
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث باسم العميل أو رقم الطلب..."
              className="w-full min-w-0 bg-transparent text-sm outline-none sm:w-64"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2">
            <ArrowUpDown size={18} className="text-gray-400" />

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as SortOption)
              }
              className="w-full bg-transparent text-sm outline-none"
            >
              <option value="newest">الأحدث أولاً</option>
              <option value="oldest">الأقدم أولاً</option>
              <option value="highest">الأعلى مبلغاً</option>
              <option value="lowest">الأقل مبلغاً</option>
            </select>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-100 px-5 py-3">
        <p className="text-sm text-gray-500">
          عدد النتائج:{" "}
          <span className="font-bold text-gray-900">
            {filteredOrders.length}
          </span>
        </p>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
          <PackageSearch size={42} className="text-gray-300" />

          <h3 className="mt-4 font-bold text-gray-700">
            لم يتم العثور على الطلب
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            لم نعثر على طلبات تطابق عملية البحث.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-right">
            <thead className="bg-gray-50 text-sm text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">رقم الطلب</th>
                <th className="px-5 py-4 font-medium">العميل</th>
                <th className="px-5 py-4 font-medium">العنوان</th>
                <th className="px-5 py-4 font-medium">التاريخ</th>
                <th className="px-5 py-4 font-medium">الإجمالي</th>
                <th className="px-5 py-4 font-medium">الحالة</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {order.id}
                  </td>

                  <td className="px-5 py-4">
                    <div className="font-semibold text-gray-800">
                      {order.customer}
                    </div>
                    <div className="mt-1 text-xs text-gray-400">
                      {order.phone}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {order.address}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(order.created_at)}
                  </td>

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {formatCurrency(order.total)}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
