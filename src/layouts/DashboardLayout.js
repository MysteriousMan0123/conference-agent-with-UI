import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { S } from "../styles";
import { Sidebar } from "../components/Sidebar";
import { UploadPage } from "../pages/UploadPage";
import { EnrichmentPage } from "../pages/EnrichmentPage";
import { LifecyclePage } from "../pages/LifecyclePage";
import { VerificationPage } from "../pages/VerificationPage";
import { ResultsPage } from "../pages/ResultsPage";

export function DashboardLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("upload");
  const [extractedContacts, setExtractedContacts] = useState([]);
  const [enrichedData, setEnrichedData] = useState([]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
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
      <Sidebar
        activePage={activePage}
        onNavClick={setActivePage}
        extractedContacts={extractedContacts}
        enrichedData={enrichedData}
        user={user?.email || "User"}
        onSignOut={handleSignOut}
      />
      <div style={S.main} key={activePage}>
        {renderPage()}
      </div>
    </div>
  );
}
