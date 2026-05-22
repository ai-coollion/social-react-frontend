import { routers } from '@/configs';

export const navItems = [
  {
    title: 'Explore',
    to: routers.Explore,
  },
  {
    title: 'Feed',
    to: routers.Feed,
  },
  {
    title: 'CreatePost',
    to: routers.CreatePost,
  },
];

export const authItems = [
  {
    title: 'Login',
    to: routers.Login,
  },
  {
    title: 'Register',
    to: routers.Register,
  },
];

export const loggedInItems = [
  {
    title: 'Logout',
    to: routers.Home,
  },
  {
    title: 'Profile',
    to: routers.Profile,
  },
];
