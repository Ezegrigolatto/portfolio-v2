/**
 * Fallback for paths outside any locale (the locale-aware 404 lives in [locale]/not-found.tsx).
 * Styled inline on purpose: importing globals.css here creates a second CSS chunk that breaks dev HMR.
 */
export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          display: 'grid',
          placeItems: 'center',
          background: '#05060a',
          color: '#f4f6fb',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            width: 'min(360px, calc(100% - 48px))',
            padding: 24,
            borderRadius: 32,
            background: 'rgb(30 33 44 / 0.8)',
            boxShadow: 'inset 0 0 0 0.5px rgb(255 255 255 / 0.12)',
            textAlign: 'center',
          }}
        >
          <h1 style={{ margin: 0, fontSize: 20 }}>App not installed</h1>
          <p style={{ margin: '6px 0 24px', fontSize: 14, opacity: 0.68 }}>The page you’re looking for doesn’t exist.</p>
          <a
            href="/"
            style={{
              display: 'grid',
              placeItems: 'center',
              height: 44,
              borderRadius: 999,
              background: '#3d7dff',
              color: '#fff',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Back to Home
          </a>
        </div>
      </body>
    </html>
  );
}
