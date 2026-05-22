import moment from 'moment';

import { FC } from 'react';

import { Avatar, Box, Typography } from '@mui/material';

import { colors } from '@/theme';
import { CommentResType } from '@/types';

interface Props {
  comment: CommentResType;
}

const CommentItem: FC<Props> = ({ comment }) => {
  return (
    comment.user && (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: '16px',
          alignItems: 'center',
        }}
      >
        <Avatar
          sx={{ bgcolor: colors.prime }}
          alt={comment.user.username}
          src="/broken-image.jpg"
        />

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <Typography component="p" variant="body2" sx={{ fontSize: '20px' }}>
            {comment.content}
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <Typography component="span" variant="body1">
              {comment.user.username}
            </Typography>
            <Typography component="span" variant="body1">
              {moment(comment.createdAt).format('LLLL')}
            </Typography>
          </Box>
        </Box>
      </Box>
    )
  );
};

export default CommentItem;
