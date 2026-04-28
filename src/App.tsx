import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { Layout } from './layouts/Layout';
import { Dashboard } from './pages/Dashboard';
import { Register } from './pages/Register';
import { Success } from './pages/Success';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="cadastro" element={<Register />} />
          <Route path="cadastro/:id" element={<Register />} />
          <Route path="sucesso" element={<Success />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
