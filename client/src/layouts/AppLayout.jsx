import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import CommandPalette from '../components/layout/CommandPalette.jsx';
import CookieBanner from '../components/ui/CookieBanner.jsx';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div style={{ display: 'flex', gap: '16px', padding: '12px', minHeight: '100vh' }}>
      {sidebarOpen && <Sidebar isOpen={sidebarOpen} onClose={() => {}} />}

      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Navbar
          onOpenSearch={() => setPaletteOpen(true)}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />

        <main style={{ flex: 1 }}>
          <Outlet />
        </main>

        <Footer />
      </div>

      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <CookieBanner />
    </div>
  );
}
