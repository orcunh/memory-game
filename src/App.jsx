import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useSelector } from 'react-redux';

import { user } from './app/gameSlice';
import { LoginPage, GamePage, ScoreBoardPage, NotFoundPage } from './pages';

const PrivateRoute = ({ children }) => {
  const auth = useSelector(user);

  if (!auth) return <Navigate to="/login" replace />;

  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <GamePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/score-board"
          element={
            <PrivateRoute>
              <ScoreBoardPage />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
