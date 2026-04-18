import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { S } from "../styles";
import { theme } from "../theme";
import { Sidebar } from "../components/Sidebar";
import { UploadPage } from "../pages/UploadPage";
import { EnrichmentPage } from "../pages/EnrichmentPage";
import { LifecyclePage } from "../pages/LifecyclePage";
import { VerificationPage } from "../pages/VerificationPage";
import { ResultsPage } from "../pages/ResultsPage";
import { Menu } from "lucide-react";

export function DashboardLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("upload");
  const [extractedContacts, setExtractedContacts] = useState([]);
  const [enrichedData, setEnrichedData] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const handleNavClick = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case "upload":
        return (
          <UploadPage
            extractedContacts={extractedContacts}
            onExtracted={setExtractedContacts}
          />
        );
      case "enrichment":
        return (
          <EnrichmentPage
            extractedContacts={extractedContacts}
            enrichedData={enrichedData}
            onEnriched={setEnrichedData}
          />
        );
      case "lifecycle":
        return (
          <LifecyclePage
            enrichedData={enrichedData}
            onLifecycleComplete={setEnrichedData}
          />
        );
      case "verification":
        return (
          <VerificationPage
            enrichedData={enrichedData}
            onVerificationComplete={setEnrichedData}
          />
        );
      case "results":
        return <ResultsPage enrichedData={enrichedData} />;
      default:
        return (
          <UploadPage
            extractedContacts={extractedContacts}
            onExtracted={setExtractedContacts}
          />
        );
    }
  };

  return (
    <div style={S.app}>
      {/* Mobile hamburger */}
      <button
        onClick={() => setSidebarOpen(true)}
        style={{
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 200,
          width: 40,
          height: 40,
          borderRadius: 8,
          border: `1px solid ${theme.border}`,
          background: theme.surfaceGlass,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          color: theme.text,
          cursor: "pointer",
          display: "none",
          alignItems: "center",
          justifyContent: "center",
        }}
        className="mobile-menu-btn"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="mobile-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 99,
            display: "none",
          }}
        />
      )}

      <Sidebar
        activePage={activePage}
        onNavClick={handleNavClick}
        extractedContacts={extractedContacts}
        enrichedData={enrichedData}
        user={user?.email || "User"}
        onSignOut={handleSignOut}
        mobileOpen={sidebarOpen}
      />
      <div style={S.main} className="dashboard-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
