import { NavLink } from 'react-router-dom';

const menu = [
  { to: '/', label: 'Ana Sayfa', icon: '🏛️' },
  { to: '/events', label: 'Etkinlikler', icon: '📅' },
  { to: '/admin', label: 'Yönetim', icon: '🛠️' },
  { to: '/login', label: 'Giriş', icon: '🔐' },
];

function Navigation() {
  return (
    <nav className="app-nav" aria-label="Ana Gezinti">
      <div className="nav-container">
        {menu.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav-item">
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;
