import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

// ১. ডামি ডেটা (মাস আর বিক্রির পরিমাণ)
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const sales = [4200, 3100, 5600, 4800, 6900, 5200, 3800, 6100, 7400, 6300, 8800, 7100];

export default function VendorSalesBarChart() {
  // ২. চার্ট আঁকার জায়গা (canvas) ধরে রাখার জন্য
  const canvasRef = useRef(null);

  useEffect(() => {
    // ৩. চার্ট তৈরি
    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: months,
        datasets: [
          {
            label: "Sales ($)",
            data: sales,
            backgroundColor: "#2563eb",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    // ৪. পেজ থেকে চলে গেলে চার্ট মুছে ফেলা (না দিলে এরর আসে)
    return () => chart.destroy();
  }, []);

  // ৫. পেজের ডিজাইন
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold text-gray-900">Monthly Sales</h1>
        <p className="mb-6 text-gray-500">Sales for each month of the year</p>

        <div className="h-96">
          <canvas ref={canvasRef} />
        </div>
      </div>
    </div>
  );
}