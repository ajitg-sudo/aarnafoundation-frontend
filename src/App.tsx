import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import Layout from './components/layout/Layout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';

import Home from './pages/Home';
import About from './pages/About';
import WhoWeAre from './pages/about/WhoWeAre';
import OurTeam from './pages/about/OurTeam';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import BlogPostPage from './pages/BlogPost';
import Intern from './pages/get-involved/Intern';
import Volunteer from './pages/get-involved/Volunteer';
import MonetaryDonation from './pages/donate/Monetary';
import InKindDonation from './pages/donate/InKind';
import FreeAmbulanceSeva from './pages/FreeAmbulanceSeva';
import TaxExemption from './pages/TaxExemption';
import Csr from './pages/Csr';
import NotFound from './pages/NotFound';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminApplications from './pages/admin/AdminApplications';
import AdminDonations from './pages/admin/AdminDonations';
import AdminBlogPosts from './pages/admin/AdminBlogPosts';
import AdminBlogEditor from './pages/admin/AdminBlogEditor';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<About />} />
        <Route path="about-us/who-we-are" element={<WhoWeAre />} />
        <Route path="about-us/our-team" element={<OurTeam />} />
        <Route path="about" element={<Navigate to="/about-us" replace />} />
        <Route path="about/who-we-are" element={<Navigate to="/about-us/who-we-are" replace />} />
        <Route path="about/our-team" element={<Navigate to="/about-us/our-team" replace />} />
        <Route path="programs" element={<Programs />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="get-involved" element={<Navigate to="/get-involved/intern" replace />} />
        <Route path="get-involved/intern" element={<Intern />} />
        <Route path="get-involved/volunteer" element={<Volunteer />} />
        <Route path="join-us" element={<Navigate to="/get-involved/intern" replace />} />
        <Route path="donate" element={<Navigate to="/donate/monetary" replace />} />
        <Route path="donate/monetary" element={<MonetaryDonation />} />
        <Route path="donate/in-kind" element={<InKindDonation />} />
        <Route path="free-ambulance-seva" element={<FreeAmbulanceSeva />} />
        <Route path="tax-exemption" element={<TaxExemption />} />
        <Route path="csr" element={<Csr />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="applications" element={<AdminApplications />} />
          <Route path="donations" element={<AdminDonations />} />
          <Route path="blog" element={<AdminBlogPosts />} />
          <Route path="blog/new" element={<AdminBlogEditor />} />
          <Route path="blog/:id" element={<AdminBlogEditor />} />
        </Route>
      </Route>

      <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}

export default App;
