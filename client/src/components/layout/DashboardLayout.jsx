import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, selectUser } from '../../features/auth/authSlice.js';
import { selectSelectedLocation } from '../../features/weather/weatherSlice.js';
import DashboardHeader from './DashboardHeader.jsx';
import Sidebar from './Sidebar.jsx';

export default function DashboardLayout({ children }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const selectedLocation = useSelector(selectSelectedLocation);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f8f9ff] text-[#0b1c30]">
      <Sidebar
        user={user}
        onLogout={() => dispatch(logoutUser())}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          selectedLocation={selectedLocation}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
