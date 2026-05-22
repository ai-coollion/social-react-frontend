import { PersistGate } from 'redux-persist/integration/react';

import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

import { StyledEngineProvider } from '@mui/material';

import App from './App';
import { persister, store } from './store';
import { AppTheme } from './theme';

export const rootElement = document.getElementById('root');
const root = createRoot(rootElement!);

root.render(
  <StyledEngineProvider injectFirst>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        <AppTheme>
          <App />
        </AppTheme>
      </PersistGate>
    </Provider>
  </StyledEngineProvider>,
);
