import { useState } from "react";
import { S } from "./styles";
import { GLOBAL_CSS } from "./theme";
import { LoginPage } from "./pages/LoginPage";
import { UploadPage } from "./pages/UploadPage";
import { EnrichmentPage } from "./pages/EnrichmentPage";
import { LifecyclePage } from "./pages/LifecyclePage";
import { VerificationPage } from "./pages/VerificationPage";
import { ResultsPage } from "./pages/ResultsPage";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("upload");
  const [extractedContacts, setExtractedContacts] = useState([]);
  const [enrichedData, setEnrichedData] = useState([]);

  if (!user) return <LoginPage onLogin={setUser} />;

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
      <style>{GLOBAL_CSS}</style>
      <Sidebar
        activePage={activePage}
        onNavClick={setActivePage}
        extractedContacts={extractedContacts}
        enrichedData={enrichedData}
        user={user}
        onSignOut={() => {
          setUser(null);
          setExtractedContacts([]);
          setEnrichedData([]);
        }}
      />
      <div style={S.main} key={activePage}>
        {renderPage()}
      </div>
    </div>
  );
}
