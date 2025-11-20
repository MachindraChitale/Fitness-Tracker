import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DownloadIcon from '@mui/icons-material/Download';
import SyncIcon from '@mui/icons-material/Sync';
import Button from '@mui/material/Button';
import { Link, useLocation } from 'react-router-dom';
import Stack from '@mui/material/Stack';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/add-workout', label: 'Add Workout' },
  { to: '/workouts', label: 'Workouts' },
  { to: '/stats', label: 'Stats' },
  { to: '/bmi', label: 'BMI' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/water', label: 'Water' },
  { to: '/sleep', label: 'Sleep' },
  { to: '/plans', label: 'Plans' },
  { to: '/timer', label: 'Timer' },
  { to: '/goals', label: 'Goals' }
];

export default function Header({ data, onSync }) {
  const loc = useLocation();

  function handleExport() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fitpro-data.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.04)', bgcolor: 'background.paper' }}>
      <Toolbar sx={{ display: 'flex', gap: 2 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
          <FitnessCenterIcon sx={{ fontSize: 24 }} />
        </Avatar>

        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            FitPro — PRO Fitness
          </Typography>

          {/* Top navigation buttons */}
          <Stack direction="row" spacing={1} sx={{ ml: 3 }}>
            {navLinks.map(link => (
              <Button
                key={link.to}
                component={Link}
                to={link.to}
                size="small"
                variant={loc.pathname === link.to ? 'contained' : 'text'}
                sx={{
                  color: loc.pathname === link.to ? 'black' : 'text.primary',
                  textTransform: 'none',
                  bgcolor: loc.pathname === link.to ? 'primary.main' : 'transparent',
                }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <Tooltip title="Export data">
            <IconButton onClick={handleExport} color="primary" size="large">
              <DownloadIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Sync (reload from storage)">
            <IconButton onClick={onSync} color="primary" size="large">
              <SyncIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
