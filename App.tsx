
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import SplashScreen from './components/SplashScreen';
import Layout from './components/Layout';
import Home from './screens/Home';
import Auth from './screens/Auth';
import Reader from './screens/Reader';
import Writer from './screens/Writer';
import Profile from './screens/Profile';
import SearchScreen from './screens/Search';
import NotificationsScreen from './screens/Notifications';

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <Routes>
      <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
      <Route 
        path="/" 
        element={user ? <Layout><Home /></Layout> : <Navigate to="/auth" />} 
      />
      <Route 
        path="/read/:id" 
        element={user ? <Reader /> : <Navigate to="/auth" />} 
      />
      <Route 
        path="/write" 
        element={user ? <Layout><Writer /></Layout> : <Navigate to="/auth" />} 
      />
      <Route 
        path="/profile" 
        element={user ? <Layout><Profile /></Layout> : <Navigate to="/auth" />} 
      />
      <Route 
        path="/search" 
        element={user ? <Layout><SearchScreen /></Layout> : <Navigate to="/auth" />} 
      />
      <Route 
        path="/notifications" 
        element={user ? <Layout><NotificationsScreen /></Layout> : <Navigate to="/auth" />} 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
