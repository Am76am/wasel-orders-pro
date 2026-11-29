import type { ReactNode } from "react";


interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    color: string;
}

export default function StatCard ({
    title,
    value,
    icon,
    color,

}: StatCardProps) {
     return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}