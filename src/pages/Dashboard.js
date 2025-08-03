import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  useTheme,
  useMediaQuery,
  Alert,
} from "@mui/material";
import { complaintService } from "../services/complaintService";
import LoadingState from "../components/LoadingState";
import {
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Assignment as AssignmentIcon,
  Speed as SpeedIcon,
  Notifications as NotificationsIcon,
  Add as AddIcon,
  Visibility as VisibilityIcon,
  Chat as ChatIcon,
  Star as StarIcon,
} from "@mui/icons-material";
import AppBar from "../components/AppBar";
import ChatSupport from "../components/ChatSupport";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const [metrics, setMetrics] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quickActions] = useState([
    {
      title: "Submit New Complaint",
      description: "Report a new issue or concern",
      icon: <AddIcon />,
      color: "#1976d2",
      action: () => navigate("/submit-complaint"),
    },
    {
      title: "Track Complaints",
      description: "View status of your complaints",
      icon: <VisibilityIcon />,
      color: "#2e7d32",
      action: () => navigate("/complaint-tracking"),
    },
    {
      title: "Contact Support",
      description: "Get immediate assistance",
      icon: <ChatIcon />,
      color: "#ed6c02",
      action: () => {
        // This will be handled by the ChatSupport component
        // The floating action button will be visible
      },
    },
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [metricsData, complaintsData] = await Promise.all([
          complaintService.getDashboardMetrics(),
          complaintService.getComplaints({ limit: 4, sort: 'createdAt:desc' }),
        ]);
        setMetrics(metricsData);
        setRecentComplaints(complaintsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "In Progress":
        return "info";
      case "Resolved":
        return "success";
      default:
        return "default";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "error";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return <ScheduleIcon />;
      case "In Progress":
        return <AssignmentIcon />;
      case "Resolved":
        return <CheckCircleIcon />;
      default:
        return <WarningIcon />;
    }
  };

  if (loading) {
    return (
      <>
        <AppBar title="Dashboard" />
        <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
          <LoadingState message="Loading dashboard data..." />
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AppBar title="Dashboard" />
        <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        </Container>
      </>
    );
  }

  return (
    <>
      <AppBar title="Dashboard" />
      <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
        <ChatSupport />
        {/* Landing Page with Black Background */}
        <Box
          sx={{
            minHeight: "80vh",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: { xs: 6, md: 10 },
          }}
        >
          <Typography
            variant="h4"
            component="h2"
            gutterBottom
            color="black"
            fontWeight="bold"
            textAlign="center"
          >
          Welcome to Your Complaint Dashboard
          </Typography>
          <Box sx={{ height: { xs: 24, md: 32 } }} />

          <Box maxWidth="sm" width="100%" mb={5}>
            <Typography
              variant="h6"
              fontWeight="regular"
              fontSize={{ xs: "1rem", md: "1.25rem" }}
              textAlign="center"
              color="grey.800"
              component="h2"
              gutterBottom
            >
              Here you can quickly view the most recent complaints submitted,
              track their status, and stay updated on all ongoing issues within
              your hotel. Stay informed and take action to ensure the best guest
              experience.
            </Typography>
          </Box>

          <Box
            maxWidth="xs"
            width="100%"
            sx={{
              bgcolor: "white",
              borderRadius: 3,
              boxShadow: 2,
              p: { xs: 3, md: 4 },
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              component="h2"
              gutterBottom
              color="black"
              fontWeight="bold"
              textAlign="center"
            >
              Quick Actions
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outlined"
                  fullWidth
                  startIcon={action.icon}
                  onClick={action.action}
                  sx={{
                    justifyContent: "flex-start",
                    py: 1.5,
                    borderColor: action.color,
                    color: action.color,
                    backgroundColor: "transparent",
                    "&:hover": {
                      borderColor: action.color,
                      backgroundColor: `${action.color}10`,
                    },
                  }}
                >
                  <Box sx={{ textAlign: "left" }}>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 600, color: "black" }}
                    >
                      {action.title}
                    </Typography>
                    <Typography variant="caption" color="grey.400">
                      {action.description}
                    </Typography>
                  </Box>
                </Button>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default Dashboard;