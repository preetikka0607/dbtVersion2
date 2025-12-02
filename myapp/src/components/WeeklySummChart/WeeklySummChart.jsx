import "..//.//..//..//src/chartSetup.js";
import { Bar } from "react-chartjs-2";

const WeeklySummChart = ({ data }) => {
  const labels = data.map(item => item.week);
  const values = data.map(item => item.totalPoints);

  return (
    <div>

      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "Points",
              data: values,
              backgroundColor: "#2c9089",
              borderRadius: 8,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
          scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } },
          },
        }}
      />
    </div>
  );
};

export default WeeklySummChart;
