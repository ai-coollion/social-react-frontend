import { FC, useState } from 'react';

import MenuIcon from '@mui/icons-material/Menu';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  Stack,
  Tooltip,
} from '@mui/material';

import { colors } from '@/theme';

import AuthBar from './AuthBar';
import Logo from './Logo';
import NavBar from './NavBar';

const Header: FC = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    console.log('ok');
    setOpen(newOpen);
  };

  const DrawerItem = (
    <>
      <Box
        sx={(theme) => ({
          background: colors.bgLight,
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          justifyContent: 'center',
          alignItems: 'center',
          ...theme.applyStyles('dark', {
            background: colors.bgDark,
          }),
        })}
      >
        <NavBar />
        <AuthBar />
      </Box>
    </>
  );

  return (
    <AppBar
      component="header"
      sx={(theme) => ({
        position: 'fixed',
        zIndex: 100,
        transition: 'background 0.3s ease-in-out',
        background: colors.bgLight,
        borderBottom: `1px solid ${colors.border}`,
        boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
        ...theme.applyStyles('dark', {
          background: colors.bgDark,
          borderBottom: `1px solid ${colors.borderDark}`,
        }),
      })}
    >
      <Container
        maxWidth="xl"
        sx={{ padding: { lg: '30px 150px', xs: '16px 20px' } }}
      >
        <Stack
          flexDirection="row"
          justifyContent="space-between"
          gap={{ md: '24px' }}
          alignItems="center"
        >
          <Logo />
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <NavBar />
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <AuthBar />
          </Box>
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <Tooltip title="Menu">
              <Button
                onClick={toggleDrawer(true)}
                color="secondary"
                sx={{ minWidth: '0px' }}
              >
                <MenuIcon />
              </Button>
            </Tooltip>
            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
              {DrawerItem}
            </Drawer>
          </Box>
        </Stack>
      </Container>
    </AppBar>
  );
};

export default Header;
