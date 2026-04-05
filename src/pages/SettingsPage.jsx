import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/slices/themeSlice';
import {
  Box, Typography, Card, CardContent, Grid, Avatar, Divider,
  List, ListItem, ListItemText, Switch, Chip,
} from '@mui/material';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const themeMode = useSelector((state) => state.theme.mode);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Settings</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: 28, fontWeight: 700 }}>
                {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
              </Avatar>
              <Typography variant="h5" fontWeight={600}>{user?.name}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{user?.email}</Typography>
              <Chip label={user?.role} color="primary" sx={{ mt: 1.5 }} />
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Preferences</Typography>
              <Divider sx={{ mb: 1 }} />
              <List disablePadding>
                <ListItem>
                  <ListItemText primary="Email Notifications" secondary="Receive email alerts for important updates" />
                  <Switch defaultChecked />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText primary="Push Notifications" secondary="Receive push notifications in browser" />
                  <Switch defaultChecked />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText primary="Dark Mode" secondary="Toggle dark theme" />
                  <Switch checked={themeMode === 'dark'} onChange={() => dispatch(toggleTheme())} />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText primary="Two-Factor Authentication" secondary="Add an extra layer of security" />
                  <Switch />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
