import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import styled from 'styled-components';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Header from './components/layout/Header';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import SuccessPage from './pages/SuccessPage';
import HomePage from './pages/HomePage';
import ScreenShotBlocker from './layout/ScreenshotBlocker';

const theme = {
  palette: {
    primary: '#4a5969',
    secondary: '#73beb0',
    dark: '#35424c',
    background: {
      default: '#2f3a44',
      paper: '#3a4753',
    },
    text: {
      primary: '#ffffff',
      secondary: '#a0a0a0',
    },
  },
  text: {
    primary: '#ffffff',
    secondary: '#a0a0a0',
  },
};

const ContentContainer = styled.div`
  padding-top: 60px; 
`;

const TestPage = () => {
  return (
    <ThemeProvider theme={theme}>
      <ScreenShotBlocker />
      <AuthProvider>
        <Router>
          <Header />
          <ContentContainer>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/home" element={<HomePage />} />
            </Routes>
          </ContentContainer>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TestPage />);
