import React, { useState, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import CrmLayout from './layout/CrmLayout';
import PlaceholderPage from './pages/PlaceholderPage';
import ProdutosPage from './pages/ProdutosPage';
import ClientesPage from './pages/ClientesPage'; 
import VendasPage from './pages/VendasPage'; 
import DashboardPage from './pages/DashboardPage';
import ConfiguracoesPage from './pages/ConfiguracoesPage';
import './styles/shared.css';
import './styles/inputs.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CrmLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="dashboard" element={<DashboardPage />} />

          <Route path="cadastros/produtos" element={<ProdutosPage />} />
          
          <Route path="cadastros/clientes" element={<ClientesPage />} />

          <Route path="relatorios/vendas" element={<VendasPage />} />

          <Route path="configuracoes" element={<ConfiguracoesPage />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>

      <button 
        className="theme-toggle-btn" 
        onClick={() => setDarkMode(!darkMode)}
        title={darkMode ? "Ativar Modo Claro" : "Ativar Modo Escuro"}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </BrowserRouter>
  );
}

export default App;