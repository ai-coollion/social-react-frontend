import { FC } from 'react';

import { Box } from '@mui/material';

import { navItems } from '@/constants';

import NavItem from './NavItem';

const NavBar: FC = () => {
  return (
    <Box component="nav">
      <Box
        component="ul"
        sx={{
          display: 'flex',
          gap: '24px',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'center',
          alignItems: 'center',
          alignContent: 'center',
          paddingLeft: '0',
          listStyleType: 'none',
        }}
      >
        {navItems.map((item) => (
          <NavItem key={item.title} item={item} />
        ))}
      </Box>
    </Box>
  );
};

export default NavBar;
