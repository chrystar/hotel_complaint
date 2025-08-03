import React, { useState } from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  TextField,
  InputAdornment,
} from '@mui/material';
import { Hotel as HotelIcon, Search as SearchIcon } from '@mui/icons-material';

const HotelSelector = ({ value, onChange, required = true, size = "medium", sx = {} }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Sample hotel data - replace with API call
  const hotels = [
    { id: 1, name: 'Grand Plaza Hotel', location: 'Downtown' },
    { id: 2, name: 'Seaside Resort', location: 'Beachfront' },
    { id: 3, name: 'Business Center Hotel', location: 'Financial District' },
    { id: 4, name: 'Airport Hotel', location: 'Near Airport' },
    { id: 5, name: 'Mountain View Lodge', location: 'Mountain Area' },
    { id: 6, name: 'City Center Hotel', location: 'City Center' },
  ];

  // Filter hotels based on search term
  const filteredHotels = hotels.filter(hotel =>
    hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hotel.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <FormControl 
      fullWidth 
      required={required}
      size={size}
      sx={sx}
    >
      <InputLabel>Select Hotel</InputLabel>
      <Select
        value={value}
        onChange={onChange}
        label="Select Hotel"
        name="hotelId"
        sx={{ borderRadius: 1 }}
        onOpen={() => setSearchTerm('')}
      >
        <MenuItem sx={{ p: 0 }}>
          <TextField
            fullWidth
            placeholder="Search hotels..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
              sx: { border: 'none', '& fieldset': { border: 'none' } }
            }}
            sx={{ p: 1 }}
          />
        </MenuItem>
        {filteredHotels.map((hotel) => (
          <MenuItem key={hotel.id} value={hotel.id}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <HotelIcon sx={{ fontSize: 16, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {hotel.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {hotel.location}
                </Typography>
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default HotelSelector; 