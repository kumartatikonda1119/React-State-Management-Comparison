import RenderCount from "./RenderCount.jsx";
import { useUser } from "../state/hooks.js";

export default function UserInfo() {
  const { name, isLoggedIn, login, logout } = useUser();
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="user-info">
      <div className="user-avatar" aria-hidden="true">
        {initials}
      </div>
      <div className="user-meta">
        <span className="user-name">{name}</span>
        <span className="user-status">{isLoggedIn ? "Active" : "Guest"}</span>
      </div>
      <button
        type="button"
        className="link-button"
        onClick={isLoggedIn ? logout : login}
      >
        {isLoggedIn ? "Log out" : "Log in"}
      </button>
      <RenderCount label="UserInfo render count" />
    </div>
  );
}
