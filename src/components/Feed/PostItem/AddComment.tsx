import { FC, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import * as yup from 'yup';

import { yupResolver } from '@hookform/resolvers/yup';

import { Box, Button, FormControl, TextField, Typography } from '@mui/material';

import { IPost } from '@/types';

const defaultValues = {
  content: '',
};

const schema = yup.object().shape({
  content: yup.string().required('You must enter content.'),
});

interface Props {
  addComment: Function;
  postId: string;
}

const AddComment: FC<Props> = ({ addComment, postId }) => {
  const [loading, setLoading] = useState<boolean>(false);

  const { reset, control, handleSubmit } = useForm<Omit<IPost, 'title'>>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const handleAddComment = async (
    data: Omit<IPost, 'title'>,
  ): Promise<void> => {
    setLoading(true);
    await addComment(data, postId);
    setLoading(false);
    reset(defaultValues);
  };

  return (
    <>
      <Typography variant="h6">Add Comment</Typography>
      <Box
        component="form"
        onSubmit={handleSubmit(handleAddComment)}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          gap: '24px',
        }}
      >
        <FormControl fullWidth>
          <Controller
            name="content"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextField
                type="content"
                placeholder="Please enter comment"
                autoComplete="content"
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
            variant="contained"
            color="primary"
            loading={loading}
            aria-label="Create Post Submit"
          >
            Add Comment
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default AddComment;
