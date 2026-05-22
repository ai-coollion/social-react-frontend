import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { Box, Container } from '@mui/material';

import { useUserInfo } from '@/hooks';
import { exploreUsers, followToUser, unFollowToUser } from '@/services';
import { colors } from '@/theme';
import { User } from '@/types';

import LoadingSpinner from '../LoadingSpinner';
import UserCard from './UserCard';

const Explore: FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const userInfo = useUserInfo();
  const [loading, setLoading] = useState<boolean>(false);

  const handleExplore = async () => {
    try {
      const result = await exploreUsers();
      if (result) {
        const newResult = await result.filter(
          (user) => user.uid !== userInfo?.uid,
        );
        setUsers(newResult);
        setLoading(false);
      }
    } catch (err: any) {
      toast.warning(err.message);
    }
  };

  const handleFollowUser = async (uid: string) => {
    console.log('follow');
    try {
      const endPoint = uid + '/follow';
      const result = await followToUser(endPoint);
      if (result) {
        toast.success(result.message);
        handleExplore();
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleUnFollowUser = async (uid: string) => {
    console.log('unfollow');
    try {
      const endPoint = uid + '/unfollow';
      const result = await unFollowToUser(endPoint);
      if (result) {
        toast.success(result.message);
        handleExplore();
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    handleExplore();
    setLoading(true);
  }, []);

  return (
    <Box
      sx={(theme) => ({
        background: colors.bgLight,
        width: '100%',
        ...theme.applyStyles('dark', {
          backgroundColor: colors.bgDark,
        }),
      })}
    >
      <Container
        maxWidth="lg"
        sx={{ padding: { lg: '100px 150px', md: '100px 20px' } }}
      >
        <LoadingSpinner isLoading={loading} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: '16px',
            justifyContent: 'center',
          }}
        >
          {users &&
            users.map((user) => {
              return (
                <UserCard
                  key={user.uid}
                  user={user}
                  handleFollowUser={handleFollowUser}
                  handleUnFollowUser={handleUnFollowUser}
                  isFollowing={
                    userInfo?.uid && user.followers?.includes(userInfo?.uid)
                      ? true
                      : false
                  }
                />
              );
            })}
        </Box>
      </Container>
    </Box>
  );
};

export default Explore;
