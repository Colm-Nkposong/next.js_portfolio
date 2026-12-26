"use client";

import { useState } from "react";

const factors = [
  { key: "disaster", label: "Natural disasters" },
  { key: "crime", label: "Crime" },
  { key: "health", label: "Health access" },
  { key: "cost", label: "Cost of living" },
] as const;

type Factor = (typeof factors)[number]["key"];

/* Made-up scores for the demo, not Risk Radar's results. */
const cities: ({ city: string } & Record<Factor, number>)[] = [
  { city: "Los Angeles", disaster: 82, crime: 58, health: 38, cost: 90 },
  { city: "Denver", disaster: 40, crime: 66, health: 34, cost: 68 },
  { city: "Tampa", disaster: 88, crime: 42, health: 56, cost: 50 },
];

function CompareCities() {
  const [weights, setWeights] = useState<Record<Factor, number>>({
    disaster: 5,
    crime: 5,
    health: 5,
    cost: 5,
  });
  const total = factors.reduce((sum, f) => sum + weights[f.key], 0);
  const ranked = cities
    .map((c) => ({
      city: c.city,
      score: total
        ? factors.reduce((sum, f) => sum + c[f.key] * weights[f.key], 0) / total
        : 0,
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="tool">
      <div className="tool-inputs">
        <h3>What matters most to you?</h3>
        {factors.map((f) => (
          <label key={f.key} className="slider">
            <span>
              <span>{f.label}</span>
              <span>
                {total ? Math.round((weights[f.key] / total) * 100) : 0}%
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={weights[f.key]}
              onChange={(e) =>
                setWeights({ ...weights, [f.key]: Number(e.target.value) })
              }
            />
          </label>
        ))}
      </div>
      <div className="tool-output" aria-live="polite">
        <h3>Overall risk, highest first</h3>
        {total === 0 ? (
          <p>Move at least one slider above zero to rank the cities.</p>
        ) : (
          ranked.map((r, i) => (
            <div key={r.city} className="ranked">
              <div>
                <span>{r.city}</span>
                <span>{Math.round(r.score)}</span>
              </div>
              <div className="track">
                <div
                  className={i === 0 ? "bar bar-top" : "bar"}
                  style={{ width: `${r.score.toFixed(1)}%` }}
                />
              </div>
            </div>
          ))
        )}
        <p className="note">Sample scores, not Risk Radar&apos;s results.</p>
      </div>
    </div>
  );
}

const fields = [
  { key: "users", label: "Number of users" },
  { key: "value", label: "Yearly value per user ($)" },
  { key: "run", label: "Yearly running cost per user ($)" },
  { key: "setup", label: "Setup cost ($)" },
  { key: "years", label: "Years" },
] as const;

type Field = (typeof fields)[number]["key"];

function BreakEven() {
  const [values, setValues] = useState<Record<Field, string>>({
    users: "25",
    value: "2000",
    run: "600",
    setup: "150000",
    years: "3",
  });
  const n = (key: Field) => Math.max(0, Number(values[key]) || 0);
  const gain = (n("value") - n("run")) * n("years");
  const need = gain > 0 ? Math.max(1, Math.ceil(n("setup") / gain)) : null;
  const pays = need !== null && n("users") >= need;
  const width = need === null ? 0 : Math.min(100, (n("users") / need) * 100);

  return (
    <div className="tool">
      <div className="tool-inputs">
        <h3>Your company&apos;s numbers</h3>
        {fields.map((f) => (
          <label key={f.key} className="number">
            <span>{f.label}</span>
            <input
              type="number"
              min={0}
              value={values[f.key]}
              onChange={(e) =>
                setValues({ ...values, [f.key]: e.target.value })
              }
            />
          </label>
        ))}
      </div>
      <div className="tool-output" aria-live="polite">
        <h3>Users needed to break even</h3>
        <p className="big-number">
          {need === null ? "None" : need.toLocaleString("en-US")}
        </p>
        <div className="have">
          <span>You have {n("users").toLocaleString("en-US")}</span>
          <div className="track">
            <div
              className={pays ? "bar bar-good" : "bar bar-top"}
              style={{ width: `${width.toFixed(1)}%` }}
            />
          </div>
        </div>
        <p className={pays ? "verdict verdict-good" : "verdict"}>
          {need === null
            ? "Never pays off at these numbers"
            : pays
              ? "Pays off"
              : "Does not pay off"}
        </p>
        <p className="note">
          Example numbers. Change them to match your company. Break-even users =
          setup cost divided by yearly gain per user times years.
        </p>
      </div>
    </div>
  );
}

export function TryIt() {
  const [tool, setTool] = useState<"cities" | "calc">("cities");
  return (
    <>
      <div className="row" role="group" aria-label="Choose a tool">
        <button
          type="button"
          className="chip"
          aria-pressed={tool === "cities"}
          onClick={() => setTool("cities")}
        >
          Compare cities
        </button>
        <button
          type="button"
          className="chip"
          aria-pressed={tool === "calc"}
          onClick={() => setTool("calc")}
        >
          Is this AI tool worth it?
        </button>
      </div>
      {/* Both stay mounted so switching back keeps your numbers. */}
      <div hidden={tool !== "cities"}>
        <CompareCities />
      </div>
      <div hidden={tool !== "calc"}>
        <BreakEven />
      </div>
    </>
  );
}
