import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Menu,
  MenuItem,
  Avatar,
  Tooltip,
} from "@mui/material";

import {
  AccountBalance,
  Menu as MenuIcon,
} from "@mui/icons-material";

export default function Navbar({ username = "Guest" }) {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = () => {
    handleCloseUserMenu();
    navigate("/");
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#0f172a",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "none",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>

          {/* Desktop Logo */}
          <AccountBalance sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
          <Typography
            variant="h6"
            component="button"
            onClick={() => navigate("/")}
            sx={{
              display: { xs: "none", md: "flex" },
              fontWeight: 700,
              letterSpacing: ".05rem",
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            FinTrust Loan System
          </Typography>

          {/* Mobile Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton color="inherit" onClick={handleOpenNavMenu}>
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
            >
              <MenuItem onClick={() => { handleCloseNavMenu(); navigate("/"); }}>
                Home
              </MenuItem>
              <MenuItem onClick={() => { handleCloseNavMenu(); navigate("/dashboard"); }}>
                Dashboard
              </MenuItem>
              <MenuItem onClick={() => { handleCloseNavMenu(); navigate("/loans"); }}>
                Loans
              </MenuItem>
            </Menu>
          </Box>

          {/* Mobile Logo */}
          <AccountBalance sx={{ display: { xs: "flex", md: "none" }, mr: 1 }} />
          <Typography
            variant="h6"
            component="button"
            onClick={() => navigate("/")}
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
              fontWeight: 700,
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            FinTrust
          </Typography>

          {/* Desktop Navigation */}
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, ml: 4 }}>
            <Button
              onClick={() => navigate("/")}
              sx={{ color: "white", mx: 1 }}
            >
              Home
            </Button>

            <Button
              onClick={() => navigate("/dashboard")}
              sx={{ color: "white", mx: 1 }}
            >
              Dashboard
            </Button>

            <Button
              onClick={() => navigate("/loans")}
              sx={{ color: "white", mx: 1 }}
            >
              Loans
            </Button>
          </Box>

          {/* Right Side User */}
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Account">
              <IconButton onClick={handleOpenUserMenu}>
                <Avatar sx={{ bgcolor: "#2563eb" }}>
                  {username.charAt(0)}
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem disabled>
                Signed in as {username}
              </MenuItem>
              <MenuItem onClick={() => navigate("/profile")}>
                Profile
              </MenuItem>
              <MenuItem onClick={handleLogout} sx={{ color: "red" }}>
                Logout
              </MenuItem>
            </Menu>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}