import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom"; // 👈 Outlet import

const Navbar = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    setAnchorEl(null);
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          background: "#2C3E50",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", cursor: "pointer" }}
            onClick={() => navigate("/dashboard")}
          >
            Habit Tracker
          </Typography>

          {/* Menu Items */}
          <Box>
            {[
              { label: "Dashboard", path: "/dashboard" },
              { label: "Habit", path: "/habit" },
              { label: "Progress Report", path: "/progress" },
            ].map((item, index) => (
              <Button
                key={index}
                onClick={() => navigate(item.path)}
                sx={{
                  color: "#fff",
                  fontSize: "16px",
                  marginLeft: "20px",
                  textTransform: "none",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "0%",
                    height: "2px",
                    backgroundColor: "#1ABC9C",
                    transition: "width 0.3s ease",
                  },
                  "&:hover::after": {
                    width: "100%",
                  },
                  "&:hover": {
                    color: "#1ABC9C",
                    background: "transparent",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}

            {/* Profile Icon */}
            <IconButton onClick={handleMenuOpen} sx={{ ml: 2 }}>
              <Avatar sx={{ bgcolor: "#1ABC9C" }}>A</Avatar>
            </IconButton>

            {/* Profile Menu */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* 👇 yahan child routes render honge */}
      <Outlet />
    </>
  );
};

export default Navbar;
