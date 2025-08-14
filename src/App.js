import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EmailAutomation from "./pages/EmailAutomation";
import LivePods from "./pages/LivePods";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import ReferralPage from "./pages/ReferralPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/email" element={<EmailAutomation />} />
        <Route path="/pods" element={<LivePods />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/referral" element={<ReferralPage />} />
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;
