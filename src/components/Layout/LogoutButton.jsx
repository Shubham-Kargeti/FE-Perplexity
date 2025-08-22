export default function LogoutButton({ onLogout }) {
  return (
    <button className="logout-btn" onClick={() => {
      localStorage.removeItem("token");
      onLogout();
    }}>
      Logout
    </button>
  );
}
