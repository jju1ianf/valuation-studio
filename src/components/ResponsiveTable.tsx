import React from 'react';
import type { DataTable } from '../types';

interface ResponsiveTableProps {
  table: DataTable;
  highlightLastRow?: boolean;
  reflowMobile?: boolean;
}

export const ResponsiveTable: React.FC<ResponsiveTableProps> = ({
  table,
  highlightLastRow = false,
  reflowMobile = true,
}) => {
  return (
    <div className="table-wrap">
      <div className="table-caption">{table.caption}</div>
      <table
        className={`data-table${reflowMobile ? ' reflow-mobile' : ''}`}
        aria-label={table.caption}
      >
        <thead>
          <tr>
            {table.headers.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => {
            const isTotal = highlightLastRow && rIdx === table.rows.length - 1;
            return (
              <tr key={rIdx} className={isTotal ? 'row-total' : undefined}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} data-label={table.headers[cIdx] || ''}>
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      {table.footnote && <div className="table-footnote">{table.footnote}</div>}
    </div>
  );
};
