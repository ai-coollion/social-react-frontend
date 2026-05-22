import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { Box, Container } from '@mui/material';

import { getPostsByUser } from '@/services';
import { PostResType } from '@/types';

import LoadingSpinner from '../LoadingSpinner';
import PostItem from './PostItem';

const Feed: FC = () => {
  const [posts, setPosts] = useState<PostResType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handlePosts = async () => {
    try {
      setLoading(true);
      const result = await getPostsByUser();
      if (result) {
        toast.success('Posts Handled Successfully');
        setPosts(result);
        console.log(result);
        setLoading(false);
      }
    } catch (err: any) {
      toast.warning(err.message);
    }
  };

  useEffect(() => {
    handlePosts();
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <Container
        maxWidth="xl"
        sx={{ padding: { lg: '100px 150px', md: '100px 20px' } }}
      >
        <LoadingSpinner isLoading={loading} />
        {posts.map((post) => (
          <PostItem key={post.postId} post={post} handlePost={handlePosts} />
        ))}
      </Container>
    </Box>
  );
};

export default Feed;
