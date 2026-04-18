import { Outlet } from 'react-router-dom';
import Navbar from '../../components/Navbar';

export default function Dashboard() {
  return (
    <div className="min-h-screen relative">
      <div className="bg-mesh" />
      <Navbar />
      <main className="ml-72 p-8">
        <Outlet />
      </main>
    </div>
  );
}
