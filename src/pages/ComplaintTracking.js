import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  IconButton,
  TextField,
  MenuItem,
  Paper,
  Divider,
  useTheme,
  useMediaQuery,
  Alert,
} from '@mui/material';
import {
  FilterList as FilterIcon,
  Search as SearchIcon,
  Circle as CircleIcon,
} from '@mui/icons-material';
import { complaintService } from '../services/complaintService';
import LoadingState from '../components/LoadingState';
import AppBar from '../components/AppBar';

const ComplaintTracking = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        setLoading(true);
        const data = await complaintService.getComplaints({
          search: searchTerm,
          status: statusFilter !== 'All' ? statusFilter : undefined,
        });
        setComplaints(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Debounce the API call when searching
    const timeoutId = setTimeout(fetchComplaints, 500);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, statusFilter]);

  if (loading && complaints.length === 0) {
    return (
      <>
        <AppBar title="Track Complaints" />
        <Container maxWidth="lg" sx={{ py: 2 }}>
          <LoadingState message="Loading complaints..." />
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AppBar title="Track Complaints" />
        <Container maxWidth="lg" sx={{ py: 2 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        </Container>
      </>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return theme.palette.warning.main;
      case 'In Progress':
        return theme.palette.info.main;
      case 'Resolved':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return theme.palette.error.main;
      case 'Medium':
        return theme.palette.warning.main;
      case 'Low':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };

  // Ensure complaints is always an array before filtering
  const filteredComplaints = Array.isArray(complaints)
    ? complaints.filter((complaint) => {
        const matchesSearch =
          (complaint.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
          (complaint.description?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || complaint.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
    : [];

  return (
    <>
      <AppBar title="Track Complaints" />
      <Container maxWidth="lg" sx={{ py: 2 }}>
        {/* Search and Filter Section */}
        <Paper
          elevation={1}
          sx={{
            p: 2,
            mb: 2,
            position: 'sticky',
            top: isMobile ? 56 : 64,
            zIndex: 1,
            backgroundColor: 'background.paper',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              size="small"
            />
            <TextField
              select
              fullWidth
              variant="outlined"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              InputProps={{
                startAdornment: <FilterIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              size="small"
            >
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="Resolved">Resolved</MenuItem>
            </TextField>
          </Box>
        </Paper>

        {/* Complaints List */}
        <List sx={{ p: 0 }}>
          {filteredComplaints.map((complaint, index) => (
            <React.Fragment key={complaint.id}>
              <ListItem
                component={Paper}
                elevation={1}
                sx={{
                  mb: 2,
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  p: 2,
                }}
              >
                <Box sx={{ width: '100%', mb: 1 }}>
                  <Typography variant="subtitle1" component="div" fontWeight="bold">
                    {complaint.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Room {complaint.roomNumber} • {complaint.submittedTime}
                  </Typography>
                </Box>
                
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 2,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {complaint.description}
                </Typography>

                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    gap: 1,
                    flexWrap: 'wrap',
                  }}
                >
                  <Chip
                    size="small"
                    label={complaint.status}
                    icon={<CircleIcon sx={{ fontSize: '12px !important' }} />}
                    sx={{
                      '& .MuiChip-icon': {
                        color: getStatusColor(complaint.status),
                      },
                    }}
                  />
                  <Chip
                    size="small"
                    label={complaint.priority}
                    icon={<CircleIcon sx={{ fontSize: '12px !important' }} />}
                    sx={{
                      '& .MuiChip-icon': {
                        color: getPriorityColor(complaint.priority),
                      },
                    }}
                  />
                  <Chip
                    size="small"
                    label={complaint.category}
                  />
                </Box>
              </ListItem>
            </React.Fragment>
          ))}
        </List>

        {filteredComplaints.length === 0 && (
          <Box
            sx={{
              textAlign: 'center',
              py: 4,
            }}
          >
            <Typography color="text.secondary">
              No complaints found matching your criteria
            </Typography>
          </Box>
        )}
      </Container>
    </>
  );
};

export default ComplaintTracking;