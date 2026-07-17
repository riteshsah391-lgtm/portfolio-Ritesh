import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout, { AccessDenied } from './DashboardLayout';
import OverviewPage from './OverviewPage';
import OrdersPage from './OrdersPage';
import ClientsPage from './ClientsPage';
import MessagesPage from './MessagesPage';
import SocialPostsPage from './SocialPostsPage';
import UsersPage from './UsersPage';
import ContentPage from './ContentPage';
import SiteSettingsPage from './SiteSettingsPage';

export default function DashboardRouter({ onViewWebsite }: { onViewWebsite: () => void }) {
  const { user, hasAccess } = useAuth();
  const [page, setPage] = useState('overview');

  if (!user) return null;

  const handleNavigate = (p: string) => {
    if (p === 'website') { onViewWebsite(); return; }
    setPage(p);
  };

  const renderPage = () => {
    switch (page) {
      case 'overview':
        return <OverviewPage />;
      case 'orders':
        return hasAccess('orders') ? <OrdersPage /> : <AccessDenied />;
      case 'clients':
        return hasAccess('clients') ? <ClientsPage /> : <AccessDenied />;
      case 'messages':
        return hasAccess('messages') ? <MessagesPage /> : <AccessDenied />;
      case 'social_posts':
        return hasAccess('social_posts') ? <SocialPostsPage /> : <AccessDenied />;
      case 'thumbnails':
        return hasAccess('thumbnails') ? <ContentPage type="thumbnails" /> : <AccessDenied />;
      case 'videos':
        return hasAccess('videos') ? <ContentPage type="videos" /> : <AccessDenied />;
      case 'users':
        return hasAccess('manage_accounts') ? <UsersPage /> : <AccessDenied />;
      case 'site_settings':
        return hasAccess('site_settings') ? <SiteSettingsPage section="site" /> : <AccessDenied />;
      case 'contact_settings':
        return hasAccess('contact_settings') ? <SiteSettingsPage section="contact" /> : <AccessDenied />;
      default:
        return <AccessDenied />;
    }
  };

  return (
    <DashboardLayout activePage={page} onNavigate={handleNavigate}>
      {renderPage()}
    </DashboardLayout>
  );
}
