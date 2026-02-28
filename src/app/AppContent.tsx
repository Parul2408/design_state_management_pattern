import { useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { Outlet } from 'react-router-dom';
import { ToggleButton } from '../components/shared/ToggleButton';
import { IconButton } from '../components/shared/IconButton';
import { useAppSelector } from '../store/hooks';
import { FaShoppingCart } from 'react-icons/fa';
import { FiMoon, FiSun } from 'react-icons/fi';

const AppContent = () => {
    const { theme, toggleTheme } = useTheme();
    const cartState = useAppSelector((state) => state.cart);
    const navigate = useNavigate();

    const handleCartClick = () => {
        navigate('/cart');
    };

    return (
        <div className={`app ${theme}`}>
            <nav className="app-nav">
                <div className="nav-content">
                    <h1>Grocery Store</h1>
                    <div className="nav-actions">
                        <IconButton
                            icon={<FaShoppingCart />}
                            text={`Cart (${cartState.items.length})`}
                            onClick={handleCartClick}
                            variant="primary"
                            className="cart-button"
                        />
                        <ToggleButton
                            isActive={theme === 'light'}
                            onToggle={toggleTheme}
                            activeContent={<FiMoon />}
                            inactiveContent={<FiSun />}
                            className="theme-toggle"
                            ariaLabel="Toggle theme"
                        />
                    </div>
                </div>
            </nav>

            <main className="app-main">
                <Outlet />
            </main>

            <footer className="app-footer">
                <p className="patterns-info">
                    useState | useReducer | Context API | Redux Toolkit | Lifting State Up
                </p>
            </footer>
        </div>
    );
};

export default AppContent;