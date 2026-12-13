import LoginPage from '../pages/LoginPage';

function ProtectedRoute({ children }) {

  const token =
    localStorage.getItem('token');

  if (!token) {
    return <LoginPage />;
  }

  return children;
}

export default ProtectedRoute;