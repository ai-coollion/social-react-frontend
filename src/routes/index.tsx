import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { routers } from '@/configs';
import MainLayout from '@/layout';

import PrivateRoute from './PrivateRoute';

const Home = lazy(() => import('@/components/Home'));
const Feed = lazy(() => import('@/components/Feed'));
const CreatePost = lazy(() => import('@/components/CreatePost'));
const NotFound = lazy(() => import('@/components/NotFound'));
const Profile = lazy(() => import('@/components/Profile'));
const Explore = lazy(() => import('@/components/Explore'));
const Login = lazy(() => import('@/components/Auth/Login'));
const Register = lazy(() => import('@/components/Auth/Register'));

const routes = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: routers.Home,
        element: <Home />,
      },
      {
        path: routers.Login,
        element: <Login />,
      },
      {
        path: routers.Register,
        element: <Register />,
      },
      {
        path: routers.NotFound,
        element: <NotFound />,
      },
    ],
  },
  {
    path: '/',
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: routers.Home,
        element: <Home />,
      },
      {
        path: routers.Profile,
        element: <Profile />,
      },
      {
        path: routers.Explore,
        element: <Explore />,
      },
      {
        path: routers.Feed,
        element: <Feed />,
      },
      {
        path: routers.CreatePost,
        element: <CreatePost />,
      },
      {
        path: routers.NotFound,
        element: <NotFound />,
      },
    ],
  },
]);

export default routes;
