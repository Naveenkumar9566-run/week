"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  from: string;
  to: string;
  onChange: (field: "from" | "to", value: string) => void;
  onDelete: () => void;
}

export default function TimeRangeRow({ from, to, onChange, onDelete }: Props) {
  return (
    <div className="flex items-center gap-3">
      <Input
        type="time"
        value={from}
        onChange={(e) => onChange("from", e.target.value)}
        className="w-40"
      />

      <span>to</span>

      <Input
        type="time"
        value={to}
        onChange={(e) => onChange("to", e.target.value)}
        className="w-40"
      />

      <Button variant="destructive" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}
