import { Container, Typography, Box } from '@mui/material';
import UserManagement from './pages/UserManagement/UserManagement';

function App() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box mb={4}>
        <Typography variant="h4" component="h1" fontWeight={600}>
          User Management
        </Typography>
      </Box>
      <UserManagement />
    </Container>
  );
}

export default App;
