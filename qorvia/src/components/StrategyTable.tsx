"use client";

import { useState } from "react";

export interface StrategyRow {
  emailNum: number;
  angle: string;
  hook: string;
  cta: string;
}

interface StrategyTableProps {
  rows: StrategyRow[];
  onChange: (rows: StrategyRow[]) => void;
}

export default function StrategyTable({ rows, onChange }: StrategyTableProps) {
  const [editingCell, setEditingCell] = useState<{ row: number; col: keyof StrategyRow } | null>(null);

  const updateCell = (idx: number, col: keyof StrategyRow, value: string) => {
    const updated = rows.map((r, i) =>
      i === idx ? { ...r, [col]: value } : r
    );
    onChange(updated);
  };

  return (
    <div className="overflow-x-auto rounded-xl border" style={{ borderColor: "#1A2744" }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: "#0A1628", borderBottom: "1px solid #1A2744" }}>
            <th className="px-4 py-3 text-left font-medium" style={{ color: "#475569", width: 80 }}>
              Email #
            </th>
            <th className="px-4 py-3 text-left font-medium" style={{ color: "#475569" }}>
              Psychological Angle
            </th>
            <th className="px-4 py-3 text-left font-medium" style={{ color: "#475569" }}>
              Hook
            </th>
            <th className="px-4 py-3 text-left font-medium" style={{ color: "#475569" }}>
              CTA
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={row.emailNum}
              className="transition-colors"
              style={{
                borderBottom: idx < rows.length - 1 ? "1px solid #1A2744" : "none",
                background: idx % 2 === 0 ? "#050A18" : "rgba(10,22,40,0.5)",
              }}
            >
              <td className="px-4 py-3">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold"
                  style={{ background: "rgba(37,99,235,0.2)", color: "#60A5FA" }}
                >
                  {row.emailNum}
                </span>
              </td>
              <td className="px-4 py-3">
                <EditableCell
                  value={row.angle}
                  isEditing={editingCell?.row === idx && editingCell?.col === "angle"}
                  onEdit={() => setEditingCell({ row: idx, col: "angle" })}
                  onBlur={() => setEditingCell(null)}
                  onChange={(v) => updateCell(idx, "angle", v)}
                />
              </td>
              <td className="px-4 py-3">
                <EditableCell
                  value={row.hook}
                  isEditing={editingCell?.row === idx && editingCell?.col === "hook"}
                  onEdit={() => setEditingCell({ row: idx, col: "hook" })}
                  onBlur={() => setEditingCell(null)}
                  onChange={(v) => updateCell(idx, "hook", v)}
                />
              </td>
              <td className="px-4 py-3">
                <EditableCell
                  value={row.cta}
                  isEditing={editingCell?.row === idx && editingCell?.col === "cta"}
                  onEdit={() => setEditingCell({ row: idx, col: "cta" })}
                  onBlur={() => setEditingCell(null)}
                  onChange={(v) => updateCell(idx, "cta", v)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface EditableCellProps {
  value: string;
  isEditing: boolean;
  onEdit: () => void;
  onBlur: () => void;
  onChange: (v: string) => void;
}

function EditableCell({ value, isEditing, onEdit, onBlur, onChange }: EditableCellProps) {
  if (isEditing) {
    return (
      <input
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="w-full px-2 py-1 rounded-md text-sm input-dark"
        style={{
          background: "#0A1628",
          border: "1px solid #2563EB",
          color: "#F8FAFC",
          outline: "none",
          boxShadow: "0 0 0 2px rgba(37,99,235,0.2)",
        }}
      />
    );
  }
  return (
    <button
      type="button"
      onClick={onEdit}
      className="w-full text-left rounded-md px-2 py-1 transition-colors hover:bg-[#1A2744] group"
      title="Click to edit"
    >
      <span style={{ color: "#F8FAFC" }}>{value}</span>
      <span className="ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity text-xs" style={{ color: "#475569" }}>
        ✏️
      </span>
    </button>
  );
}
