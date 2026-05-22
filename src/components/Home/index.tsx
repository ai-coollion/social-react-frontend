import { FC } from 'react';

import { Box } from '@mui/material';

const Home: FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: '32px',
        textAlign: 'center',
      }}
    >
      <h1>Welcome to Leo Social</h1>
      <Box
        component="img"
        src="./assets/image/logo.png"
        alt="Logo image"
        sx={{ width: '60%' }}
      />
    </Box>
  );
};

export default Home;
