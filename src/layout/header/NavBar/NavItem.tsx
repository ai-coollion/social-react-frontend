import { FC } from 'react';

import { Box, Link, Typography } from '@mui/material';

import { colors } from '@/theme';
import { NavItemType } from '@/types';

interface Props {
  item: NavItemType;
}

const NavItem: FC<Props> = ({ item }) => {
  return (
    <Box component="li" sx={{ position: 'relative' }}>
      <Box
        component={Link}
        href={item.to}
        sx={(theme) => ({
          textDecoration: 'none',
          cursor: 'pointer',
          '&:after': {
            content: '""',
            position: 'absolute',
            width: '100%',
            transform: 'scaleX(0)',
            height: '2px',
            bottom: '0',
            left: '0',
            backgroundColor: colors.dark,
            transformOrigin: 'bottom right',
            transition: 'transform 0.25s ease-out',
          },
          '&:hover:after': {
            transform: 'scaleX(1)',
            transformOrigin: 'bottom left',
          },
          color: colors.dark,
          ...theme.applyStyles('dark', {
            color: colors.light,
            '&:after': {
              backgroundColor: colors.light,
            },
          }),
        })}
      >
        <Typography variant="subtitle1" onClick={() => onclick}>
          {item.title}
        </Typography>
      </Box>
    </Box>
  );
};

export default NavItem;
