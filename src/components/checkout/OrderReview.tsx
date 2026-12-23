import { CheckCircle2, Info } from "lucide-react";

export default function OrderReview({
  packName,
  quantity,
  totalPouches,
  onEdit,
}: {
  packName: string;
  quantity: number;
  totalPouches: number;
  onEdit: () => void;
}) {
  return (
    <div
      role="status"
      className="mt-6 rounded-2xl border border-[#D5E8C1] bg-[#EFF9E5] p-5"
    >
      <CheckCircle2
        size={36}
        className="mb-4 text-[#42632C]"
      />

      <h3 className="text-xl font-bold">
        ডেমো অর্ডার পর্যালোচনা
      </h3>

      <div className="mt-4 space-y-2 text-sm">
        <p>Product: Energy Snack</p>
        <p>Pack: {packName}</p>
        <p>Quantity: {quantity}</p>
        <p>Total packages: {totalPouches}</p>
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-neutral-600">
        <Info size={18} className="shrink-0" />
        <p>
          এটি একটি Checkout Preview। কোনো বাস্তব অর্ডার
          জমা হয়নি এবং কোনো টাকা পরিশোধ করতে হবে না।
        </p>
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="mt-4 w-full rounded-xl border border-black px-4 py-3 text-sm font-semibold hover:bg-white"
      >
        Edit Information
      </button>
    </div>
  );
}
