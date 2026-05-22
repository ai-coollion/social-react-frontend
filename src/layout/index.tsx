import { Outlet } from 'react-router-dom';

import { Box } from '@mui/material';

import Footer from './footer';
import Header from './header';

const MainLayout = () => {
  return (
    <>
      <Header />
      <Box
        component="main"
        sx={{
          minHeight: 'calc(100vh - 80px)',
          paddingTop: '120px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Outlet />
      </Box>
      <Footer />
    </>
  );
};

export default MainLayout;
