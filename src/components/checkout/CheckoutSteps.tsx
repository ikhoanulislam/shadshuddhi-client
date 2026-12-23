import { Check } from "lucide-react";

export default function CheckoutSteps({
  step,
}: {
  step: number;
}) {
  const steps = ["Delivery", "Review", "Preview"];

  return (
    <div
      aria-label="Checkout progress"
      className="mx-auto grid max-w-xl grid-cols-3 items-start gap-2 sm:gap-4"
    >
      {steps.map((label, index) => (
        <div
          key={label}
          className="relative min-w-0"
        >
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-2">
            <span
              aria-current={step === index + 1 ? "step" : undefined}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                step >= index + 1
                  ? "bg-[#B7F56B] text-black"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {step > index + 1
                ? <Check size={16} />
                : index + 1}
            </span>

            <span className="text-xs font-medium sm:text-sm">
              {label}
            </span>
          </div>

          {index < steps.length - 1 && (
            <span className="absolute left-[calc(100%-8px)] top-4 hidden h-px w-4 bg-neutral-300 sm:block" />
          )}
        </div>
      ))}
    </div>
  );
}
