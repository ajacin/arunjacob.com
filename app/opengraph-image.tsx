import { ImageResponse } from 'next/og';

export const alt =
  'Arun Jacob — Front-end leaning full-stack engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const GRID = 'rgba(255,255,255,0.035)';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#050505',
          padding: '76px 80px',
          overflow: 'hidden',
        }}
      >
        {/* Satori has no repeating gradients; draw a sparse grid instead. */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
          {[64, 256, 448, 640, 832, 1024].map((x) => (
            <div
              key={`v-${x}`}
              style={{
                position: 'absolute',
                left: x,
                top: 0,
                width: 1,
                height: 630,
                backgroundColor: GRID,
                display: 'flex',
              }}
            />
          ))}
          {[96, 240, 384, 528].map((y) => (
            <div
              key={`h-${y}`}
              style={{
                position: 'absolute',
                top: y,
                left: 0,
                height: 1,
                width: 1200,
                backgroundColor: GRID,
                display: 'flex',
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: '#8CE8C3',
            }}
          >
            FRONT-END LEANING FULL-STACK ENGINEER
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 104,
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: '-0.04em',
              color: '#ECECEA',
            }}
          >
            Arun Jacob
          </div>
          <div
            style={{
              display: 'flex',
              maxWidth: 820,
              fontSize: 30,
              fontWeight: 300,
              lineHeight: 1.35,
              color: '#9A9A96',
            }}
          >
            I build product interfaces and the services behind them. Ten years
            across healthcare and banking, in TypeScript end to end.
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              height: 1,
              width: '100%',
              backgroundColor: 'rgba(255,255,255,0.12)',
            }}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', gap: 40, fontSize: 24 }}>
              {[
                ['125k+', 'providers'],
                ['5M+', 'patients'],
                ['19%', 'onboarding lift'],
              ].map(([value, label]) => (
                <div
                  key={value}
                  style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      color: '#ECECEA',
                      fontWeight: 400,
                    }}
                  >
                    {value}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      color: '#6C6C68',
                      fontSize: 17,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', color: '#6C6C68', fontSize: 22 }}>
              arunjacob.com
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
