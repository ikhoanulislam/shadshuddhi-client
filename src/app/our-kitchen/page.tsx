import Kitchen from "@/components/home/Kitchen";
import FoodScience from "@/components/home/FoodScience";
import Journey from "@/components/home/Journey";

export default function Page() {
  return (
    <main className="ss-dedicated-page">
      <Kitchen />
      <FoodScience />
      <Journey />
    </main>
  );
}