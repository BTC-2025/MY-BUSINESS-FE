import React, { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';
// Setup providers here (QueryClientProvider, ThemeProvider, etc.)

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading Application...</div>}>
        <AppRoutes />
        <Toaster position="top-right" />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
