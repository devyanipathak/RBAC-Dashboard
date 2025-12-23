import LogoutButton from "./LogoutButton";
import "./Dashboard.css";

const DashboardLayout = ({ title, children }) => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>{title}</h2>
        <LogoutButton />
      </header>

      <main className="dashboard-content">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
