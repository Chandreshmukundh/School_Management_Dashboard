import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useAppSelector } from "../store/hooks";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// counts occurrences of each unique value in an array
function tally(items: string[]) {
  const counts: Record<string, number> = {};
  for (const item of items) {
    counts[item] = (counts[item] ?? 0) + 1;
  }
  return counts;
}

const BAR_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
} as const;

export default function Dashboard() {
  const students = useAppSelector((s) => s.students);
  const teachers = useAppSelector((s) => s.teachers);

  const byClass = tally(students.map((s) => `Class ${s.className}`));
  const bySubject = tally(teachers.map((t) => t.subject));

  return (
    <div>
      <section className="summary-grid">
        <div className="summary-card">
          <span>Students</span>
          <strong>{students.length}</strong>
        </div>
        <div className="summary-card">
          <span>Teachers</span>
          <strong>{teachers.length}</strong>
        </div>
        <div className="summary-card">
          <span>Classes</span>
          <strong>{Object.keys(byClass).length}</strong>
        </div>
        <div className="summary-card">
          <span>Subjects</span>
          <strong>{Object.keys(bySubject).length}</strong>
        </div>
      </section>

      <section className="chart-grid">
        <div className="panel">
          <h2>Students by class</h2>
          <div className="chart">
            <Bar
              data={{
                labels: Object.keys(byClass),
                datasets: [
                  {
                    label: "Students",
                    data: Object.values(byClass),
                    backgroundColor: "#2563eb",
                    borderRadius: 4,
                  },
                ],
              }}
              options={BAR_OPTIONS}
            />
          </div>
        </div>

        <div className="panel">
          <h2>Teachers by subject</h2>
          <div className="chart">
            <Bar
              data={{
                labels: Object.keys(bySubject),
                datasets: [
                  {
                    label: "Teachers",
                    data: Object.values(bySubject),
                    backgroundColor: "#6b7280",
                    borderRadius: 2,
                  },
                ],
              }}
              options={{
                ...BAR_OPTIONS,
                scales: {
                  ...BAR_OPTIONS.scales,
                  x: { ticks: { font: { size: 10 }, autoSkip: false } },
                  y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1, font: { size: 10 } },
                  },
                },
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
