import React, { useState } from "react";
import { TextField, Button, Paper, Typography, Alert } from "@mui/material";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./firebaseConfig";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const q = query(collection(db, "users"), where("email", "==", email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userDoc = { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };

        if (userDoc.role === "admin") {
          localStorage.setItem("adminName", userDoc.name || "Admin");
          localStorage.setItem("adminRole", userDoc.role);
          navigate("/dashboard");
        } else {
          setError("Access denied. Not an admin.");
        }
      } else {
        setError("No user found with that email.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong.");
    }
  };

  return (
    <Paper
      elevation={2}
      style={{
        maxWidth: 360,
        margin: "5rem auto",
        textAlign: "center",
      }}
    >
      <Typography variant="h6" gutterBottom color="primary">
        Admin Login
      </Typography>

      {error && (
        <Alert severity="error" style={{ marginBottom: "1rem" }}>
          {error}
        </Alert>
      )}

      <TextField
        size="small"  // ✅ compact
        label="Email"
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleLogin}
        sx={{ mt: 2 }}
      >
        Login
      </Button>
    </Paper>
  );
}
