const TimelineStep = ({
  step,
  order,
  isCompleted,
  isCurrent,
  isLastStep,
  icon,
  description,
}) => {
  const stepTitle =
    typeof step === "string" ? step : step?.label || "Order Step";

  const rawIconName = icon?.iconName || icon?.name || icon?.icon || "time-line";
  const cleanIconName = String(rawIconName).replace(/^ri-/, "");

  const formattedDate = order?.updatedAt
    ? new Date(order.updatedAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Waiting for update";

  const isHighlighted = Boolean(isCompleted || isCurrent);

  const badgeStyle = isCompleted
    ? {
        backgroundColor: "#16a34a",
        color: "#ffffff",
        boxShadow: "0 0 0 4px #dcfce7",
      }
    : isCurrent
      ? {
          backgroundColor: icon?.bgColor || "#2563eb",
          color: "#ffffff",
          boxShadow: "0 0 0 4px #dbeafe",
        }
      : {
          backgroundColor: "#f3f4f6",
          color: icon?.textColor || "#6b7280",
          boxShadow: "0 0 0 4px #f9fafb",
        };

  const titleStyle = {
    color: isCompleted ? "#111827" : isCurrent ? "#1d4ed8" : "#6b7280",
  };

  const descStyle = {
    color: isHighlighted ? "#374151" : "#9ca3af",
  };

  const statusBadge = isCompleted
    ? {
        text: "Completed",
        bg: "#dcfce7",
        color: "#15803d",
      }
    : isCurrent
      ? {
          text: "In Progress",
          bg: "#dbeafe",
          color: "#1d4ed8",
        }
      : {
          text: "Pending",
          bg: "#f3f4f6",
          color: "#6b7280",
        };

  return (
    <li className="relative flex-1 mb-6 sm:mb-0">
      {/* Top Row: Circle Icon + Connector Line */}
      <div className="flex items-center">
        <div
          style={badgeStyle}
          className="z-10 flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-all duration-300"
        >
          <i className={`ri-${cleanIconName} text-lg leading-none`}></i>
        </div>

        {!isLastStep && (
          <div className="hidden sm:block flex-1 h-1 mx-3 rounded-full bg-gray-200 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                isCompleted
                  ? "w-full bg-green-500"
                  : isCurrent
                    ? "w-1/2 bg-blue-500"
                    : "w-0 bg-transparent"
              }`}
            ></div>
          </div>
        )}
      </div>

      {/* Bottom Content Card */}
      <div
        style={{
          borderColor: isCurrent
            ? "#93c5fd"
            : isCompleted
              ? "#bbf7d0"
              : "#e5e7eb",
          backgroundColor: isCurrent
            ? "#eff6ff"
            : isCompleted
              ? "#ffffff"
              : "#fafafa",
        }}
        className="mt-4 mr-0 sm:mr-4 p-4 rounded-xl border transition-all duration-200"
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h3
            style={titleStyle}
            className="font-semibold text-base leading-snug"
          >
            {stepTitle}
          </h3>
          <span
            style={{
              backgroundColor: statusBadge.bg,
              color: statusBadge.color,
            }}
            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full shrink-0"
          >
            {statusBadge.text}
          </span>
        </div>

        <time className="flex items-center gap-1 text-xs text-gray-400 mb-2">
          <i className="ri-time-line leading-none"></i>
          <span>{formattedDate}</span>
        </time>

        <p style={descStyle} className="text-xs sm:text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </li>
  );
};

export default TimelineStep;
