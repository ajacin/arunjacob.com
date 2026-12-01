'use client';

import { useEffect, useRef, useState, useId } from 'react';
import mermaid from 'mermaid';

// Mermaid holds its theme in module-global config, so every render re-applies
// the variables for the theme in effect at that moment rather than relying on
// a one-time `initialize`.
const LIGHT_THEME_VARIABLES = {
  primaryColor: '#e6f5ef',
  primaryBorderColor: '#0b7a5c',
  primaryTextColor: '#121212',
  secondaryColor: '#eef4f1',
  tertiaryColor: '#f6f5f1',
  lineColor: '#5f5f5a',
  textColor: '#121212',
  mainBkg: '#ffffff',
  nodeBorder: '#0b7a5c',
  clusterBkg: '#f6f5f1',
  clusterBorder: '#d4d4d4',
  titleColor: '#121212',
  edgeLabelBackground: '#f6f5f1',
  fontSize: '14px',
};

// Matches the site's dark surfaces. Without this, node text renders near-black
// on a near-black page and the diagrams are unreadable.
const DARK_THEME_VARIABLES = {
  primaryColor: '#101816',
  primaryBorderColor: '#8ce8c3',
  primaryTextColor: '#ececea',
  secondaryColor: '#1a2420',
  tertiaryColor: '#20201e',
  lineColor: '#6c6c68',
  textColor: '#ececea',
  mainBkg: '#101816',
  nodeBorder: '#8ce8c3',
  clusterBkg: '#0a0a0a',
  clusterBorder: '#2a2a28',
  titleColor: '#ececea',
  edgeLabelBackground: '#0a0a0a',
  // Sequence-diagram roles, which don't all inherit from the vars above.
  actorBkg: '#101816',
  actorBorder: '#8ce8c3',
  actorTextColor: '#ececea',
  actorLineColor: '#6c6c68',
  signalColor: '#9a9a96',
  signalTextColor: '#ececea',
  labelBoxBkgColor: '#101816',
  labelBoxBorderColor: '#8ce8c3',
  labelTextColor: '#ececea',
  loopTextColor: '#ececea',
  noteBkgColor: '#2a2414',
  noteBorderColor: '#a16207',
  noteTextColor: '#fef3c7',
  activationBkgColor: '#24302c',
  activationBorderColor: '#8ce8c3',
  fontSize: '14px',
};

interface MermaidDiagramProps {
  chart: string;
}

export default function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  // Bumped when the class-based theme flips, to re-run the render below.
  const [themeTick, setThemeTick] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    let previous = root.classList.contains('dark') ? 'dark' : 'light';

    const observer = new MutationObserver(() => {
      const next = root.classList.contains('dark') ? 'dark' : 'light';
      if (next !== previous) {
        previous = next;
        setThemeTick((tick) => tick + 1);
      }
    });

    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    let cancelled = false;

    async function render() {
      // Read the class synchronously so the first render is already correct,
      // rather than painting light and correcting on a second pass.
      const isDark = document.documentElement.classList.contains('dark');

      const actorLabel = isDark ? '#ececea' : '#121212';

      try {
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          securityLevel: 'loose',
          themeVariables: isDark ? DARK_THEME_VARIABLES : LIGHT_THEME_VARIABLES,
          // Mermaid styles sequence-diagram actor labels as `text.actor > tspan`,
          // but the top/bottom actor *boxes* are `<text class="actor actor-box">`
          // with no tspan. Those fall through to `.actor { fill: <background> }`
          // and the label is painted in its own background colour. Its rule is
          // ID-scoped (#mermaid-xxx .actor), so only !important outranks it.
          themeCSS: `text.actor, text.actor > tspan { fill: ${actorLabel} !important; }`,
        });

        // Theme-suffixed id: re-rendering under the same id after a theme
        // change reuses stale state, and mermaid requires a unique id anyway.
        const mermaidId = `mermaid-${id.replace(/[^a-zA-Z0-9]/g, '')}-${isDark ? 'dark' : 'light'}`;
        const { svg } = await mermaid.render(mermaidId, chart);
        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to render diagram',
          );
        }
      }
    }

    render();

    return () => {
      cancelled = true;
    };
  }, [chart, id, themeTick]);

  if (error) {
    return (
      <div className="my-4 rounded border border-danger/40 bg-glass p-4">
        <p className="mb-2 text-sm font-medium text-danger">
          Diagram render error
        </p>
        <p className="mb-2 font-mono text-xs text-danger">{error}</p>
        <pre className="overflow-x-auto whitespace-pre-wrap text-xs text-danger">
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="my-6 flex justify-center overflow-x-auto [&>svg]:max-w-full"
    />
  );
}
