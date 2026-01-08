import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Products from './pages/Products';
import { useSelector } from 'react-redux';

function PrivateRoute({ children }) {
    const token = useSelector((state) => state.auth.token);
    return token ? children : <Navigate to="/" />;
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/products" element={
                <PrivateRoute><Products /></PrivateRoute>
            } />
        </Routes>
    );
}

export default App;