import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, IconButton, Badge } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig"; // ✅ adjust path
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [adminName, setAdminName] = useState("");
  const [pendingCount, setPendingCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem("adminName");
    if (name) {
      setAdminName(name);
    }

    // 🔥 Fetch pending salons count
    const fetchPending = async () => {
      try {
        const q = query(collection(db, "salons"), where("status", "==", "pending"));
        const snapshot = await getDocs(q);
        setPendingCount(snapshot.size); // count of pending salons
      } catch (error) {
        console.error("Error fetching pending salons:", error);
      }
    };

    fetchPending();
  }, []);

  return (
    <AppBar
      position="static"
      color="primary"
      elevation={1}
      sx={{ padding: "0 1rem" }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Welcome message */}
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 500 }}>
          Welcome, {adminName || "Admin"}
        </Typography>

        {/* Right side icons */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Notifications */}
          <IconButton
            color="inherit"
            onClick={() => navigate("/dashboard")}
            sx={{ p: 0.5 }}
          >
            <Badge badgeContent={pendingCount} color="error" max={9}>
              <NotificationsIcon fontSize="small" /> {/* ✅ smaller */}
            </Badge>
          </IconButton>

          {/* Settings */}
          <IconButton color="inherit" sx={{ p: 0.5 }}>
            <SettingsIcon fontSize="small" /> {/* ✅ smaller */}
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
}
