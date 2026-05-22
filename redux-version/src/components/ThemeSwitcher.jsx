import RenderCount from "./RenderCount.jsx";
import { useUI } from "../state/hooks.js";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useUI();

  return (
    <div className="theme-switcher">
      <button type="button" className="ghost-button" onClick={toggleTheme}>
        Theme: {theme}
      </button>
      <RenderCount label="ThemeSwitcher render count" />
    </div>
  );
}
