import { FC, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import DarkModeIcon from '@mui/icons-material/DarkMode';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import LightModeIcon from '@mui/icons-material/LightMode';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import { Box, Button, Tooltip, useColorScheme } from '@mui/material';

import { routers } from '@/configs';
import { useIsLoggedIn, useUserInfo } from '@/hooks';
import { dispatch, logout } from '@/store';

const AuthBar: FC = () => {
  const isloggedIn = useIsLoggedIn();
  const userInfo = useUserInfo();
  const navigate = useNavigate();

  const { mode, systemMode, setMode } = useColorScheme();
  const resolvedMode = (systemMode || mode) as 'light' | 'dark';

  const handleClick = useCallback(() => {
    setMode(resolvedMode === 'dark' ? 'light' : 'dark');
  }, [resolvedMode, setMode]);

  const icon = useMemo(
    () => (resolvedMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />),
    [resolvedMode],
  );

  const handleLogout = () => {
    dispatch(logout());
  };

  const auth = (
    <>
      <Tooltip title="Login">
        <Button
          onClick={() => navigate(routers.Login)}
          color="secondary"
          sx={{ minWidth: '0px' }}
        >
          <LoginIcon />
        </Button>
      </Tooltip>
      <Tooltip title="Register">
        <Button
          onClick={() => navigate(routers.Register)}
          color="secondary"
          sx={{ minWidth: '0px' }}
        >
          <GroupAddIcon />
        </Button>
      </Tooltip>
    </>
  );

  const loggedIn = (
    <>
      <Tooltip title="Logout">
        <Button
          onClick={() => handleLogout()}
          color="secondary"
          sx={{ minWidth: '0px' }}
        >
          <LogoutIcon />
        </Button>
      </Tooltip>
      <Tooltip title="Profile">
        <Button
          onClick={() => navigate(`user/${userInfo?.uid}`)}
          color="secondary"
          sx={{ minWidth: '0px' }}
        >
          <PersonPinIcon />
        </Button>
      </Tooltip>
    </>
  );

  return (
    <Box
      component="div"
      sx={{
        display: 'flex',
        flexDirection: 'row',
        gap: '16px',
        alignItems: 'center',
      }}
    >
      <Tooltip title="Color Mode">
        <Button
          onClick={() => handleClick()}
          color="secondary"
          sx={{ minWidth: '0px' }}
        >
          {icon}
        </Button>
      </Tooltip>
      {isloggedIn ? loggedIn : auth}
    </Box>
  );
};

export default AuthBar;
