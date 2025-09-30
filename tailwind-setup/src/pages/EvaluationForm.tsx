import { useState } from "react";
import Layout from "../components/Layout";

type ObjectiveItem = {
  text: string;
  target: string;
  achievement: string;
  comment: string;
};

type Evaluation = {
  perspective: string;
  objectives: ObjectiveItem[];
};

type Schedule = {
  year: string;
  month: string;
  week: string;
};

export default function EvaluationForm() {
  const perspectives = [
    "Financial",
    "Customer",
    "Internal Process",
    "Learning & Growth",
  ];

  const initialEvaluations: Evaluation[] = perspectives.map((p) => ({
    perspective: p,
    objectives:
      p === "Financial"
        ? [
            {
              text: "To make appropriate use of the resources provided for the job.",
              target: "",
              achievement: "",
              comment: "",
            },
            {
              text: "Reduce budget utilization by 10%.",
              target: "",
              achievement: "",
              comment: "",
            },
          ]
        : [
            {
              text: "",
              target: "",
              achievement: "",
              comment: "",
            },
          ],
  }));

  const [evaluations, setEvaluations] = useState<Evaluation[]>(initialEvaluations);
  const [schedule, setSchedule] = useState<Schedule>({ year: "", month: "", week: "" });

  const handleScheduleChange = (field: keyof Schedule, value: string) => {
    setSchedule({ ...schedule, [field]: value });
  };

  const handleObjectiveChange = (
    perspectiveIndex: number,
    objectiveIndex: number,
    field: keyof ObjectiveItem,
    value: string
  ) => {
    const newEvals = [...evaluations];
    newEvals[perspectiveIndex].objectives[objectiveIndex][field] = value;
    setEvaluations(newEvals);
  };

  const addObjective = (perspectiveIndex: number) => {
    const newEvals = [...evaluations];
    newEvals[perspectiveIndex].objectives.push({
      text: "",
      target: "",
      achievement: "",
      comment: "",
    });
    setEvaluations(newEvals);
  };

  const getWeeksForMonth = (year: string, month: string) => {
    if (!year || !month) return [];
    const monthIndex = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ].indexOf(month);
    const lastDay = new Date(parseInt(year), monthIndex + 1, 0).getDate();
    return [`Week 1 (1–7)`, `Week 2 (8–14)`, `Week 3 (15–21)`, `Week 4 (22–${lastDay})`];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Data:", { schedule, evaluations });
    alert("Your self-evaluation has been submitted!");
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Employee Evaluation</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded shadow">
        {/* Schedule Section */}
        <div className="border p-4 rounded mb-6 bg-gray-50">
          <h2 className="text-lg font-semibold mb-3">Evaluation Schedule</h2>
          <div className="flex flex-col space-y-4">
            {/* Year */}
            <div>
              <label className="block font-medium">Year</label>
              <select
                value={schedule.year}
                onChange={(e) => handleScheduleChange("year", e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option value="">Select Year</option>
                {Array.from({ length: 10 }, (_, i) => {
                  const year = new Date().getFullYear() + i;
                  return (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Month */}
            <div>
              <label className="block font-medium">Month</label>
              <select
                value={schedule.month}
                onChange={(e) => handleScheduleChange("month", e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option value="">Select Month</option>
                {[
                  "January",
                  "February",
                  "March",
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                ].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Week */}
            <div>
              <label className="block font-medium">Week</label>
              <select
                value={schedule.week}
                onChange={(e) => handleScheduleChange("week", e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option value="">Select Week</option>
                {getWeeksForMonth(schedule.year, schedule.month).map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Perspectives */}
        {evaluations.map((evalData, pIndex) => (
          <div key={evalData.perspective} className="border p-4 rounded mb-4">
            <h2 className="text-lg font-semibold mb-3">{evalData.perspective} Perspective</h2>

            {/* Display Financial objectives as bullets above inputs */}
            {evalData.perspective === "Financial" && (
              <div className="mb-3">
                <p className="font-medium mb-1">Suggested Objectives:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {evalData.objectives.map((obj, oIndex) => (
                    <li key={oIndex}>{obj.text}</li>
                  ))}
                </ul>
              </div>
            )}

            {evalData.objectives.map((obj, oIndex) => (
              <div
                key={oIndex}
                className="border p-3 mb-3 rounded bg-gray-50 space-y-2"
              >
                <label className="block font-medium">Objective</label>
                <input
                  type="text"
                  value={obj.text}
                  onChange={(e) =>
                    handleObjectiveChange(pIndex, oIndex, "text", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Enter objective"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-medium">Target (%)</label>
                    <input
                      type="number"
                      value={obj.target}
                      onChange={(e) =>
                        handleObjectiveChange(pIndex, oIndex, "target", e.target.value)
                      }
                      className="w-full border p-2 rounded"
                      placeholder="Target"
                    />
                  </div>

                  <div>
                    <label className="block font-medium">Achievement (%)</label>
                    <input
                      type="number"
                      value={obj.achievement}
                      onChange={(e) =>
                        handleObjectiveChange(pIndex, oIndex, "achievement", e.target.value)
                      }
                      className="w-full border p-2 rounded"
                      placeholder="Achievement"
                    />
                  </div>

                  <div>
                    <label className="block font-medium">Comment</label>
                    <input
                      type="text"
                      value={obj.comment}
                      onChange={(e) =>
                        handleObjectiveChange(pIndex, oIndex, "comment", e.target.value)
                      }
                      className="w-full border p-2 rounded"
                      placeholder="Comment"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addObjective(pIndex)}
              className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
            >
              + Add Objective
            </button>
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Submit Evaluation
        </button>
      </form>
    </Layout>
  );
}
