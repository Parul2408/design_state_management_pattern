import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import { Provider } from 'react-redux';
import { store } from './store/store';

import './App.css';
import AppRoutes from './app/AppRoutes';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <UserProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </UserProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
