import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Toast from './Toast';
import { useBooking } from '../context/BookingContext';

export default function AppShell() {
  const { toast, clearToast } = useBooking();

  return (
    <div className="page-shell">
      <Navbar />
      <main className="mt-6">
        <Outlet />
      </main>
      <Toast toast={toast} onClose={clearToast} />
    </div>
  );
}
