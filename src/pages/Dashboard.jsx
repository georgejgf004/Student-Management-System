import { useState } from "react";
import {
  Button,
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
} from "@mui/material";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Dashboard() {
  const [students, setStudents] = useLocalStorage("students", []);
  const [openForm, setOpenForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // For view dialog
  const [viewStudent, setViewStudent] = useState(null);
  const [viewOpen, setViewOpen] = useState(false);

  // Profile menu state
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // Clear any authentication/localStorage info if applicable
    localStorage.removeItem("authToken"); // example
    alert("Logged out successfully!");
    setAnchorEl(null);
    // Redirect to login page (adjust as per your routing)
    window.location.href = "/";
  };

  // Add or update student
  const handleAdd = (student) => {
    const exists = students.find((s) => s.id === student.id);
    if (exists) {
      setStudents(students.map((s) => (s.id === student.id ? student : s)));
    } else {
      setStudents([...students, student]);
    }
  };

  const handleDelete = (id) => setStudents(students.filter((s) => s.id !== id));

  // Open edit form with student data
  const handleEdit = (student) => {
    setEditingStudent(student);
    setOpenForm(true);
  };

  // Open view dialog
  const handleView = (student) => {
    setViewStudent(student);
    setViewOpen(true);
  };

  const handleFormClose = () => {
    setOpenForm(false);
    setEditingStudent(null);
  };

  const handleViewClose = () => {
    setViewOpen(false);
    setViewStudent(null);
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1400px",
        mx: "auto", // center container
        p: 2,
      }}
    >
      {/* Title + Buttons + Profile */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
          alignItems: "center",
        }}
      >
        <Typography variant="h5" fontWeight={700}>
          Dashboard
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button
            variant="contained"
            onClick={() => {
              setEditingStudent(null);
              setOpenForm(true);
            }}
            sx={{
              px: 3,
              py: 1.3,
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: "8px",
              background: "#3b5bfd",
            }}
          >
            + Add Student
          </Button>

          {/* Profile Avatar */}
          <IconButton onClick={handleProfileClick} size="large" sx={{ p: 0 }}>
            <Avatar sx={{ bgcolor: "#3b5bfd" }}>U</Avatar>
          </IconButton>

          {/* Profile Menu */}
          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Overview Cards */}
      <Box
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 4,
          background: "linear-gradient(135deg, #afc3e9ff 0%, #f5f8ff 100%)",
        }}
      >
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600}>
                  Total Students
                </Typography>
                <Typography variant="h4" fontWeight={700} sx={{ mt: 1 }}>
                  {students.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600}>
                  Departments
                </Typography>
                <Typography variant="h4" fontWeight={700} sx={{ mt: 1 }}>
                  {new Set(students.map((s) => s.department)).size}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Add / Edit Form */}
      <StudentForm
        open={openForm}
        handleClose={handleFormClose}
        onSubmit={handleAdd}
        student={editingStudent}
      />

      {/* View Dialog */}
      <Dialog open={viewOpen} onClose={handleViewClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: "bold" }}>Student Details</DialogTitle>
        <DialogContent dividers>
          {viewStudent && (
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 1.5, py: 1 }}
            >
              <Typography>
                <strong>Name:</strong> {viewStudent.name}
              </Typography>
              <Typography>
                <strong>Age:</strong> {viewStudent.age}
              </Typography>
              <Typography>
                <strong>Department:</strong> {viewStudent.department}
              </Typography>
              <Typography>
                <strong>Email:</strong> {viewStudent.email}
              </Typography>
              <Typography>
                <strong>Gender:</strong> {viewStudent.gender}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleViewClose}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Student Table */}
      <Card elevation={3} sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
            Student List
          </Typography>
          <StudentTable
            students={students}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onView={handleView}
          />
        </CardContent>
      </Card>
    </Box>
  );
}
