import { metrics } from '../lib/experience';
import { Reveal } from './reveal';

export function MetricStrip() {
  return (
    <section
      aria-label="Impact metrics"
      className="grid gap-3 sm:grid-cols-3"
    >
      {metrics.map((metric, index) => (
        <Reveal key={metric.label} delay={index * 80}>
          <div className="glass-card h-full p-5 sm:p-6">
            <p className="text-[clamp(1.75rem,3vw,2.25rem)] font-light tracking-tight text-fg">
              {metric.value}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              {metric.label}
            </p>
            <p className="mt-3 text-[13px] leading-6 text-muted">
              {metric.detail}
            </p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
