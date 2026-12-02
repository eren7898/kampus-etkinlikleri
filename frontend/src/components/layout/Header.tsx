function Header() {
  return (
    <header className="app-header site-baslik">
      <div className="header-container">
        <div className="header-brand">
          <div className="header-logo" aria-hidden="true">
            🎓
          </div>
          <div className="header-title-block">
            <h1>Kampüs Etkinlikleri</h1>
            <p>Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.</p>
          </div>
        </div>

        <div className="header-user">
          <div className="student-badge">
            <span>Öğrenci: Eren Cem Çelik • 2321032014</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
