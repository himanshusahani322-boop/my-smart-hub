import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProjectDetails from "./pages/ProjectDetails";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";

import Checkout from "./pages/Checkout";

import Orders from "./pages/Orders";
import Reviews from "./pages/Reviews";

import Profile from "./pages/Profile";
import CategoryPage from "./pages/CategoryPage";
import SocialChatPage from "./pages/SocialChatPage";
import SocialAdminPage from "./pages/SocialAdminPage";

import StudyMaterial from "./pages/StudyMaterial";
import PYQPage from "./pages/PYQPage";
import IndustryNews from "./pages/IndustryNews";
import NotesPage from "./pages/NotesPage";
import PdfViewerPage from "./pages/PdfViewerPage";
import BusinessPage from "./pages/BusinessPage";
import RequestQuote from "./pages/RequestQuote";
import SocialHub from "./pages/SocialHub";

import Artists from "./pages/Artists";
import ArtistProfile from "./pages/ArtistProfile";
import CustomSketchRequest from "./pages/CustomSketchRequest";
import ResultUniversityPage from './pages/result/ResultUniversityPage';
import ResultCoursePage from './pages/result/ResultCoursePage';
import ResultSemesterPage from './pages/result/ResultSemesterPage';
import ResultDisplayPage from './pages/result/ResultDisplayPage';
import PyqCoursePage from './pages/pyq/PyqCoursePage';
import PyqSemesterPage from './pages/pyq/PyqSemesterPage';

function AppContent() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
      <Routes>

        <Route path="/artists" element={<Artists />} />

<Route
  path="/artist/:artistId"
  element={<ArtistProfile />}
/>

<Route
  path="/artist/:artistId/custom"
  element={<CustomSketchRequest />}
/>

        <Route path="/" element={<Home />} />

        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />

        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />

        <Route path="/project/:id" element={<ProjectDetails />} />

        <Route path="/category/:categoryName" element={<CategoryPage />} />

        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />

        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

        <Route path="/reviews" element={<Reviews />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<Profile />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/study-material/:branch" element={<StudyMaterial />} />
        <Route path="/study-material/:branch/pyq" element={<PYQPage />} />
        <Route path="/study-material/:branch/pyq/:university" element={<ProtectedRoute><PyqCoursePage /></ProtectedRoute>} />
        <Route path="/study-material/:branch/pyq/:university/:course" element={<ProtectedRoute><PyqSemesterPage /></ProtectedRoute>} />
        <Route path="/study-material/:branch/news" element={<IndustryNews />} />
        <Route
               //path="/study-material/:branch/vacancies"
               //element={<Navigate to="https://www.sarkariresult.com/" replace />}
             />
        <Route path="/study-material/:branch/notes" element={<NotesPage />} />
        <Route path="/study-material/:branch/notes/:noteId" element={<PdfViewerPage />} />
        <Route path="/study-material/:branch/result" element={<ProtectedRoute><ResultUniversityPage /></ProtectedRoute>} />
        <Route path="/study-material/:branch/result/:university" element={<ProtectedRoute><ResultCoursePage /></ProtectedRoute>} />
        <Route path="/study-material/:branch/result/:university/:course" element={<ProtectedRoute><ResultSemesterPage /></ProtectedRoute>} />
        <Route path="/study-material/:branch/result/:university/:course/:semester" element={<ProtectedRoute><ResultDisplayPage /></ProtectedRoute>} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/request-quote" element={<RequestQuote />} />
        <Route path="/social" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/explore" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/messages" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/create" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/profile" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/settings" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/groups" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/events" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/marketplace" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/bookmarks" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/room-rent" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/post/:postId" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/chat" element={<ProtectedRoute><SocialChatPage /></ProtectedRoute>} />
        <Route path="/social/notifications" element={<ProtectedRoute><SocialHub /></ProtectedRoute>} />
        <Route path="/social/admin" element={<ProtectedRoute><SocialAdminPage /></ProtectedRoute>} />

      </Routes>
      </main>

      {location.pathname === "/" && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
