import { useTranslation } from "react-i18next";

const StepBar = ({ steps = [], current = 0, completed = -1, className = "" }) => {
  const { t } = useTranslation('signUpForm');
  const N = steps.length;
  const segCount = Math.max(N - 1, 0);

  const CLR_FILLED = "#d1d5db";
  const CLR_ACTIVE = "#CEFF66";
  const CLR_TODO = "#50b8d2";

  const segColor = (i) => {
    if (i < current) return CLR_FILLED;
    if (i === current) return CLR_ACTIVE;
    return CLR_TODO;
  };

  return (
    <div
      className={className}
      role="navigation"
      aria-label={t("stepbar.aria.label")}
    >
      {/* Step labels */}
      <div
        className="grid mb-2"
        style={{ gridTemplateColumns: `repeat(${N},1fr)` }}
      >
        {steps.map((s, i) => (
          <div
            key={s.key}
            className="text-sm font-medium text-center font-century-bold text-primary"
            aria-current={i === current ? "step" : undefined}
          >
            {t(`stepbar.steps.${s.key}`)}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="relative">
        <div className="flex items-center">
          <div
            className="w-2 h-2 rounded-l-full"
            style={{ background: segCount ? segColor(0) : CLR_TODO }}
          />
          {Array.from({ length: segCount }).map((_, i) => (
            <div
              key={`seg-${i}`}
              className="flex-1 h-2"
              style={{ background: segColor(i) }}
            />
          ))}
          <div
            className="w-2 h-2 rounded-r-full"
            style={{
              background: segCount ? segColor(segCount - 1) : CLR_TODO,
            }}
          />
        </div>

        {/* Step nodes */}
        <div
          className="absolute inset-0 flex items-center justify-between"
          style={{ pointerEvents: "none" }}
        >
          {steps.map((s, i) => {
            let ring = CLR_TODO,
              bg = CLR_TODO;
            if (i <= completed) {
              ring = CLR_FILLED;
              bg = CLR_FILLED;
            }
            if (i === current && i > completed) {
              ring = CLR_ACTIVE;
              bg = CLR_ACTIVE;
            }
            return (
              <div
                key={`node-${s.key}`}
                className="w-4 h-4 rounded-full shadow-sm"
                style={{ backgroundColor: bg, boxShadow: `0 0 0 4px ${ring}` }}
                role="img"
                aria-label={t("stepbar.aria.stepStatus", {
                  step: t(`stepbar.steps.${s.key}`),
                  status:
                    i < current
                      ? t("stepbar.aria.completed")
                      : i === current
                        ? t("stepbar.aria.active")
                        : t("stepbar.aria.upcoming"),
                })}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepBar;
