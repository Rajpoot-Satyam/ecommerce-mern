import { useEffect } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    api.get("/admin/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).catch(() => {
      navigate("/");
    });
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>
      <p>Manage products, users & orders</p>
    </div>
  );
}

export default AdminDashboard;
