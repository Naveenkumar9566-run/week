"use client";

import  { useState } from "react";
import { Button } from "@/components/ui/button";
import DayAvailability, { TimeRange } from "@/components/avilability/DayAvailability";

const days = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday",
];

export default function WeeklyAvailability() {
  const [availability, setAvailability] = useState(
    days.map((day) => ({ day, enabled: false, ranges: [] as TimeRange[] }))
  );

  const toggleDay = (index: number) => {
    const updated = [...availability];
    updated[index].enabled = !updated[index].enabled;

    // clear ranges if disabled
    if (!updated[index].enabled) updated[index].ranges = [];

    setAvailability(updated);
  };

  const addRange = (dayIndex: number) => {
    const updated = [...availability];
    updated[dayIndex].ranges.push({ from: "", to: "" });
    setAvailability(updated);
  };

  const updateRange = (
    dayIndex: number,
    rangeIndex: number,
    field: "from" | "to",
    value: string
  ) => {
    const updated = [...availability];
    updated[dayIndex].ranges[rangeIndex][field] = value;
    setAvailability(updated);
  };

  const removeRange = (dayIndex: number, rangeIndex: number) => {
    const updated = [...availability];
    updated[dayIndex].ranges.splice(rangeIndex, 1);
    setAvailability(updated);
  };

  const saveAvailability = () => {
    console.log("Saved Availability:", availability);
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-10 space-y-6">
      <h2 className="text-xl font-bold">Default Weekly Availability</h2>

      {availability.map((dayData, index) => (
        <DayAvailability
          key={dayData.day}
          day={dayData.day}
          enabled={dayData.enabled}
          ranges={dayData.ranges}
          onToggle={() => toggleDay(index)}
          onAddRange={() => addRange(index)}
          onUpdateRange={(rangeIndex, field, value) =>
            updateRange(index, rangeIndex, field, value)
          }
          onRemoveRange={(rangeIndex) => removeRange(index, rangeIndex)}
        />
      ))}

      <Button onClick={saveAvailability}>Save Default Availability</Button>
    </div>
  );
}
