import React, { useMemo, useState } from 'react';
import type { AppState, CompanyModel, ModelInputKey, TrackedInput } from '../types';
import {
  createBlankUserCompany,
  evaluateCompanyModel,
  exportModelToCsv,
} from '../engine/modelEngine';
import { ResponsiveTable } from './ResponsiveTable';
import { RuledChart } from './RuledChart';

interface ModelViewProps {
  state: AppState;
  onSelectCompany: (companyId: string) => void;
  onCreateCompany: (company: CompanyModel) => void;
  onUpdateCompany: (company: CompanyModel) => void;
}

type ModelSection = 'overview' | 'inputs' | 'bridge' | 'peers' | 'memo';

const fmtMoney = (n: number, dec = 1) =>
  `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  })}m`;

const fmtPerShare = (n: number) =>
  `${n < 0 ? '−' : ''}$${Math.abs(n).toFixed(2)}`;

const fmtPct = (n: number, dec = 1) => `${(n * 100).toFixed(dec)}%`;

export const ModelView: React.FC<ModelViewProps> = ({
  state,
  onSelectCompany,
  onCreateCompany,
  onUpdateCompany,
}) => {
  const [section, setSection] = useState<ModelSection>('bridge');
  const [showNewCompanyForm, setShowNewCompanyForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTicker, setNewTicker] = useState('');
  const [newSector, setNewSector] = useState('');
  const [editingKey, setEditingKey] = useState<ModelInputKey | null>(null);
  const [editDraftVal, setEditDraftVal] = useState('');
  const [editDraftSource, setEditDraftSource] = useState('');
  const [editDraftRationale, setEditDraftRationale] = useState('');
  const [editDraftNote, setEditDraftNote] = useState('');
  const [inputGroupFilter, setInputGroupFilter] = useState<TrackedInput['group'] | 'all'>('all');

  const company =
    state.companies[state.activeCompanyId] || state.companies['sample-northstar'];
  const out = useMemo(() => evaluateCompanyModel(company), [company]);

  const startEditInput = (inp: TrackedInput) => {
    setEditingKey(inp.key);
    setEditDraftVal(String(inp.value));
    setEditDraftSource(inp.source);
    setEditDraftRationale(inp.rationale);
    setEditDraftNote('');
  };

  const commitInputEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingKey) return;
    const parsed = Number(editDraftVal);
    if (!Number.isFinite(parsed)) return;
    const prev = company.inputs[editingKey];
    const now = new Date().toISOString().slice(0, 10);
    const updatedInput: TrackedInput = {
      ...prev,
      value: parsed,
      source: editDraftSource.trim() || prev.source,
      rationale: editDraftRationale.trim() || prev.rationale,
      updatedAt: now,
      history: [
        ...prev.history,
        {
          value: parsed,
          timestamp: now,
          note: editDraftNote.trim() || `Updated from ${prev.value} to ${parsed}`,
        },
      ],
    };
    onUpdateCompany({
      ...company,
      inputs: {
        ...company.inputs,
        [editingKey]: updatedInput,
      },
    });
    setEditingKey(null);
  };

  const handleQuickNumberChange = (key: ModelInputKey, rawVal: string) => {
    const parsed = Number(rawVal);
    if (!Number.isFinite(parsed)) return;
    const prev = company.inputs[key];
    const now = new Date().toISOString().slice(0, 10);
    onUpdateCompany({
      ...company,
      inputs: {
        ...company.inputs,
        [key]: {
          ...prev,
          value: parsed,
          updatedAt: now,
          history: [
            ...prev.history,
            { value: parsed, timestamp: now, note: `Inline edit from ${prev.value}` },
          ],
        },
      },
    });
  };

  const handleTogglePeer = (peerId: string) => {
    onUpdateCompany({
      ...company,
      peers: company.peers.map((p) =>
        p.id === peerId ? { ...p, included: !p.included } : p
      ),
    });
  };

  const handleExportCsv = () => {
    const csv = exportModelToCsv(company, out);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${company.ticker.toLowerCase()}-valuation-model-${company.asOfDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateUserCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = createBlankUserCompany(newName, newTicker, newSector);
    onCreateCompany(created);
    setNewName('');
    setNewTicker('');
    setNewSector('');
    setShowNewCompanyForm(false);
  };

  const groupedInputs = Object.values(company.inputs).filter(
    (inp) => inputGroupFilter === 'all' || inp.group === inputGroupFilter
  );

  return (
    <div className="page-narrow">
      <div className="eyebrow">Running Course Company Model</div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div>
          <h1 className="page-title">
            {company.name} ({company.ticker})
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
            <span className={`status-tag ${company.isSample ? 'warn' : 'ready'}`}>
              {company.isSample ? 'Synthetic Sample Company' : 'My Company Model'}
            </span>
            <span className="status-tag">As of {company.asOfDate}</span>
            <span className="status-tag">{company.currency}</span>
          </div>
        </div>

        <div className="btn-row">
          <select
            aria-label="Select company model"
            data-testid="company-switcher"
            className="select-input mono"
            style={{ flex: '1 1 200px', maxWidth: '100%' }}
            value={company.id}
            onChange={(e) => onSelectCompany(e.target.value)}
          >
            {Object.values(state.companies).map((co) => (
              <option key={co.id} value={co.id}>
                {co.ticker} — {co.name} {co.isSample ? '(Sample)' : '(Mine)'}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-quiet"
            data-testid="new-company-btn"
            onClick={() => setShowNewCompanyForm((p) => !p)}
          >
            + My Company
          </button>
          <button
            type="button"
            className="btn"
            data-testid="export-model-csv-btn"
            onClick={handleExportCsv}
          >
            Export CSV
          </button>
        </div>
      </div>

      {showNewCompanyForm && (
        <form
          onSubmit={handleCreateUserCompany}
          className="ruled-panel accent-left"
          style={{ marginBottom: '16px' }}
        >
          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--steel)', marginBottom: '8px' }}>
            ADD YOUR OWN COMPANY (KEPT SEPARATE FROM SAMPLE &amp; PRESERVES ALL STUDY HISTORY)
          </div>
          <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
            <div className="field-stack">
              <label htmlFor="new-co-name" className="field-label">Company Name</label>
              <input
                id="new-co-name"
                data-testid="new-co-name"
                className="text-input"
                placeholder="e.g., Parker-Hannifin"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
            </div>
            <div className="field-stack">
              <label htmlFor="new-co-ticker" className="field-label">Ticker</label>
              <input
                id="new-co-ticker"
                data-testid="new-co-ticker"
                className="text-input mono"
                placeholder="e.g., PH"
                value={newTicker}
                onChange={(e) => setNewTicker(e.target.value)}
              />
            </div>
            <div className="field-stack">
              <label htmlFor="new-co-sector" className="field-label">Sector</label>
              <input
                id="new-co-sector"
                className="text-input"
                placeholder="e.g., Industrial Motion"
                value={newSector}
                onChange={(e) => setNewSector(e.target.value)}
              />
            </div>
          </div>
          <div className="btn-row" style={{ marginTop: '12px' }}>
            <button type="submit" className="btn btn-primary" data-testid="create-company-submit">
              Create &amp; Switch
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setShowNewCompanyForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* LIVE HEADLINE VALUATION STRIP */}
      <div className="ruled-strip" data-testid="model-headline-strip">
        <div className="ruled-metric">
          <span className="ruled-metric-label">Week 9 Intrinsic Value</span>
          <span className="ruled-metric-val" data-testid="model-fcff-per-share">
            {out.valid ? fmtPerShare(out.fcffValuePerShare) : 'Invalid'}
          </span>
          <span className="ruled-metric-sub">
            vs. {fmtPerShare(company.inputs.currentSharePrice.value)} market (
            {out.marketGapPct >= 0 ? '+' : ''}
            {fmtPct(out.marketGapPct)})
          </span>
        </div>
        <div className="ruled-metric">
          <span className="ruled-metric-label">Week 8 Equity DCF</span>
          <span className="ruled-metric-val" data-testid="model-fcfe-per-share">
            {fmtPerShare(out.fcfeValuePerShare)}
          </span>
          <span className="ruled-metric-sub">DDM floor: {fmtPerShare(out.ddmValuePerShare)}</span>
        </div>
        <div className="ruled-metric">
          <span className="ruled-metric-label">Week 11 Clean Peers</span>
          <span className="ruled-metric-val" data-testid="model-peers-per-share">
            {fmtPerShare(out.peerMedianCompositePerShare)}
          </span>
          <span className="ruled-metric-sub">
            {company.peers.filter((p) => p.included).length} peers included
          </span>
        </div>
        <div className="ruled-metric">
          <span className="ruled-metric-label">WACC · Scenario E[V]</span>
          <span className="ruled-metric-val">
            {fmtPct(out.wacc, 2)} · {fmtPerShare(out.expectedScenarioValuePerShare)}
          </span>
          <span className="ruled-metric-sub">
            ke {fmtPct(out.costOfEquity, 2)} · βL {out.leveredBeta.toFixed(2)}
          </span>
        </div>
      </div>

      {out.warnings.length > 0 && (
        <div className="ruled-panel err-box" style={{ marginTop: '12px' }}>
          <div className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, marginBottom: '4px' }}>
            [MODEL GUARDRAIL WARNING]
          </div>
          {out.warnings.map((w, i) => (
            <div key={i} style={{ fontSize: '0.88rem' }}>
              {w}
            </div>
          ))}
        </div>
      )}

      {/* MILESTONE SUB-NAV */}
      <div className="btn-row" style={{ margin: '18px 0' }} role="tablist" aria-label="Model milestones">
        {(
          [
            ['overview', 'Story & History'],
            ['inputs', 'Inputs & WACC'],
            ['bridge', 'DCF & Bridge'],
            ['peers', 'Peers vs Price'],
            ['memo', 'Scenarios & Memo'],
          ] as Array<[ModelSection, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={section === id}
            data-testid={`model-tab-${id}`}
            className={`btn ${section === id ? 'btn-primary' : 'btn-quiet'}`}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ==================== TAB 1: OVERVIEW, STORY & HISTORICALS ==================== */}
      {section === 'overview' && (
        <div>
          <div className="section-bar">
            <h2>Narrative &amp; Numbers (Weeks 1, 7, 12, 13)</h2>
          </div>
          <div className="ruled-panel">
            <div className="field-stack" style={{ gap: '12px' }}>
              <div className="field-stack">
                <label htmlFor="story-thesis" className="field-label">Starting Thesis (Week 1)</label>
                <textarea
                  id="story-thesis"
                  className="text-area"
                  value={company.story.thesis}
                  onChange={(e) =>
                    onUpdateCompany({
                      ...company,
                      story: { ...company.story, thesis: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field-stack">
                <label htmlFor="story-disconfirm" className="field-label">
                  Disconfirming Evidence Trigger (Week 7 — What Would Make Me Revise?)
                </label>
                <textarea
                  id="story-disconfirm"
                  className="text-area"
                  value={company.story.disconfirmingEvidence}
                  onChange={(e) =>
                    onUpdateCompany({
                      ...company,
                      story: { ...company.story, disconfirmingEvidence: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field-stack">
                <label htmlFor="story-optionality" className="field-label">
                  Optionality Flag (Week 12 — Light Note)
                </label>
                <textarea
                  id="story-optionality"
                  className="text-area"
                  style={{ minHeight: '64px' }}
                  value={company.story.optionalityNotes}
                  onChange={(e) =>
                    onUpdateCompany({
                      ...company,
                      story: { ...company.story, optionalityNotes: e.target.value },
                    })
                  }
                />
              </div>
              <div className="field-stack">
                <label htmlFor="story-special" className="field-label">
                  Special-Case Adjustment Note (Week 13 — Only If Bank / Loss-Making / Young)
                </label>
                <textarea
                  id="story-special"
                  className="text-area"
                  style={{ minHeight: '64px' }}
                  value={company.story.specialCaseNotes}
                  onChange={(e) =>
                    onUpdateCompany({
                      ...company,
                      story: { ...company.story, specialCaseNotes: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="section-bar">
            <h2>3–5 Year Historical Financials (Week 2)</h2>
            <span className="status-tag">{company.dataLabel}</span>
          </div>
          <ResponsiveTable
            table={{
              caption: `${company.name} — Historical Operating & Balance-Sheet Claims ($m, shares in m)`,
              headers: ['Year', 'Rev', 'EBIT', 'CapEx / D&A', 'Non-Cash WC', 'Debt + Leases', 'Cash', 'Shares'],
              rows: company.historicalYears.map((y) => [
                y.year,
                fmtMoney(y.revenue, 0),
                fmtMoney(y.ebit, 0),
                `${fmtMoney(y.capex, 0)} / ${fmtMoney(y.da, 0)}`,
                fmtMoney(y.nonCashWc, 0),
                fmtMoney(y.totalDebt + y.leaseLiability, 0),
                fmtMoney(y.cash, 0),
                `${y.dilutedShares.toFixed(1)}m`,
              ]),
            }}
          />

          <div className="section-bar">
            <h2>Dated Filing Sources</h2>
          </div>
          <div className="ruled-panel">
            {company.filingSources.length === 0 ? (
              <p className="muted" style={{ margin: 0 }}>
                No filings logged yet. Add your company’s latest 10-K and 10-Q dates inside your input
                sources or notes.
              </p>
            ) : (
              company.filingSources.map((fs, i) => (
                <div key={i} className="lecture-row">
                  <div>
                    <strong>{fs.docType}</strong> ({fs.period}) · Filed/Dated {fs.filedDate}{' '}
                    {fs.url && (
                      <a href={fs.url} target="_blank" rel="noreferrer">
                        Open ↗
                      </a>
                    )}
                  </div>
                  <div className="muted" style={{ fontSize: '0.84rem' }}>
                    {fs.note}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: ONE-ASSUMPTION-AT-A-TIME INPUTS ==================== */}
      {section === 'inputs' && (
        <div>
          <div className="section-bar">
            <h2>Model Inputs — Observed vs. Estimates</h2>
            <span className="mono muted" style={{ fontSize: '0.74rem' }}>
              Changes propagate live to W8, W9, W11 &amp; W17
            </span>
          </div>

          <div className="btn-row" style={{ marginBottom: '12px' }}>
            {(
              [
                ['all', 'All Inputs'],
                ['discount-rate', 'W3–4 Discount Rate'],
                ['cash-flows', 'W5 Base Cash Flows'],
                ['growth-terminal', 'W6–7 Growth & Terminal'],
                ['equity-bridge', 'W9 Claims Bridge'],
                ['equity-dcf', 'W8 Equity DCF'],
              ] as Array<[TrackedInput['group'] | 'all', string]>
            ).map(([g, lbl]) => (
              <button
                key={g}
                type="button"
                className={`btn ${inputGroupFilter === g ? 'btn-primary' : 'btn-quiet'}`}
                onClick={() => setInputGroupFilter(g)}
              >
                {lbl}
              </button>
            ))}
          </div>

          {/* Live W4 & W5 Calculated Bridges */}
          <ResponsiveTable
            table={{
              caption: 'Live W4 Cost of Capital & W5 Base-Year Cash-Flow Bridge',
              headers: ['Calculated Metric', 'Formula / Components', 'Current Output'],
              rows: [
                ['Bottom-Up Levered Beta', `βU ${company.inputs.unleveredBeta.value.toFixed(2)} × [1 + (1−t)(D/E ${out.debtToEquityMarket.toFixed(2)})]`, out.leveredBeta.toFixed(3)],
                ['Cost of Equity (ke)', `Rf + βL × (ERP + CRP)`, fmtPct(out.costOfEquity, 2)],
                ['After-Tax Cost of Debt', `${company.inputs.preTaxCostOfDebt.value.toFixed(2)}% × (1 − ${company.inputs.marginalTaxRate.value.toFixed(0)}%)`, fmtPct(out.afterTaxCostOfDebt, 2)],
                ['Market Weights (E / D)', `${fmtMoney(out.marketCap, 0)} E / ${fmtMoney(out.totalDebtInclLeases, 0)} D`, `${fmtPct(out.equityWeight)} E / ${fmtPct(out.debtWeight)} D`],
                ['WACC (Market-Weighted)', 'wE·ke + wD·kd(1−t)', fmtPct(out.wacc, 2)],
                ['Base Adjusted EBIT(1−t)', `(${fmtMoney(out.reportedEbit)} + ${fmtMoney(company.inputs.rdAdjustmentEbit.value)} R&D) × (1 − t)`, fmtMoney(out.baseEbitAfterTax)],
                ['Base FCFF', `EBIT(1−t) − Net CapEx (${fmtMoney(out.baseNetCapex)}) − ΔWC (${fmtMoney(company.inputs.baseDeltaWc.value)})`, fmtMoney(out.baseFcff)],
                ['Base FCFE', `NI − Net CapEx − ΔWC + Net Borrowing (${fmtMoney(company.inputs.baseNetBorrowing.value)})`, fmtMoney(out.baseFcfe)],
              ],
            }}
            highlightLastRow={false}
          />

          <div className="ruled-panel">
            {groupedInputs.map((inp) => {
              const isEditing = editingKey === inp.key;
              return (
                <div key={inp.key} className="input-row" data-testid={`model-input-${inp.key}`}>
                  <div className="input-row-top">
                    <div>
                      <strong>{inp.label}</strong>{' '}
                      <span className={`status-tag ${inp.kind === 'observed' ? 'ready' : 'steel'}`}>
                        {inp.kind}
                      </span>
                    </div>
                    <span className="mono muted" style={{ fontSize: '0.72rem' }}>
                      {inp.period} · Updated {inp.updatedAt}
                    </span>
                  </div>

                  {!isEditing ? (
                    <>
                      <div className="input-row-controls">
                        <input
                          aria-label={`${inp.label} (${inp.unit})`}
                          data-testid={`quick-input-${inp.key}`}
                          type="number"
                          step="any"
                          inputMode="decimal"
                          className="num-input"
                          value={inp.value}
                          onChange={(e) => handleQuickNumberChange(inp.key, e.target.value)}
                        />
                        <span className="unit-box">{inp.unit}</span>
                        <div className="input-row-note" style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                          <span className="muted" style={{ fontSize: '0.8rem' }}>
                            {inp.source}
                          </span>
                          <button
                            type="button"
                            className="btn btn-quiet"
                            onClick={() => startEditInput(inp)}
                          >
                            Source &amp; History ({inp.history.length})
                          </button>
                        </div>
                      </div>
                      <div className="ink-2" style={{ fontSize: '0.82rem' }}>
                        <strong>Rationale:</strong> {inp.rationale}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={commitInputEdit} className="ruled-panel" style={{ marginTop: '6px' }}>
                      <div style={{ display: 'grid', gap: '10px' }}>
                        <div className="numeric-entry-row">
                          <input
                            type="number"
                            step="any"
                            inputMode="decimal"
                            className="num-input"
                            value={editDraftVal}
                            onChange={(e) => setEditDraftVal(e.target.value)}
                          />
                          <span className="unit-box">{inp.unit}</span>
                          <button type="submit" className="btn btn-primary btn-submit-num">
                            Save Revision
                          </button>
                        </div>
                        <div className="field-stack">
                          <label className="field-label">Source Citation</label>
                          <input
                            type="text"
                            className="text-input"
                            value={editDraftSource}
                            onChange={(e) => setEditDraftSource(e.target.value)}
                          />
                        </div>
                        <div className="field-stack">
                          <label className="field-label">Analyst Rationale</label>
                          <input
                            type="text"
                            className="text-input"
                            value={editDraftRationale}
                            onChange={(e) => setEditDraftRationale(e.target.value)}
                          />
                        </div>
                        <div className="field-stack">
                          <label className="field-label">Revision Log Note (Optional)</label>
                          <input
                            type="text"
                            className="text-input"
                            placeholder="Why did this assumption change?"
                            value={editDraftNote}
                            onChange={(e) => setEditDraftNote(e.target.value)}
                          />
                        </div>
                        <div className="btn-row">
                          <button type="button" className="btn btn-quiet" onClick={() => setEditingKey(null)}>
                            Cancel
                          </button>
                        </div>
                      </div>

                      <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                        <div className="mono muted" style={{ fontSize: '0.72rem', marginBottom: '4px' }}>
                          REVISION HISTORY ({inp.history.length})
                        </div>
                        {inp.history.map((h, i) => (
                          <div key={i} className="mono muted" style={{ fontSize: '0.74rem' }}>
                            {h.timestamp}: <strong>{h.value}{inp.unit}</strong> — {h.note}
                          </div>
                        ))}
                      </div>
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: WEEK 8 & WEEK 9 VALUATION BRIDGE ==================== */}
      {section === 'bridge' && (
        <div>
          <div className="section-bar">
            <h2>Week 9 Operating Assets → Equity Value per Share Bridge</h2>
            <span className="mono" style={{ color: 'var(--steel)', fontSize: '0.82rem' }}>
              FCFF Intrinsic: {fmtPerShare(out.fcffValuePerShare)}
            </span>
          </div>

          <ResponsiveTable
            table={{
              caption: `${company.ticker} — Traceable Week 9 Firm-to-Equity Bridge ($m, except per-share)`,
              headers: ['Bridge Line', 'Amount', 'Accounting / Valuation Rule'],
              rows: [
                ['PV of Explicit Years 1–N FCFF', fmtMoney(out.pvExplicitFcff), `Discounted at WACC ${fmtPct(out.wacc, 2)}`],
                ['Terminal Value (End of Yr N, Undiscounted)', fmtMoney(out.terminalValueUndiscounted), `Reinv ${fmtPct(out.terminalReinvestmentRate)} (g/ROIC) · FCFF ${fmtMoney(out.terminalFcff)}`],
                ['PV of Terminal Value', fmtMoney(out.pvTerminalValue), `${fmtPct(out.terminalShareOfOperatingValue)} of operating assets`],
                ['Value of Operating Assets', fmtMoney(out.operatingAssetsValue), 'PV(FCFF) + PV(Terminal Value)'],
                ['Plus: Cash & Marketable Securities', `+${fmtMoney(out.plusCash)}`, 'Observed balance sheet — added once'],
                ['Plus: Non-Operating Cross-Holdings', `+${fmtMoney(out.plusCrossHoldings)}`, 'Fair market value (excluded from EBIT)'],
                ['Less: Market Value of Debt (incl. Leases)', `(${fmtMoney(out.lessDebt)})`, `Debt ${fmtMoney(company.inputs.marketValueDebt.value)} + Leases ${fmtMoney(company.inputs.leaseDebtAdjustment.value)}`],
                ['Less: Minority Interest (Market Value)', `(${fmtMoney(out.lessMinorityInterest)})`, 'Non-parent share of consolidated subs'],
                ['Total Equity Value', fmtMoney(out.totalEquityValue), 'All equity claims'],
                ['Less: Value of Employee Stock Options', `(${fmtMoney(out.lessEmployeeOptions)})`, 'Option-pricing value (past grants)'],
                ['Common Equity Value', fmtMoney(out.commonEquityValue), 'Attributable to common + RSUs'],
                ['Common Shares (incl. RSUs)', `${company.inputs.dilutedShares.value.toFixed(2)}m`, 'Excludes options already deducted above'],
                ['Week 9 Intrinsic Value / Share (FCFF)', fmtPerShare(out.fcffValuePerShare), `Spot ${fmtPerShare(company.inputs.currentSharePrice.value)} (${out.marketGapPct >= 0 ? '+' : ''}${fmtPct(out.marketGapPct)})`],
              ],
            }}
            highlightLastRow
          />

          <div className="section-bar">
            <h2>Week 8 Equity-Side DCF Comparison (FCFE vs. DDM vs. Week 9 FCFF)</h2>
          </div>
          <ResponsiveTable
            table={{
              caption: 'Cross-Model Reconciliation (Same Date, Same Share Count)',
              headers: ['Valuation Model', 'Discount Rate', 'Value / Share', 'Diagnostic Note'],
              rows: [
                ['Week 9 Firm DCF (FCFF)', `WACC ${fmtPct(out.wacc, 2)}`, fmtPerShare(out.fcffValuePerShare), 'Primary operating-firm intrinsic value'],
                ['Week 8 Equity DCF (FCFE)', `ke ${fmtPct(out.costOfEquity, 2)}`, fmtPerShare(out.fcfeValuePerShare), `Gap vs. W9: ${out.week8VsWeek9Diff >= 0 ? '+' : ''}${fmtPerShare(out.week8VsWeek9Diff)}`],
                ['Week 8 Strict DDM (Dividends Only)', `ke ${fmtPct(out.costOfEquity, 2)}`, fmtPerShare(out.ddmValuePerShare), `Payout ${fmtPct(out.payoutRatio)} << FCFE (misses buybacks/retained cash)`],
                ['Observed Market Price', `As of ${company.asOfDate}`, fmtPerShare(company.inputs.currentSharePrice.value), 'Market reference'],
              ],
            }}
          />

          <div className="section-bar">
            <h2>Explicit Projection Schedule (Years 1–{out.projections.length})</h2>
          </div>
          <ResponsiveTable
            table={{
              caption: 'Explicit Forecast Cash Flows & Discount Factors ($m)',
              headers: ['Year', 'Rev', 'Margin', 'EBIT(1−t)', 'Reinvestment', 'FCFF', 'PV(FCFF)'],
              rows: out.projections.map((p) => [
                `Year ${p.year}`,
                fmtMoney(p.revenue, 0),
                fmtPct(p.operatingMargin),
                fmtMoney(p.ebitAfterTax, 1),
                fmtMoney(p.reinvestment, 1),
                fmtMoney(p.fcff, 1),
                fmtMoney(p.pvFcff, 1),
              ]),
            }}
          />
        </div>
      )}

      {/* ==================== TAB 4: WEEK 10 & 11 PEERS & RECONCILIATION ==================== */}
      {section === 'peers' && (
        <div>
          <div className="section-bar">
            <h2>Week 11 Per-Share Triangulation (Dated {company.asOfDate})</h2>
          </div>

          <RuledChart
            spec={{
              title: `${company.ticker} — DCF vs. Clean Peers vs. Market Price ($/share, ${company.asOfDate})`,
              unit: '$/share',
              data: [
                {
                  label: 'Observed Market Price',
                  value: company.inputs.currentSharePrice.value,
                  displayValue: fmtPerShare(company.inputs.currentSharePrice.value),
                  note: company.asOfDate,
                },
                {
                  label: 'Week 9 FCFF Intrinsic DCF',
                  value: out.fcffValuePerShare,
                  displayValue: fmtPerShare(out.fcffValuePerShare),
                  note: `WACC ${fmtPct(out.wacc, 2)}`,
                },
                ...out.peerEstimates.map((pe) => ({
                  label: `Peer ${pe.metric}`,
                  value: pe.impliedValuePerShare,
                  displayValue: fmtPerShare(pe.impliedValuePerShare),
                  note: `Median ${pe.peerMedian.toFixed(1)}x`,
                })),
              ],
              textEquivalent: `As of ${company.asOfDate}: Market Price is ${fmtPerShare(company.inputs.currentSharePrice.value)}; Week 9 FCFF DCF is ${fmtPerShare(out.fcffValuePerShare)}; Clean Peer Composite Median is ${fmtPerShare(out.peerMedianCompositePerShare)} (${out.peerEstimates.map((p) => `${p.metric}: ${fmtPerShare(p.impliedValuePerShare)}`).join(', ')}).`,
            }}
          />

          <ResponsiveTable
            table={{
              caption: 'Consistent Multiple Implied Values (All Bridged to Common Equity / Share)',
              headers: ['Multiple', 'Peer Median', 'Implied $/Sh', 'Consistency Rule'],
              rows: out.peerEstimates.map((pe) => [
                pe.metric,
                `${pe.peerMedian.toFixed(2)}x (${pe.includedPeerCount} peers)`,
                fmtPerShare(pe.impliedValuePerShare),
                pe.consistencyNote,
              ]),
            }}
          />

          <div className="section-bar">
            <h2>Peer Group Audit (Toggle Inclusion to See Impact)</h2>
          </div>
          <div className="ruled-panel">
            {company.peers.map((peer) => (
              <div key={peer.id} className="lecture-row">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div>
                    <strong>
                      {peer.name} ({peer.ticker})
                    </strong>{' '}
                    <span className="mono muted" style={{ fontSize: '0.76rem' }}>
                      P/E {peer.peForward.toFixed(1)}x · EV/EBITDA {peer.evToEbitda.toFixed(1)}x ·
                      EV/Sales {peer.evToSales.toFixed(2)}x · P/B {peer.pbRatio.toFixed(2)}x · ROE{' '}
                      {peer.roe.toFixed(1)}% · Margin {peer.operatingMargin.toFixed(1)}%
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`checkbox-btn${peer.included ? ' checked' : ''}`}
                    data-testid={`toggle-peer-${peer.id}`}
                    onClick={() => handleTogglePeer(peer.id)}
                  >
                    {peer.included ? '[✓] Included' : '[ ] Excluded'}
                  </button>
                </div>
                {peer.cautionNote && (
                  <div className="rule-callout" style={{ borderColor: 'var(--warn)', margin: '2px 0 0' }}>
                    <strong className="mono" style={{ color: 'var(--warn)' }}>
                      [PEER CAUTION]
                    </strong>{' '}
                    {peer.cautionNote}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="section-bar">
            <h2>Why Do DCF, Peers, and Market Price Differ?</h2>
          </div>
          <div className="field-stack">
            <label htmlFor="week11-reconcile" className="field-label">
              Reconciliation Hypothesis (Name the Assumption That Closes the Gap)
            </label>
            <textarea
              id="week11-reconcile"
              className="text-area"
              value={company.week11Reconciliation}
              onChange={(e) =>
                onUpdateCompany({ ...company, week11Reconciliation: e.target.value })
              }
            />
          </div>
        </div>
      )}

      {/* ==================== TAB 5: WEEK 17 SCENARIOS, SENSITIVITIES & MEMO ==================== */}
      {section === 'memo' && (
        <div>
          <div className="section-bar">
            <h2>Week 17 Scenario Analysis &amp; Sensitivities</h2>
            <span className="mono" style={{ color: 'var(--steel)', fontSize: '0.84rem' }}>
              Expected Value: {fmtPerShare(out.expectedScenarioValuePerShare)}
            </span>
          </div>

          <ResponsiveTable
            table={{
              caption: 'Bear / Base / Bull Scenario Range (Live From Upstream Assumptions)',
              headers: ['Scenario', 'Prob', 'Yr 1–5 g', 'Target Margin', 'WACC', 'Value / Sh', 'vs. Spot'],
              rows: [
                ...out.scenarios.map((sc) => [
                  sc.name,
                  fmtPct(sc.probability, 0),
                  fmtPct(sc.highGrowthRate),
                  fmtPct(sc.targetOperatingMargin),
                  fmtPct(sc.effectiveWacc, 2),
                  fmtPerShare(sc.valuePerShare),
                  `${sc.upsidePct >= 0 ? '+' : ''}${fmtPct(sc.upsidePct)}`,
                ]),
                [
                  'Probability-Weighted E[V]',
                  '100%',
                  '—',
                  '—',
                  '—',
                  fmtPerShare(out.expectedScenarioValuePerShare),
                  `${out.expectedScenarioValuePerShare >= company.inputs.currentSharePrice.value ? '+' : ''}${fmtPct((out.expectedScenarioValuePerShare - company.inputs.currentSharePrice.value) / company.inputs.currentSharePrice.value)}`,
                ],
              ],
            }}
            highlightLastRow
          />

          <RuledChart
            spec={{
              title: 'Ranked Top Value Drivers (Dollar Swing per Share)',
              unit: '$/share swing',
              data: out.topDrivers.map((d) => ({
                label: d.driver,
                value: d.swingPerShare,
                displayValue: `±$${(d.swingPerShare / 2).toFixed(2)} (${fmtPerShare(d.lowValuePerShare)} to ${fmtPerShare(d.highValuePerShare)})`,
              })),
              textEquivalent: out.topDrivers
                .map(
                  (d, i) =>
                    `#${i + 1} ${d.driver}: moves value from ${fmtPerShare(d.lowValuePerShare)} (${d.lowAssumption}) to ${fmtPerShare(d.highValuePerShare)} (${d.highAssumption}), total swing $${d.swingPerShare.toFixed(2)}/sh.`
                )
                .join(' '),
            }}
          />

          <ResponsiveTable
            reflowMobile={false}
            table={{
              caption: '2D Sensitivity Matrix: Stable WACC (Rows) vs. Perpetual Growth g (Cols) — $/Share',
              headers: [
                'WACC \\ g',
                ...out.waccVsGrowthGrid.growthValues.map((g) => fmtPct(g, 1)),
              ],
              rows: out.waccVsGrowthGrid.cells.map((row, rIdx) => [
                fmtPct(out.waccVsGrowthGrid.waccValues[rIdx], 2),
                ...row.map((cell) =>
                  cell.valuePerShare === null ? 'N/A (g≥WACC)' : fmtPerShare(cell.valuePerShare)
                ),
              ]),
            }}
          />

          {/* LIVE ONE-PAGE VALUATION MEMO */}
          <div className="section-bar">
            <h2>One-Page Buy-Side Valuation Memo</h2>
            <button type="button" className="btn btn-quiet" onClick={handleExportCsv}>
              Export Full Worksheet CSV
            </button>
          </div>

          <article className="memo-sheet" data-testid="valuation-memo">
            <div className="mono muted" style={{ fontSize: '0.72rem', marginBottom: '4px' }}>
              VALUATION MEMO · {company.asOfDate} · {company.dataLabel.toUpperCase()}
            </div>
            <h3>
              {company.name} ({company.ticker}) — {company.sector}
            </h3>

            <div className="ruled-strip" style={{ margin: '12px 0' }}>
              <div className="ruled-metric">
                <span className="ruled-metric-label">Base FCFF Value</span>
                <span className="ruled-metric-val" data-testid="memo-base-value">
                  {fmtPerShare(out.fcffValuePerShare)}
                </span>
              </div>
              <div className="ruled-metric">
                <span className="ruled-metric-label">Scenario Range</span>
                <span className="ruled-metric-val">
                  {fmtPerShare(out.scenarios[0].valuePerShare)} – {fmtPerShare(out.scenarios[2].valuePerShare)}
                </span>
              </div>
              <div className="ruled-metric">
                <span className="ruled-metric-label">Market / Peers</span>
                <span className="ruled-metric-val">
                  {fmtPerShare(company.inputs.currentSharePrice.value)} / {fmtPerShare(out.peerMedianCompositePerShare)}
                </span>
              </div>
            </div>

            <p style={{ margin: '10px 0' }}>
              <strong>1. Business Story:</strong> {company.story.thesis || 'Add your starting thesis in W1–2 Story.'}{' '}
              {company.story.marginNarrative}
            </p>
            <p style={{ margin: '10px 0' }}>
              <strong>2. Valuation &amp; Market Gap:</strong> Base FCFF intrinsic value is{' '}
              <span className="mono">{fmtPerShare(out.fcffValuePerShare)}</span> (WACC{' '}
              <span className="mono">{fmtPct(out.wacc, 2)}</span>, stable growth{' '}
              <span className="mono">{company.inputs.stableGrowthRate.value.toFixed(1)}%</span>, stable ROIC{' '}
              <span className="mono">{company.inputs.stableRoic.value.toFixed(1)}%</span>) vs. observed price{' '}
              <span className="mono">{fmtPerShare(company.inputs.currentSharePrice.value)}</span> and clean
              peer median <span className="mono">{fmtPerShare(out.peerMedianCompositePerShare)}</span>.{' '}
              {company.week11Reconciliation}
            </p>
            <p style={{ margin: '10px 0' }}>
              <strong>3. Top Sensitivity Drivers:</strong>{' '}
              {out.topDrivers
                .slice(0, 2)
                .map((d) => `${d.driver} ($${d.swingPerShare.toFixed(2)}/sh swing)`)
                .join('; ')}
              .
            </p>
            <p style={{ margin: '10px 0' }}>
              <strong>4. What Would Change My Number:</strong>{' '}
              {company.story.disconfirmingEvidence || 'Specify your disconfirming KPI in W1–2 Story.'}
            </p>

            <div className="field-stack" style={{ marginTop: '14px' }}>
              <label htmlFor="memo-conclusion" className="field-label">
                5. My Conclusion &amp; Investment Decision
              </label>
              <textarea
                id="memo-conclusion"
                data-testid="memo-conclusion-input"
                className="text-area"
                placeholder="Write your own investment conclusion, sizing posture, and next diligence check..."
                value={company.week17Conclusion}
                onChange={(e) =>
                  onUpdateCompany({ ...company, week17Conclusion: e.target.value })
                }
              />
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
