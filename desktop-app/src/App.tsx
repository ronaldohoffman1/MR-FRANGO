import { SocketProvider } from './contexts/SocketContext';
import Dashboard from './components/Dashboard';

function App() {
    return (
        <SocketProvider>
            <Dashboard />
        </SocketProvider>
    );
}

export default App;
