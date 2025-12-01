import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Toolbar,
  AppBar,
  Typography,
  Box,
  Avatar,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import GroupsIcon from "@mui/icons-material/Groups";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Link } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar({ children }) {
  return (
    <Box sx={{ display: "flex" }}>
      {/* TOP NAV BAR */}
      <AppBar
        position="fixed"
        elevation={1}
        sx={{
          // bgcolor: "#d7e7fcff",
          color: "#000",
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          borderBottom: "1px solid #e0e0e0",
          background: "linear-gradient(130deg, #b7caecff 0%, #f5f8ff 100%)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            STUDENT MANAGEMENT SYSTEM
          </Typography>
        </Toolbar>
      </AppBar>

      {/* LEFT SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            // background: "#bbd4faff",
            background: "linear-gradient(130deg, #b7caecff 0%, #f5f8ff 100%)",
            borderRight: "1px solid #e0e0e0",
          },
        }}
      >
        <Toolbar />

        {/* LOGO SECTION */}
        <Box
          sx={{
            px: 2,
            py: -1,
            textAlign: "center",
            borderBottom: "1px solid #e0e0e0",
            paddingBottom: 3,
            marginBottom: 2,
          }}
        >
          <Avatar
            src="https://www.bing.com/th/id/OIP.H02Tl_7YL5byyUrQWQ3kLAHaFo?w=253&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2" // Replace with your real logo image
            alt="Logo"
            sx={{
              width: 70,
              height: 70,
              mx: "auto",
              mb: 1,
              bgcolor: "#285fc5ff",
            }}
          />
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", color: "#2d2f31" }}
          >
            St. Joseph's College
          </Typography>
        </Box>

        <List>
          {/* Dashboard */}
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard">
              <ListItemIcon>
                <DashboardIcon sx={{ color: "#3b5bfd" }} />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>

          {/* Add Student */}
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/add-student">
              <ListItemIcon>
                <PersonAddIcon sx={{ color: "#3b5bfd" }} />
              </ListItemIcon>
              <ListItemText primary="Add Student" />
            </ListItemButton>
          </ListItem>

          {/* Students List */}
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/students">
              <ListItemIcon>
                <GroupsIcon sx={{ color: "#3b5bfd" }} />
              </ListItemIcon>
              <ListItemText primary="Students List" />
            </ListItemButton>
          </ListItem>

          {/* Reports */}
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <MenuBookIcon sx={{ color: "#3b5bfd" }} />
              </ListItemIcon>
              <ListItemText primary="Reports" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          // bgcolor: "#e2edf8ff",
          minHeight: "100vh",
          width: "70rem",
          minWidth: "50px",
          paddingTop: "80px",
        }}
      >
        <Toolbar />
        <Box
          sx={{
            width: "100%",
            maxWidth: "1200px",
            mx: "auto",
            mt: 4,
            background: "white",
            p: 4,
            borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
