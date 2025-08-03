import React, { useState } from 'react';
import {
  AppBar as MuiAppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  useTheme,
  useMediaQuery,
  Menu,
  MenuItem,
  Avatar,
} from '@mui/material';
import {
  AccountCircle as AccountIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const AppBar = ({ title = "Hotel Complaint System" }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const handleAccountMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAccountMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    handleAccountMenuClose();
    handleMobileMenuClose();
  };

  const handleAccountClick = () => {
    // TODO: Navigate to account/profile page
    console.log('Account clicked');
    handleAccountMenuClose();
    handleMobileMenuClose();
  };

  return (
    <MuiAppBar 
      position="static" 
      sx={{ 
        backgroundColor: 'white',
        color: 'text.primary',
        boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
        borderBottom: '1px solid #e5e7eb',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Left side - Account and Logout buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                onClick={handleMobileMenuOpen}
                sx={{ 
                  border: '1px solid #6366f1',
                  borderRadius: 1,
                  '&:hover': {
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                  }
                }}
              >
                <MenuIcon />
              </IconButton>
              
              {/* Mobile Menu */}
              <Menu
                anchorEl={mobileMenuAnchor}
                open={Boolean(mobileMenuAnchor)}
                onClose={handleMobileMenuClose}
                PaperProps={{
                  sx: {
                    mt: 1,
                    minWidth: 200,
                  }
                }}
              >
                <MenuItem onClick={handleAccountClick}>
                  <AccountIcon sx={{ mr: 1 }} />
                  Account
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <LogoutIcon sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                variant="outlined"
                startIcon={<AccountIcon />}
                onClick={handleAccountClick}
                sx={{
                  borderColor: '#6366f1',
                  color: '#6366f1',
                  '&:hover': {
                    borderColor: '#5457d6',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                  },
                  mr: 1,
                }}
              >
                Account
              </Button>
              
              <Button
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{
                  borderColor: '#6366f1',
                  color: '#6366f1',
                  '&:hover': {
                    borderColor: '#5457d6',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                  },
                }}
              >
                Logout
              </Button>
            </>
          )}
        </Box>

        {/* Right side - Title */}
        <Typography
          variant={isMobile ? "h6" : "h5"}
          component="h1"
          sx={{
            fontWeight: 600,
            color: '#6366f1',
            textAlign: 'center',
            flexGrow: isMobile ? 1 : 0,
          }}
        >
          {title}
        </Typography>

        {/* Spacer for mobile to center title */}
        {isMobile && <Box sx={{ width: 48 }} />}
      </Toolbar>
    </MuiAppBar>
  );
};

export default AppBar; 