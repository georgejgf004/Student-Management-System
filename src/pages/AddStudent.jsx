import React, { useState, useEffect } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";

export default function AddStudentForm({ onSubmit, onClose, editData }) {
  const [data, setData] = useState({
    id: Date.now(),
    name: "",
    age: "",
    dept: "",
    email: "",
    gender: "",
  });

  useEffect(() => {
    if (editData) setData(editData);
  }, [editData]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.overlay}>
      <Card style={styles.card}>
        <Typography variant="h5" mb={2}>
          {editData ? "Edit Student" : "Add Student"}
        </Typography>

        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={data.name}
          onChange={handleChange}
        />
        <TextField
          label="Age"
          name="age"
          fullWidth
          margin="normal"
          value={data.age}
          onChange={handleChange}
        />
        <TextField
          label="Department"
          name="dept"
          fullWidth
          margin="normal"
          value={data.dept}
          onChange={handleChange}
        />
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={data.email}
          onChange={handleChange}
        />
        <TextField
          label="Gender"
          name="gender"
          fullWidth
          margin="normal"
          value={data.gender}
          onChange={handleChange}
        />

        <div style={{ marginTop: 20 }}>
          <Button variant="contained" onClick={() => onSubmit(data)}>
            Save
          </Button>
          <Button style={{ marginLeft: 10 }} onClick={onClose}>
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 420,
    padding: 30,
    borderRadius: 16,
  },
};
