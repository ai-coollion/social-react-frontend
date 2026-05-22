import moment from 'moment';

import { FC, useState } from 'react';
import { toast } from 'react-toastify';

import ArticleIcon from '@mui/icons-material/Article';
import CommentIcon from '@mui/icons-material/Comment';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Collapse,
  Tooltip,
  Typography,
} from '@mui/material';

import { addComment, likePost, unLikePost } from '@/services';
import { colors } from '@/theme';
import { IPost, PostResType } from '@/types';

import AddComment from './AddComment';
import CommentItem from './CommentItem';

interface Props {
  post: PostResType;
  handlePost: Function;
}

const PostItem: FC<Props> = ({ post, handlePost }) => {
  const [open, setOpen] = useState<boolean>(true);

  const handleLikePost = async (postId: string): Promise<void> => {
    try {
      const endPoint = postId + '/like';
      const result = await likePost(endPoint);
      if (result) {
        toast.success(result.message);
        handlePost();
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleUnLikePost = async (postId: string): Promise<void> => {
    try {
      const endPoint = postId + '/unlike';
      const result = await unLikePost(endPoint);
      if (result) {
        toast.success(result.message);
        handlePost();
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleAddComment = async (
    data: Omit<IPost, 'title'>,
    postId: string,
  ): Promise<void> => {
    try {
      const endPoint = postId + '/comment';
      const result = await addComment(data, endPoint);
      if (result) {
        toast.success(result.message);
        handlePost();
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <Accordion
      sx={(theme) => ({
        width: '100%',
        color: colors.dark,
        background: 'transparent',
        borderRadius: '0px',
        ...theme.applyStyles('dark', {
          color: colors.light,
        }),
      })}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel-content"
        id="panel-header"
      >
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
          <ArticleIcon />
          <Typography variant="h5">{post.title}</Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: '16px',
              alignItems: 'center',
            }}
          >
            <Typography component="span">
              likes : {post.likes.length}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
              <Tooltip title="like">
                <Button
                  onClick={() => handleLikePost(post.postId)}
                  color="primary"
                  sx={{ padding: '0px', minWidth: '0px' }}
                >
                  <ThumbUpIcon />
                </Button>
              </Tooltip>
              <Tooltip title="unlike">
                <Button
                  onClick={() => handleUnLikePost(post.postId)}
                  color="primary"
                  sx={{ padding: '0px', minWidth: '0px' }}
                >
                  <ThumbDownIcon />
                </Button>
              </Tooltip>
            </Box>
          </Box>
          <Typography component="p" variant="body2" sx={{ fontSize: '20px' }}>
            {post.content}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: '40px' }}>
            <Typography component="span" variant="body1">
              {post.user.email}
            </Typography>
            <Typography component="span" variant="body1">
              {moment(post.createdAt).format('LLLL')}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            minWidth: { xs: '0', md: '400px' },
            justifyContent: 'flex-start',
            padding: '10px',
          }}
        >
          <Box
            onClick={handleClick}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              gap: '8px',
              cursor: 'pointer',
              alignItems: 'center',
            }}
          >
            <CommentIcon />
            <Typography variant="h6">Comments</Typography>
          </Box>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {post.comments.map((comment) => (
                <CommentItem key={comment._id} comment={comment} />
              ))}
              <AddComment addComment={handleAddComment} postId={post.postId} />
            </Box>
          </Collapse>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default PostItem;
