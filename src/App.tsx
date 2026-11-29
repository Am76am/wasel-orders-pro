import { useEffect, useState } from "react";
import { Package, Truck, CheckCircle2, Wallet, LoaderCircle, RefreshCw, TriangleAlert } from "lucide-react";
import Header from "./component/header";
import StatCard from "./component/statCard";
import OrdersTable from "./component/ordersTable";
import orderDataUrl from "./data/orders.json?url";
import type { Order } from "./types/order";


function App() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadOrders() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(orderDataUrl, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`تعذر تحميل الطلبات (${response.status})`);
        }

        const data = await response.json() as { orders?: Order[] };

        if (!Array.isArray(data.orders)) {
          throw new Error("بيانات الطلبات غير صالحة");
        }

        setOrders(data.orders);
      } catch (loadError) {
        if (loadError instanceof DOMException && loadError.name === "AbortError") {
          return;
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : "حدث خطأ غير متوقع أثناء تحميل الطلبات"
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadOrders();

    return () => controller.abort();
  }, [retryCount]);

  const retryLoading = () => setRetryCount((count) => count + 1);

  const newOrders = orders.filter(
    (order) => order.status === "new"
  ).length;

  const onTheWayOrders = orders.filter(
    (order) => order.status === "on_the_way"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered"
  ).length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.total, 0
  );

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("ar-YE").format(amount) + " ر.ي";

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      <Header />

      {isLoading ? (
        <main
          className="flex min-h-[70vh] items-center justify-center px-4"
          role="status"
          aria-live="polite"
        >
          <div className="text-center">
            <LoaderCircle
              size={44}
              className="mx-auto animate-spin text-blue-600"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-lg font-bold text-gray-800">
              جارٍ تحميل الطلبات...
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              يرجى الانتظار قليلاً
            </p>
          </div>
        </main>
      ) : error ? (
        <main
          className="flex min-h-[70vh] items-center justify-center px-4"
          role="alert"
        >
          <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <TriangleAlert size={28} aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-gray-900">
              تعذّر تحميل الطلبات
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              {error}
            </p>
            <button
              type="button"
              onClick={retryLoading}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              <RefreshCw size={18} aria-hidden="true" />
              إعادة المحاولة
            </button>
          </div>
        </main>
      ) : (
        <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
          {/* عنوان الصفحة */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              لوحة التحكم
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              نظرة عامة على طلبات التوصيل وأداء العمليات.
            </p>
          </section>

          {/* بطاقات الإحصائيات */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="إجمالي الطلبات"
              value={orders.length}
              icon={<Package size={24} />}
              color="bg-blue-100 text-blue-600"
            />

            <StatCard
              title="الطلبات الجديدة"
              value={newOrders}
              icon={<Package size={24} />}
              color="bg-indigo-100 text-indigo-600"
            />

            <StatCard
              title="الطلبات في الطريق"
              value={onTheWayOrders}
              icon={<Truck size={24} />}
              color="bg-amber-100 text-amber-600"
            />

            <StatCard
              title="الطلبات التي تم توصيلها"
              value={deliveredOrders}
              icon={<CheckCircle2 size={24} />}
              color="bg-green-100 text-green-600"
            />
          </section>

          {/* إجمالي قيمة الطلبات */}
          <section className="rounded-2xl bg-blue-600 p-6 text-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-blue-100">
                  إجمالي قيمة الطلبات
                </p>

                <h3 className="mt-3 text-3xl font-bold">
                  {formatCurrency(totalRevenue)}
                </h3>

                <p className="mt-2 text-sm text-blue-100">
                  مجموع قيمة جميع الطلبات المسجلة
                </p>
              </div>

              <div className="rounded-2xl bg-white/15 p-4">
                <Wallet size={32} />
              </div>
            </div>
          </section>

          {/* جدول الطلبات */}
          <OrdersTable orders={orders} />

          {/* تذييل الصفحة */}
          <footer className="pb-4 text-center text-xs text-gray-400">
            © 2026 وصّل - نظام إدارة طلبات التوصيل
          </footer>
        </main>
      )}
    </div>
  );
  
}
export default App;