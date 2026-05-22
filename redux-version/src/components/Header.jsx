import RenderCount from "./RenderCount.jsx";
import UserInfo from "./UserInfo.jsx";
import CartItemCount from "./CartItemCount.jsx";
import ThemeSwitcher from "./ThemeSwitcher.jsx";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">
          <span className="logo-mark" aria-hidden="true" />
          <div>
            <p className="logo-name">Partnr</p>
            <p className="logo-tag">GPP</p>
          </div>
        </div>
        <nav className="nav" aria-label="Primary">
          <a className="active" href="#dashboard">
            Dashboard
          </a>
          <a href="#skill-graph">Skill Graph</a>
          <a href="#profile">Profile</a>
        </nav>
      </div>
      <div className="header-actions">
        <ThemeSwitcher />
        <CartItemCount />
        <UserInfo />
      </div>
      <RenderCount label="Header render count" />
    </header>
  );
}
