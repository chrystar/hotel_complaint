import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Paper,
  Stepper,
  Step,
  StepLabel,
  useTheme,
  useMediaQuery,
  Alert,
} from '@mui/material';
import { complaintService } from '../services/complaintService';
import {
  Send as SendIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar';

const SubmitComplaint = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    category: '',
    priority: '',
    roomNumber: '',
    title: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const categories = [
    'Maintenance',
    'Room Service',
    'Housekeeping',
    'Noise',
    'Temperature',
    'Internet',
    'Security',
    'Other',
  ];

  const priorities = [
    { value: 'Low', label: 'Low - Minor inconvenience' },
    { value: 'Medium', label: 'Medium - Affects comfort' },
    { value: 'High', label: 'High - Urgent attention needed' },
  ];

  const steps = ['Basic Info', 'Details', 'Review'];

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 0:
        if (!formData.category) newErrors.category = 'Please select a category';
        if (!formData.priority) newErrors.priority = 'Please select priority level';
        if (!formData.roomNumber) {
          newErrors.roomNumber = 'Please enter room number';
        } else if (!/^\d+$/.test(formData.roomNumber)) {
          newErrors.roomNumber = 'Please enter a valid room number';
        }
        break;
      case 1:
        if (!formData.title) {
          newErrors.title = 'Please enter a title';
        } else if (formData.title.length < 5) {
          newErrors.title = 'Title must be at least 5 characters long';
        }
        if (!formData.description) {
          newErrors.description = 'Please provide a description';
        } else if (formData.description.length < 20) {
          newErrors.description = 'Description must be at least 20 characters long';
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async () => {
    try {
      await complaintService.createComplaint(formData);
      setSubmitSuccess(true);
      setTimeout(() => {
        navigate('/complaint-tracking');
      }, 2000);
    } catch (error) {
      setErrors({
        submit: error.message || 'Failed to submit complaint. Please try again.',
      });
    }
  };

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: undefined,
      });
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              select
              fullWidth
              label="Category"
              value={formData.category}
              onChange={handleInputChange('category')}
              error={!!errors.category}
              helperText={errors.category}
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              fullWidth
              label="Priority"
              value={formData.priority}
              onChange={handleInputChange('priority')}
              error={!!errors.priority}
              helperText={errors.priority}
            >
              {priorities.map((priority) => (
                <MenuItem key={priority.value} value={priority.value}>
                  {priority.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              label="Room Number"
              value={formData.roomNumber}
              onChange={handleInputChange('roomNumber')}
              error={!!errors.roomNumber}
              helperText={errors.roomNumber}
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
            />
          </Box>
        );

      case 1:
        return (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Title"
              placeholder="Brief summary of the issue"
              value={formData.title}
              onChange={handleInputChange('title')}
              error={!!errors.title}
              helperText={errors.title}
            />

            <TextField
              fullWidth
              label="Description"
              placeholder="Please provide detailed information about your complaint"
              multiline
              rows={4}
              value={formData.description}
              onChange={handleInputChange('description')}
              error={!!errors.description}
              helperText={errors.description}
            />
          </Box>
        );

      case 2:
        return (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="h6" gutterBottom>
              Review Your Complaint
            </Typography>
            
            <Paper sx={{ p: 2 }} variant="outlined">
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Category
                  </Typography>
                  <Typography variant="body1">{formData.category}</Typography>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Priority
                  </Typography>
                  <Typography variant="body1">{formData.priority}</Typography>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Room Number
                  </Typography>
                  <Typography variant="body1">{formData.roomNumber}</Typography>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Title
                  </Typography>
                  <Typography variant="body1">{formData.title}</Typography>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Description
                  </Typography>
                  <Typography variant="body1">{formData.description}</Typography>
                </Box>
              </Box>
            </Paper>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <AppBar title="Submit Complaint" />
      <Container maxWidth="sm" sx={{ py: 3 }}>
        {submitSuccess ? (
          <Alert severity="success" sx={{ mb: 2 }}>
            Your complaint has been submitted successfully! Redirecting to tracking page...
          </Alert>
        ) : (
          <Box sx={{ width: '100%' }}>
            <Stepper
              activeStep={activeStep}
              alternativeLabel={!isMobile}
              orientation={isMobile ? 'vertical' : 'horizontal'}
              sx={{ mb: 4 }}
            >
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            <Paper
              sx={{
                p: 3,
                mb: 3,
              }}
            >
              {renderStepContent(activeStep)}
            </Paper>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={handleBack}
                disabled={activeStep === 0}
                startIcon={<ArrowBackIcon />}
                sx={{ flex: 1 }}
              >
                Back
              </Button>
              
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  endIcon={<SendIcon />}
                  sx={{ flex: 1 }}
                >
                  Submit
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ flex: 1 }}
                >
                  Next
                </Button>
              )}
            </Box>
          </Box>
        )}
      </Container>
    </>
  );
};

export default SubmitComplaint;