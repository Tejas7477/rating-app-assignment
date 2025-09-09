import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import StoreList from './components/StoreList';
import StoreForm from './components/StoreForm';
import StorePage from './pages/StorePage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };
  
  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
  };

  const handleStoreCreated = () => {
    console.log("Store created and sent to parent component!");
  };

  return (
    <Router>
      <div className="App">
        <h1>My Rating App</h1>
        {currentUser && (
          <button onClick={handleLogout} style={{ float: 'right' }}>
            Log Out
          </button>
        )}
        <Routes>
          <Route 
            path="/" 
            element={
              currentUser ? (
                // This is the fixed line, checking that `user` exists before accessing `role`
                currentUser.user && currentUser.user.role === 'admin' ? (
                  <Navigate to="/admin" replace />
                ) : (
                  <div>
                    <StoreForm onStoreCreated={handleStoreCreated} />
                    <hr />
                    <StoreList />
                  </div>
                )
              ) : (
                <>
                  <LoginPage onLoginSuccess={handleLoginSuccess} />
                  <p>
                    Don't have an account? <Link to="/signup">Sign up here</Link>
                  </p>
                </>
              )
            } 
          />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/store/:storeId" element={<StorePage />} />
          <Route 
            path="/admin"
            element={currentUser && currentUser.user && currentUser.user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" replace />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;