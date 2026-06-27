export default function Header({ activeDraw, onSelectDraw, champion, onReset }) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__logo">🎾</span>
        <span className="app-header__title">
          Wimbledon 2026
          <small>Bracket Predictor</small>
        </span>
      </div>

      <div className="app-header__tabs" role="tablist">
        <button
          role="tab"
          aria-selected={activeDraw === 'men'}
          className={`tab-btn ${activeDraw === 'men' ? 'tab-btn--active' : ''}`}
          onClick={() => onSelectDraw('men')}
        >
          Men's
        </button>
        <button
          role="tab"
          aria-selected={activeDraw === 'women'}
          className={`tab-btn ${activeDraw === 'women' ? 'tab-btn--active' : ''}`}
          onClick={() => onSelectDraw('women')}
        >
          Women's
        </button>
      </div>

      <div className="app-header__right">
        {champion && (
          <div className="champion-badge">
            <span className="champion-badge__trophy">🏆</span>
            <span>
              {champion.flag} {champion.name}
            </span>
          </div>
        )}
        <button className="reset-btn" onClick={onReset}>
          Reset
        </button>
      </div>
    </header>
  );
}
