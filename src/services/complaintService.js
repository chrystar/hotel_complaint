import { API_BASE_URL, getHeaders, handleResponse, handleError } from './config';

export const complaintService = {
  // Get dashboard metrics
  getDashboardMetrics: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints`, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  },

  // Get all complaints
  getComplaints: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(
        `${API_BASE_URL}/complaints${queryParams ? `?${queryParams}` : ''}`,
        {
          method: 'GET',
          headers: getHeaders(),
        }
      );
      return handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  },

  // Get a single complaint by ID
  getComplaintById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  },

  // Create a new complaint
  createComplaint: async (complaintData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(complaintData),
      });
      return handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  },

  // Update a complaint
  updateComplaint: async (id, updateData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updateData),
      });
      return handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  },
};