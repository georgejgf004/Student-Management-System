import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  Typography,
} from "@mui/material";

export default function StudentForm({ open, handleClose, onSubmit, student }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");

  // When the dialog opens or the student prop changes, populate the form
  useEffect(() => {
    if (student) {
      setName(student.name || "");
      setAge(student.age || "");
      setDepartment(student.department || "");
      setEmail(student.email || "");
      setGender(student.gender || "");
    } else {
      // if adding new student, clear fields
      setName("");
      setAge("");
      setDepartment("");
      setEmail("");
      setGender("");
    }
  }, [student, open]);

  const handleSubmit = () => {
    if (!name || !age || !department || !email || !gender) {
      alert("Please fill all fields");
      return;
    }

    onSubmit({
      id: student ? student.id : Date.now(),
      name,
      age,
      department,
      email,
      gender,
    });

    handleClose();
    // clearing handled by effect when student becomes null / dialog closes
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: { borderRadius: "14px", padding: "10px", minWidth: 450 },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: "bold",
          fontSize: "1.4rem",
          textAlign: "center",
          pb: 1,
        }}
      >
        {student ? "Edit Student" : "Add Student"}
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            mt: 1,
          }}
        >
          <TextField
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            fullWidth
          />

          <FormControl fullWidth>
            <InputLabel>Department</InputLabel>
            <Select
              value={department}
              label="Department"
              onChange={(e) => setDepartment(e.target.value)}
            >
              <MenuItem value="COMPUTER SCIENCE">COMPUTER SCIENCE</MenuItem>
              <MenuItem value="PHYSICS">PHYSICS</MenuItem>
              <MenuItem value="CHEMISTRY">CHEMISTRY</MenuItem>
              <MenuItem value="MATHEMATICS">MATHEMATICS</MenuItem>
              <MenuItem value="BIOLOGY">BIOLOGY</MenuItem>
              <MenuItem value="ENGLISH">ENGLISH</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Email"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <FormControl>
            <Typography sx={{ fontSize: "0.9rem", mb: 0.5, color: "#555" }}>
              Gender
            </Typography>

            <RadioGroup
              row
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <FormControlLabel value="Male" control={<Radio />} label="Male" />
              <FormControlLabel
                value="Female"
                control={<Radio />}
                label="Female"
              />
            </RadioGroup>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleClose}
          sx={{
            textTransform: "none",
            fontWeight: "bold",
            color: "#555",
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            textTransform: "none",
            fontWeight: "bold",
            backgroundColor: "#1976d2",
            px: 3,
            ":hover": { backgroundColor: "#125ea8" },
          }}
        >
          {student ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
