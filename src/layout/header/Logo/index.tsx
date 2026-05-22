import { FC } from 'react';

import { Box, Link } from '@mui/material';

import { routers } from '@/configs';
import { colors } from '@/theme';

const Logo: FC = () => {
  return (
    <Box
      component={Link}
      href={routers.Home}
      sx={(theme) => ({
        textDecoration: 'none',
        transition: 'background 0.3s ease-in-out',
        color: colors.dark,
        ...theme.applyStyles('dark', {
          color: colors.light,
        }),
      })}
    >
      <Box
        component="img"
        src="/assets/image/logo.png"
        alt="Logo Image"
        sx={{ width: '50px' }}
      ></Box>
    </Box>
  );
};

export default Logo;
