import React from 'react';
import type { ChartSpec } from '../types';

interface RuledChartProps {
  spec: ChartSpec;
}

export const RuledChart: React.FC<RuledChartProps> = ({ spec }) => {
  const maxVal = Math.max(...spec.data.map((d) => Math.abs(d.value)), 1);

  return (
    <figure className="chart-box" aria-label={spec.title}>
      <figcaption className="chart-title">{spec.title}</figcaption>
      <div className="chart-rows">
        {spec.data.map((d, idx) => {
          const pct = Math.min(100, Math.max(4, (Math.abs(d.value) / maxVal) * 100));
          return (
            <div key={idx} className="chart-row">
              <div className="chart-row-head">
                <span>
                  {d.label}
                  {d.note ? <span className="muted"> — {d.note}</span> : null}
                </span>
                <strong className="mono">{d.displayValue}</strong>
              </div>
              <div className="chart-track" aria-hidden="true">
                <div className="chart-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="chart-text-equiv">
        <strong className="mono">Text equivalent:</strong> {spec.textEquivalent}
      </p>
    </figure>
  );
};
