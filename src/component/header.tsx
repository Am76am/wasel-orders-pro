import { Package, Bell } from "lucide-react";

export default function Header() {
    return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-5">
      <div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <Package size={22} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            وصّل
          </h1>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          نظام إدارة ومتابعة طلبات التوصيل
        </p>
      </div>

      <button
        className="rounded-xl border border-gray-200 p-3 text-gray-600 hover:bg-gray-50"
        aria-label="الإشعارات"
      >
        <Bell size={20} />
      </button>
    </header>
  );
}