import { FC, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import * as yup from 'yup';

import { yupResolver } from '@hookform/resolvers/yup';

import {
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import { useIsLoggedIn } from '@/hooks';
import { loginUser } from '@/services';
import { dispatch, login } from '@/store';
import { colors } from '@/theme';
import { UserFormData } from '@/types/user';

const defaultValues = {
  email: '',
  password: '',
};

const schema = yup.object().shape({
  email: yup
    .string()
    .required('You must enter email.')
    .email('email is invalid.'),
  password: yup
    .string()
    .required('You must enter password')
    .min(8, 'Password must be at least 8 letters')
    .matches(/[0-9]/, 'Password must contain number')
    .matches(/[!@#$%^&*]/, 'Password must contain special character'),
});

const Login: FC = () => {
  const isloggedIn = useIsLoggedIn();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const { control, handleSubmit } = useForm<
    Pick<UserFormData, 'email' | 'password'>
  >({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const handleLogin = async (
    data: Pick<UserFormData, 'email' | 'password'>,
  ) => {
    try {
      setLoading(true);
      const result = await loginUser(data);
      setLoading(false);
      if (result) {
        toast.success(`Welcome ${result.user.username}`);
        dispatch(login(result));
        navigate(`/user/${result.user.uid}`);
      }
    } catch (err: any) {
      setLoading(false);
      toast.error(err.message);
    }
  };

  return (
    <Stack
      sx={(theme) => ({
        background: colors.bgLight,
        ...theme.applyStyles('dark', {
          backgroundColor: colors.bgDark,
        }),
      })}
    >
      <Container
        maxWidth="xl"
        sx={{ padding: { lg: '100px 150px', md: '100px 20px' } }}
      >
        <Box
          sx={(theme) => ({
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '32px',
            width: { sm: '500px', xs: '100%' },
            color: colors.dark,
            background: colors.bgLight,
            padding: '50px 50px',
            boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
            ...theme.applyStyles('dark', {
              color: colors.light,
              backgroundColor: colors.bgDark,
            }),
          })}
        >
          <Typography variant="h2"> Login</Typography>
          <Box
            component="form"
            onSubmit={handleSubmit(handleLogin)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: '24px',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <FormControl fullWidth>
              <FormLabel htmlFor="eamil">Email Field</FormLabel>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    type="email"
                    placeholder="Please enter your email"
                    autoComplete="email"
                    fullWidth
                    size="small"
                    variant="outlined"
                    error={Boolean(error)}
                    helperText={error?.message}
                    {...field}
                  />
                )}
              />
            </FormControl>
            <FormControl fullWidth>
              <FormLabel htmlFor="password">Password Field</FormLabel>
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    type="password"
                    placeholder="Please enter your password"
                    autoComplete="password"
                    fullWidth
                    size="small"
                    variant="outlined"
                    error={Boolean(error)}
                    helperText={error?.message}
                    {...field}
                  />
                )}
              />
            </FormControl>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              loading={loading}
              aria-label="Signin Submit"
            >
              <Typography variant="body2">Sign In</Typography>
            </Button>
          </Box>
        </Box>
      </Container>
    </Stack>
  );
};

export default Login;
