import { FC } from 'react';

import { AppBar, Box, Container, Stack, Typography } from '@mui/material';

import { footerItems } from '@/constants';
import { colors } from '@/theme';

const Footer: FC = () => {
  return (
    <AppBar
      component="footer"
      sx={(theme) => ({
        position: 'relative',
        zIndex: 100,
        transition: 'background 0.3s ease-in-out',
        background: colors.bgLight,
        boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
        borderBottom: `1px solid ${colors.border}`,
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
          flexDirection={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          gap="16px"
          alignItems="center"
        >
          {footerItems.map((item) => (
            <Box
              key={item.title}
              sx={(theme) => ({
                color: colors.dark,
                ...theme.applyStyles('dark', {
                  color: colors.light,
                }),
              })}
            >
              <Typography variant="subtitle2">{item.title}</Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </AppBar>
  );
};

export default Footer;
