import { FC, useEffect, useState } from 'react';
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

import { routers } from '@/configs';
import { useIsLoggedIn } from '@/hooks';
import { signUpUser } from '@/services';
import { colors } from '@/theme';
import { UserFormData } from '@/types';

const defaultValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const schema = yup.object().shape({
  username: yup
    .string()
    .required('You must enter username.')
    .matches(/^[a-zA-Z0-9._-]{3,20}$/, 'Username is invalid'),
  email: yup
    .string()
    .required('You must enter email.')
    .email('email is invalid.'),
  password: yup
    .string()
    .required('You must enter password')
    .min(8, 'Password must be at least 8 letters')
    .matches(/[A-Z]/, 'Password must contain Uppercase')
    .matches(/[0-9]/, 'Password must contain number')
    .matches(/[!@#$%^&*]/, 'Password must contain special character'),
  confirmPassword: yup
    .string()
    .required('You must confirm password')
    .oneOf([yup.ref('password')], 'Password is not matched'),
});

const Register: FC = () => {
  const { control, handleSubmit } = useForm<UserFormData>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const [loading, setLoading] = useState<boolean>(false);

  const isloggedIn = useIsLoggedIn();
  const navigate = useNavigate();

  useEffect(() => {
    if (isloggedIn) navigate(routers.Home);
  }, [isloggedIn]);

  const handleRegister = async (data: UserFormData) => {
    try {
      setLoading(true);
      const result = await signUpUser(data);
      setLoading(false);
      navigate(routers.Login);
      toast.success(result.message);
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
          <Typography variant="h2">Register</Typography>
          <Box
            component="form"
            onSubmit={handleSubmit(handleRegister)}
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
              <FormLabel htmlFor="username">Username Field</FormLabel>
              <Controller
                name="username"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    type="text"
                    placeholder="Please enter your username"
                    autoComplete="username"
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
            <FormControl fullWidth>
              <FormLabel htmlFor="password">Password Confirm Field</FormLabel>
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    type="password"
                    placeholder="Please enter your confirm password"
                    autoComplete="confirmPassword"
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
              aria-label="SignUp Submit"
            >
              Register
            </Button>
          </Box>
        </Box>
      </Container>
    </Stack>
  );
};

export default Register;
