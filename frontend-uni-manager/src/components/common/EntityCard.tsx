import React from "react";

type EntityCardProps = {
  title: string;
  subtitle?: string;
  badge?: string | number;
  actions?: React.ReactNode;
};

export default function EntityCard({
  title,
  subtitle,
  badge,
  actions,
}: EntityCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-gray-950">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-start gap-3">
          {badge !== undefined && (
            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
              {badge}
            </span>
          )}
          {actions}
        </div>
      </div>
    </div>
  );
}
