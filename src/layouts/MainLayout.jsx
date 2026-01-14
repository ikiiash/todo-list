import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/MainLayout.css";
import Header from "../components/Header.jsx";

export default function MainLayout() {
  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <Navbar />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
