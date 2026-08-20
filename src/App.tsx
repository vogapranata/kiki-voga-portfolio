import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/ui/Navbar';
import { Footer } from './components/ui/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { IntroLoader } from './components/ui/IntroLoader';
import { ToastContainer } from './components/ui/Toast';
import { SeoManager } from './components/ui/SeoManager';
import AnimatedBackground from './components/ui/AnimatedBackground';

// Public Pages
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';

// Admin CMS Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminProjectEditor } from './pages/admin/AdminProjectEditor';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminServices } from './pages/admin/AdminServices';
import { AdminExperience } from './pages/admin/AdminExperience';
import { AdminSkills } from './pages/admin/AdminSkills';
import { AdminClients } from './pages/admin/AdminClients';
import { AdminHeroAbout } from './pages/admin/AdminHeroAbout';
import { AdminResume } from './pages/admin/AdminResume';
import { AdminMessages } from './pages/admin/AdminMessages';
import { AdminMedia } from './pages/admin/AdminMedia';
import { AdminSEO } from './pages/admin/AdminSEO';
import { AdminSettings } from './pages/admin/AdminSettings';

const AppContent: React.FC = () => {
  const { currentPath, navigate, user, authLoading } = useApp();
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  const path = currentPath || '/';
  const isAdmin = path.startsWith('/admin');
  const routeEditingProjectId = path.startsWith('/admin/project/edit/')
    ? decodeURIComponent(path.replace('/admin/project/edit/', ''))
    : null;

  // =========================
  // ADMIN ROUTING
  // =========================
  if (isAdmin) {
    if (authLoading) {
      return (
        <div className="min-h-screen grid place-items-center bg-neutral-100 dark:bg-[#0A0B0D] text-neutral-600 dark:text-neutral-300">
          <div className="text-sm font-semibold animate-pulse">
            Memverifikasi sesi admin…
          </div>
        </div>
      );
    }

    if (!user) {
      return (
        <>
          <AdminLogin onSuccess={() => navigate('/admin')} />
          <ToastContainer />
        </>
      );
    }

    let adminTab = 'overview';

    if (path === '/admin/projects') {
      adminTab = 'projects';
    } else if (path === '/admin/project/new') {
      adminTab = 'project-new';
    } else if (path.startsWith('/admin/project/edit/')) {
      adminTab = 'project-edit';
    } else if (path.startsWith('/admin/')) {
      adminTab = path.replace('/admin/', '');
    }

    return (
      <>
        <AdminLayout
          currentTab={adminTab}
          onTabChange={(tab) => {
            if (tab === 'project-new') {
              setEditingProjectId(null);
              navigate('/admin/project/new');
            } else if (tab === 'overview') {
              navigate('/admin');
            } else {
              navigate(`/admin/${tab}`);
            }
          }}
          onNavigatePublic={(publicPath) => navigate(publicPath)}
        >
          {adminTab === 'overview' && (
            <AdminOverview
              onTabChange={(tab) => {
                if (tab === 'project-new') {
                  setEditingProjectId(null);
                  navigate('/admin/project/new');
                } else {
                  navigate(`/admin/${tab}`);
                }
              }}
              onEditProject={(id) => {
                setEditingProjectId(id);
                navigate(`/admin/project/edit/${id}`);
              }}
            />
          )}

          {adminTab === 'projects' && (
            <AdminProjects
              onNewProject={() => {
                setEditingProjectId(null);
                navigate('/admin/project/new');
              }}
              onEditProject={(id) => {
                setEditingProjectId(id);
                navigate(`/admin/project/edit/${id}`);
              }}
              onPreviewProject={(slug) => navigate(`/work/${slug}`)}
            />
          )}

          {(adminTab === 'project-new' || adminTab === 'project-edit') && (
            <AdminProjectEditor
              projectId={editingProjectId || routeEditingProjectId}
              onBack={() => navigate('/admin/projects')}
              onPreview={(slug) => navigate(`/work/${slug}`)}
            />
          )}

          {adminTab === 'categories' && <AdminCategories />}
          {adminTab === 'services' && <AdminServices />}
          {adminTab === 'experience' && (
            <AdminExperience initialTab="experience" />
          )}
          {adminTab === 'education' && (
            <AdminExperience initialTab="education" />
          )}
          {adminTab === 'skills' && (
            <AdminSkills initialTab="capabilities" />
          )}
          {adminTab === 'tools' && <AdminSkills initialTab="tools" />}
          {adminTab === 'clients' && <AdminClients initialTab="logos" />}
          {adminTab === 'testimonials' && (
            <AdminClients initialTab="testimonials" />
          )}
          {adminTab === 'hero-about' && <AdminHeroAbout />}
          {adminTab === 'resume' && <AdminResume />}
          {adminTab === 'messages' && <AdminMessages />}
          {adminTab === 'media' && <AdminMedia />}
          {adminTab === 'seo' && <AdminSEO />}
          {adminTab === 'settings' && <AdminSettings />}
        </AdminLayout>

        <ToastContainer />
      </>
    );
  }

  // =========================
  // PUBLIC WEBSITE
  // Animated background ONLY exists here,
  // never inside the Admin CMS.
  // =========================
  return (
    <>
      <AnimatedBackground />
      <IntroLoader />

      <div className="relative z-[1] min-h-screen bg-transparent text-neutral-900 dark:text-white flex flex-col justify-between selection:bg-blue-600 selection:text-white transition-colors duration-300">
        <CustomCursor />

        <Navbar currentPath={path} onNavigate={navigate} />

        <main className="flex-1">
          {path === '/' && <HomePage onNavigate={navigate} />}

          {path === '/work' && <WorkPage onNavigate={navigate} />}

          {path.startsWith('/work/') && (
            <ProjectDetailPage
              slug={path.replace('/work/', '')}
              onNavigate={navigate}
            />
          )}

          {path === '/about' && <AboutPage onNavigate={navigate} />}

          {path === '/resume' && <ResumePage onNavigate={navigate} />}

          {path === '/contact' && <ContactPage />}
        </main>

        <Footer onNavigate={navigate} />
        <ToastContainer />
      </div>
    </>
  );
};

export function App() {
  return (
    <AppProvider>
      <SeoManager />
      <AppContent />
    </AppProvider>
  );
}

export default App;