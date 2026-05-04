import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchMe } from './features/auth/authSlice';
import AppRouter from './routes/AppRouter';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  return <AppRouter />;
};

export default App;
