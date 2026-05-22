import { FC, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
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

import { useUserInfo } from '@/hooks';
import { getUserProfile, updateUser } from '@/services';
import { colors } from '@/theme';
import { User, UserFormData } from '@/types';

import LoadingSpinner from '../LoadingSpinner';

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

const defaultValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const Profile: FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const reqParams = useParams();
  const userInfo = useUserInfo();
  const { reset, control, handleSubmit } = useForm<UserFormData>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const [user, setUser] = useState<User>();

  const handleUpdateProfile = async (data: UserFormData) => {
    try {
      setLoading(true);
      const result = await updateUser(data);
      setLoading(false);
      if (result) {
        toast.success(result.message);
        handleUserProfile();
      }
    } catch (err: any) {
      setLoading(false);
      toast.error(err.message);
    }
  };

  const handleUserProfile = async () => {
    try {
      setLoading(true);
      const result = await getUserProfile();
      if (result) {
        setLoading(false);
        toast.success('Successfully Handled');
        setUser(result);
        reset({
          username: result.username,
          email: result.email,
          password: '',
          confirmPassword: '',
        });
      }
    } catch (err: any) {
      setLoading(false);
      toast.error(err.message);
    }
  };

  useEffect(() => {
    handleUserProfile();
  }, []);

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
          {loading ? (
            <LoadingSpinner isLoading={loading} />
          ) : (
            <>
              <Typography variant="h2">{user?.username}'s Profile</Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { sm: 'row', xs: 'column' },
                  gap: '16px',
                }}
              >
                <Typography variant="h6">
                  following : {user?.following?.length}
                </Typography>
                <Typography variant="h6">
                  followers : {user?.followers?.length}
                </Typography>
              </Box>
              <Box
                component="form"
                onSubmit={handleSubmit(handleUpdateProfile)}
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
                        disabled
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
                        disabled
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
                  <FormLabel htmlFor="password">
                    Password Confirm Field
                  </FormLabel>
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
                  Update Profile
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Container>
    </Stack>
  );
};

export default Profile;
