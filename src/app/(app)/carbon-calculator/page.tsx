'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { calculateCarbonFootprint, getCarbonLabel, type CarbonInputs, type CarbonResult } from '@/lib/carbonCalculator';
import { updateUserPoints, addTransaction } from '@/lib/mockData';
import { buildTransaction } from '@/lib/pointsEngine';
import { Calculator, Leaf, ChevronRight, TrendingDown, Lightbulb, Target } from 'lucide-react';

const INITIAL: CarbonInputs = {
  transportMode: 'car_petrol',
  weeklyKm: 80,
  dietType: 'omnivore',
  homeSizeM2: 70,
  energySource: 'mixed_grid',
  shoppingFrequency: 'moderate',
};

export default function CarbonCalculatorPage() {
  const { user, updatePoints } = useAuth();
  const [inputs, setInputs] = useState<CarbonInputs>(INITIAL);
  const [result, setResult] = useState<CarbonResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(false);

  function set<K extends keyof CarbonInputs>(key: K, value: CarbonInputs[K]) {
    setInputs(prev => ({ ...prev, [key]: value }));
  }

  async function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const r = calculateCarbonFootprint(inputs);
    setResult(r);
    setLoading(false);
    if (!pointsAwarded && user) {
      updateUserPoints(user.id, r.bonusPoints, 'earn');
      addTransaction(buildTransaction(user.id, 'earn', r.bonusPoints, 'Completed carbon calculator', 'carbon_calc'));
      updatePoints(r.bonusPoints, 'earn');
      setPointsAwarded(true);
    }
  }

  const SelectField = ({ label, k, options }: { label: string; k: keyof CarbonInputs; options: string[] }) => (
    <div>
      <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.5rem' }}>
        {label}
      </label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {options.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => set(k as any, opt as any)}
            style={{
              padding: '0.45rem 0.875rem', borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem', cursor: 'pointer', fontWeight: inputs[k] === opt ? 700 : 400,
              background: inputs[k] === opt ? 'rgba(22,163,74,0.2)' : 'var(--clr-surface-3)',
              color: inputs[k] === opt ? '#4ade80' : 'var(--clr-text-muted)',
              border: `1px solid ${inputs[k] === opt ? '#22c55e55' : 'var(--clr-border)'}`,
              transition: 'all 0.2s',
            }}
          >
            {getCarbonLabel(opt)}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 48, height: 48, background: 'linear-gradient(135deg, #16a34a, #059669)',
            borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Calculator size={24} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
              Carbon Calculator 🌍
            </h1>
            <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem' }}>
              AI-powered footprint analysis + personalised eco tips
            </p>
          </div>
        </div>
        {!pointsAwarded && (
          <div style={{
            marginTop: '1rem', padding: '0.625rem 1rem',
            background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: 'var(--radius-md)', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <span style={{ color: '#fbbf24', fontSize: '0.8125rem', fontWeight: 600 }}>
              🪙 Complete once to earn 75–200 bonus GreenPoints!
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1fr' : '1fr', gap: '1.5rem', alignItems: 'start' }}>
        {/* Form */}
        <form onSubmit={handleCalculate} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              🚗 Transport
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <SelectField label="Primary transport mode" k="transportMode"
                options={['car_petrol', 'car_electric', 'public_transit', 'bicycle', 'walk']} />
              <div>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.5rem' }}>
                  <span>Weekly distance</span>
                  <span style={{ color: '#4ade80' }}>{inputs.weeklyKm} km</span>
                </label>
                <input type="range" min={0} max={500} step={10}
                  value={inputs.weeklyKm} onChange={e => set('weeklyKm', +e.target.value)} />
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1.25rem' }}>🥗 Diet</h2>
            <SelectField label="Diet type" k="dietType" options={['meat_heavy', 'omnivore', 'vegetarian', 'vegan']} />
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1.25rem' }}>⚡ Home Energy</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <SelectField label="Energy source" k="energySource" options={['coal_grid', 'mixed_grid', 'renewable']} />
              <div>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.5rem' }}>
                  <span>Home size</span>
                  <span style={{ color: '#4ade80' }}>{inputs.homeSizeM2} m²</span>
                </label>
                <input type="range" min={20} max={300} step={10}
                  value={inputs.homeSizeM2} onChange={e => set('homeSizeM2', +e.target.value)} />
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1.25rem' }}>🛍️ Shopping</h2>
            <SelectField label="New items purchasing frequency" k="shoppingFrequency"
              options={['high', 'moderate', 'low', 'minimal']} />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', fontSize: '1rem' }}>
            {loading ? '⚙️ Calculating…' : '🌍 Calculate My Footprint'}
            {!loading && <ChevronRight size={18} />}
          </button>
        </form>

        {/* Results */}
        {result && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Score card */}
            <div style={{
              padding: '1.5rem', borderRadius: 'var(--radius-xl)',
              background: `linear-gradient(135deg, ${result.ratingColor}22, ${result.ratingColor}11)`,
              border: `1px solid ${result.ratingColor}44`,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1rem', color: 'var(--clr-text-muted)', marginBottom: '0.5rem' }}>Annual Carbon Footprint</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 900, color: result.ratingColor, lineHeight: 1 }}>
                {result.totalAnnualKg.toLocaleString()}
              </div>
              <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>kg CO₂e per year</div>
              <div style={{
                display: 'inline-block', marginTop: '0.75rem',
                padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)',
                background: result.ratingColor + '25', color: result.ratingColor,
                fontWeight: 700, fontSize: '0.875rem',
              }}>
                {result.ratingLabel}
              </div>
              {pointsAwarded && (
                <div style={{ marginTop: '0.75rem', color: '#fbbf24', fontSize: '0.875rem', fontWeight: 700 }}>
                  🎉 +{result.bonusPoints} GreenPoints awarded!
                </div>
              )}
            </div>

            {/* Breakdown */}
            <div className="glass-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
                Emissions Breakdown
              </h3>
              {[
                { label: '🚗 Transport', val: result.breakdown.transport, color: '#3b82f6' },
                { label: '🥗 Diet', val: result.breakdown.diet, color: '#84cc16' },
                { label: '⚡ Energy', val: result.breakdown.energy, color: '#f59e0b' },
                { label: '🛍️ Shopping', val: result.breakdown.shopping, color: '#8b5cf6' },
              ].map(item => {
                const pct = Math.round((item.val / result.totalAnnualKg) * 100);
                return (
                  <div key={item.label} style={{ marginBottom: '0.625rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--clr-text-muted)', marginBottom: '0.25rem' }}>
                      <span>{item.label}</span>
                      <span style={{ color: item.color, fontWeight: 700 }}>{item.val.toLocaleString()} kg ({pct}%)</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--clr-surface-3)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: item.color, borderRadius: 3, transition: 'width 0.8s ease' }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recommendations */}
            <div className="glass-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--clr-text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Lightbulb size={16} color="#fbbf24" />
                AI Eco Recommendations
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {result.recommendations.map((rec, i) => (
                  <div key={i} style={{
                    padding: '0.875rem', background: 'var(--clr-surface-3)', borderRadius: 'var(--radius-md)',
                    borderLeft: '3px solid #22c55e',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--clr-text-primary)' }}>
                        {rec.emoji} {rec.title}
                      </div>
                      <div style={{ flexShrink: 0 }}>
                        <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                          -{rec.annualSavingKg}kg CO₂
                        </span>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.775rem', color: 'var(--clr-text-muted)', marginTop: '0.375rem', lineHeight: 1.5 }}>
                      {rec.description}
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="badge" style={{
                        background: rec.difficulty === 'easy' ? 'rgba(34,197,94,0.15)' : rec.difficulty === 'medium' ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)',
                        color: rec.difficulty === 'easy' ? '#4ade80' : rec.difficulty === 'medium' ? '#fbbf24' : '#f87171',
                        fontSize: '0.65rem',
                        border: 'none',
                      }}>
                        {rec.difficulty === 'easy' ? '✓ Easy' : rec.difficulty === 'medium' ? '● Medium' : '◉ Hard'}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: '#fbbf24' }}>+{rec.pointsBonus} pts on GreenLoop</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
