"use client";

import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TimeRangeRow from "./TimeRangeRow";

export interface TimeRange {
  from: string;
  to: string;
}

interface Props {
  day: string;
  enabled: boolean;
  ranges: TimeRange[];
  onToggle: () => void;
  onAddRange: () => void;
  onUpdateRange: (rangeIndex: number, field: "from" | "to", value: string) => void;
  onRemoveRange: (rangeIndex: number) => void;
}

export default function DayAvailability({
  day,
  enabled,
  ranges,
  onToggle,
  onAddRange,
  onUpdateRange,
  onRemoveRange,
}: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>{day}</CardTitle>
        <Switch checked={enabled} onCheckedChange={onToggle} />
      </CardHeader>

      {enabled && (
        <CardContent className="space-y-4">
          {ranges.map((r, i) => (
            <TimeRangeRow
              key={i}
              from={r.from}
              to={r.to}
              onChange={(field, value) => onUpdateRange(i, field, value)}
              onDelete={() => onRemoveRange(i)}
            />
          ))}

          <Button onClick={onAddRange}>+ Add Time Range</Button>
        </CardContent>
      )}
    </Card>
  );
}
