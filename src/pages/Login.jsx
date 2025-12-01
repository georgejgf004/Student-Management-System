import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MailIcon from "@mui/icons-material/Mail";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (email === "georgejgf004@gmail.com" && password === "969857") {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#7db9ff,#9ab8ff,#bcd4ff)",
        overflow: "hidden",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          width: 420,
          borderRadius: 4,
          textAlign: "center",
          backdropFilter: "blur(6px)",
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, mb: 3, fontFamily: "Poppins" }}
        >
          Login Page
        </Typography>

        <form
          onSubmit={handleLogin}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {/* EMAIL */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailIcon sx={{ color: "#4a4a4a" }} />
                </InputAdornment>
              ),
            }}
          />

          {/* PASSWORD */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: "#4a4a4a" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  {showPassword ? (
                    <VisibilityOffIcon
                      sx={{ cursor: "pointer", color: "#4a4a4a" }}
                      onClick={() => setShowPassword(false)}
                    />
                  ) : (
                    <VisibilityIcon
                      sx={{ cursor: "pointer", color: "#4a4a4a" }}
                      onClick={() => setShowPassword(true)}
                    />
                  )}
                </InputAdornment>
              ),
            }}
          />

          {/* FORGOT PASSWORD */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              color: "#1a73e8",
              cursor: "pointer",
              "&:hover": { textDecoration: "underline" },
            }}
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </Typography>

          {/* LOGIN BUTTON */}
          <Button
            type="submit"
            variant="contained"
            sx={{
              mt: 2,
              p: 1.2,
              borderRadius: 2,
              fontWeight: 700,
              background: "linear-gradient(135deg,#005bff,#006aff,#007bff)",
              boxShadow: "0px 6px 20px rgba(0,0,0,0.2)",
              "&:hover": {
                background: "linear-gradient(135deg,#004bdb,#005beb,#006cff)",
              },
            }}
          >
            LOGIN
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
