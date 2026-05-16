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
import { NeuralVortexBackground } from "../components/ui/NeuralVortexBackground";
import { PipelineProgress } from "../components/ui/PipelineProgress";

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

  const goTo = (page) => () => {
    setActivePage(page);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (activePage) {
      case "upload":
        return (
          <UploadPage
            extractedContacts={extractedContacts}
            onExtracted={setExtractedContacts}
            onAdvance={goTo("enrichment")}
          />
        );
      case "enrichment":
        return (
          <EnrichmentPage
            extractedContacts={extractedContacts}
            enrichedData={enrichedData}
            onEnriched={setEnrichedData}
            onAdvance={goTo("lifecycle")}
          />
        );
      case "lifecycle":
        return (
          <LifecyclePage
            enrichedData={enrichedData}
            onLifecycleComplete={setEnrichedData}
            onAdvance={goTo("verification")}
          />
        );
      case "verification":
        return (
          <VerificationPage
            enrichedData={enrichedData}
            onVerificationComplete={setEnrichedData}
            onAdvance={goTo("results")}
          />
        );
      case "results":
        return <ResultsPage enrichedData={enrichedData} />;
      default:
        return (
          <UploadPage
            extractedContacts={extractedContacts}
            onExtracted={setExtractedContacts}
            onAdvance={goTo("enrichment")}
          />
        );
    }
  };

  return (
    <div style={{ ...S.app, position: "relative" }}>
      <NeuralVortexBackground opacity={0.18} />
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
      <div
        style={{ ...S.main, position: "relative", zIndex: 2 }}
        className="dashboard-main"
      >
        <PipelineProgress
          activePage={activePage}
          extractedContacts={extractedContacts}
          enrichedData={enrichedData}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
