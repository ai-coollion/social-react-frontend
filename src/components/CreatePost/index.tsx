import { FC } from 'react';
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
import { createPost } from '@/services';
import { colors } from '@/theme';
import { IPost } from '@/types';

const defaultValues = {
  title: '',
  content: '',
};

const schema = yup.object().shape({
  title: yup.string().required('You must enter title.'),
  content: yup.string().required('You must enter content.'),
});

const CreatePost: FC = () => {
  const { reset, control, handleSubmit } = useForm<IPost>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();

  const handleCreatePost = async (data: IPost) => {
    try {
      const result = await createPost(data);
      if (result) {
        toast.success(result.message);
        reset(defaultValues);
        navigate(routers.Feed);
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <Stack
      sx={(theme) => ({
        background: colors.bgLight,
        width: '60%',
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
            width: '100%',
            color: colors.dark,
            background: colors.bgLight,
            padding: '50px 50px',
            boxShadow: 'rgba(71, 71, 71, 0.2) 0px 7px 29px 0px',
            ...theme.applyStyles('dark', {
              color: colors.light,
              backgroundColor: colors.bgDark,
            }),
          })}
        >
          <Typography variant="h2">Create Post</Typography>
          <Box
            component="form"
            onSubmit={handleSubmit(handleCreatePost)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: '24px',
              justifyContent: 'center',
              alignItems: 'flex-start',
            }}
          >
            <FormControl fullWidth>
              <FormLabel htmlFor="title">Title Field</FormLabel>
              <Controller
                name="title"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    type="text"
                    placeholder="Please enter Post title"
                    autoComplete="title"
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
              <FormLabel htmlFor="content">Content Field</FormLabel>
              <Controller
                name="content"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    type="email"
                    placeholder="Please enter post content"
                    autoComplete="email"
                    fullWidth
                    multiline
                    variant="outlined"
                    error={Boolean(error)}
                    helperText={error?.message}
                    {...field}
                  />
                )}
              />
            </FormControl>
            <Box>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                // loading={loading}
                aria-label="Create Post Submit"
              >
                Create Post
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Stack>
  );
};

export default CreatePost;
