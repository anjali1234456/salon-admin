import { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button, Typography, Chip
} from "@mui/material";
import { CheckCircle, Cancel } from "@mui/icons-material";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebaseConfig";

export default function SalonTable() {
  const [salons, setSalons] = useState([]);

  // Fetch salons from Firestore
  useEffect(() => {
    const fetchSalons = async () => {
      const querySnapshot = await getDocs(collection(db, "salons"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSalons(data);
    };
    fetchSalons();
  }, []);

  // Update status in Firestore
  const handleStatusChange = async (id, status) => {
    await updateDoc(doc(db, "salons", id), { status });
    setSalons((prev) =>
      prev.map((salon) =>
        salon.id === id ? { ...salon, status } : salon
      )
    );
  };

  // Status badge
  const renderStatus = (status) => {
    if (status?.toLowerCase() === "approved")
      return (
        <Chip
          icon={<CheckCircle style={{ color: "green" }} />}
          label="Approved"
          color="success"
          variant="outlined"
        />
      );
    if (status?.toLowerCase() === "rejected")
      return (
        <Chip
          icon={<Cancel style={{ color: "red" }} />}
          label="Rejected"
          color="error"
          variant="outlined"
        />
      );
    return <Chip label="Pending" color="warning" variant="outlined" />;
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h5" gutterBottom>
        Salon Requests
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ background: "#f5f5f5" }}>
            <TableRow>
              <TableCell><b>Shop Name</b></TableCell>
              <TableCell><b>Owner</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Phone</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Action</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {salons.map((salon) => (
              <TableRow key={salon.id}>
                <TableCell>{salon.shopName}</TableCell>
                <TableCell>{salon.ownerName}</TableCell>
                <TableCell>{salon.email}</TableCell>
                <TableCell>{salon.phone}</TableCell>
                <TableCell>{renderStatus(salon.status)}</TableCell>
                <TableCell>
                  {/* PENDING CASE */}
                  {(!salon.status || salon.status.toLowerCase() === "pending") && (
                    <>
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        sx={{ mr: 1 }}
                        onClick={() => handleStatusChange(salon.id, "Approved")}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={() => handleStatusChange(salon.id, "Rejected")}
                      >
                        Reject
                      </Button>
                    </>
                  )}

                  {/* APPROVED CASE */}
                  {salon.status?.toLowerCase() === "approved" && (
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleStatusChange(salon.id, "Rejected")}
                    >
                      Reject
                    </Button>
                  )}

                  {/* REJECTED CASE */}
                  {salon.status?.toLowerCase() === "rejected" && (
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      onClick={() => handleStatusChange(salon.id, "Approved")}
                    >
                      Approve
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}

            {salons.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No salon requests found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
