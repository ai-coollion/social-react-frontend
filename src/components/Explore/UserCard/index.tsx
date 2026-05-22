import { FC, useState } from 'react';

import { Avatar, Box, Button, Typography } from '@mui/material';

import { colors } from '@/theme';
import { User } from '@/types';

interface Props {
  user: User;
  handleFollowUser: Function;
  handleUnFollowUser: Function;
  isFollowing: boolean;
}

const UserCard: FC<Props> = ({
  user,
  handleFollowUser,
  handleUnFollowUser,
  isFollowing,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const onButtonClick = async (uid: string) => {
    !isFollowing ? await handleFollowUser(uid) : await handleUnFollowUser(uid);
    setLoading(false);
  };

  return (
    <Box
      sx={(theme) => ({
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '32px',
        width: { xs: '250px', md: '30%' },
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
      <Avatar
        sx={
          isFollowing ? { bgcolor: colors.prime } : { bgcolor: colors.gradient }
        }
        alt={user.username}
        src="/broken-image.jpg"
      />
      <Typography variant="h5">{user.username}</Typography>
      <Typography variant="body1">{user.email}</Typography>
      <Typography variant="body1">
        followers : {user.followers?.length}
      </Typography>
      <Typography variant="body1">
        following : {user.following?.length}
      </Typography>{' '}
      <Button
        onClick={() => {
          setLoading(true);
          user.uid && onButtonClick(user.uid);
        }}
        fullWidth
        variant="contained"
        color={isFollowing ? 'primary' : 'secondary'}
        loading={loading}
        aria-label="Submit"
      >
        {isFollowing ? 'UnFollow' : 'Follow'}
      </Button>
    </Box>
  );
};

export default UserCard;
