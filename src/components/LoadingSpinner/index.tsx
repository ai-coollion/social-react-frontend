import { FC } from 'react';
import { Triangle } from 'react-loader-spinner';

import { Box } from '@mui/material';

import { colors } from '@/theme';

interface LoadingSpinnerProps {
  isLoading: boolean;
}

const LoadingSpinner: FC<LoadingSpinnerProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <Box
      sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
    >
      <Triangle
        visible={true}
        height={160}
        width={160}
        color={colors.prime}
        ariaLabel="triangle-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </Box>
  );
};

export default LoadingSpinner;
