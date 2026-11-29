import type { OrderStatus } from "../types/order";

interface StatusBadgeProps {
  status: OrderStatus;
}

const statusConfig = {
  new: {
    label: "جديد",
    className: "bg-blue-100 text-blue-700",
  },
  on_the_way: {
    label: "في الطريق",
    className: "bg-amber-100 text-amber-700",
  },
  delivered: {
    label: "تم التوصيل",
    className: "bg-green-100 text-green-700",
  },
} satisfies Record<OrderStatus, { label: string; className: string }>;

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}