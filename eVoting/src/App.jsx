import React, { useState } from "react";
import { Globe } from "lucide-react";

import Home from "./pages/Home";
import VotingPage from "./pages/VotingPage";
import RegistrationInfo from "./registration/Registrationinfo";
import MobileVerification from "./registration/MobileVerification";
import RegistrationVotingVerification from "./registration/registrationVotingVerification";
import PhotoCapture from "./registration/PhotoCapture";
import VoterIdEntry from "./pages/voting/VoterIdEntry";

export default function App() {
  const [language, setLanguage] = useState("hindi");
  const [currentScreen, setCurrentScreen] = useState("home");
  const [screenHistory, setScreenHistory] = useState(["home"]);

  // ✅ Navigation function
  const navigateTo = (screen) => {
    setScreenHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  // Form Data
  const [formData, setFormData] = useState({
    voterIdNumber: "",
    mobileNumber: "",
  });

  const handleInputChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  // 🔥 Screen Renderer
  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return (
          <Home
            language={language}
            setLanguage={setLanguage}
            navigateTo={navigateTo}
          />
        );

      case "registration-info":
        return (
          <RegistrationInfo
            language={language}
            navigateTo={navigateTo}
            screenHistory={screenHistory}
            setCurrentScreen={setCurrentScreen}
          />
        );

      case "mobile-verification":
        return (
          <MobileVerification
            language={language}
            formData={formData}
            setFormData={setFormData}
            handleInputChange={handleInputChange}
            navigateTo={navigateTo}
            screenHistory={screenHistory}
            setCurrentScreen={setCurrentScreen}
          />
        );

      case "voter-verification":
        return (
          <RegistrationVotingVerification
            language={language}
            navigateTo={navigateTo}
            screenHistory={screenHistory}       // ✅ ADD THIS
            setCurrentScreen={setCurrentScreen} // ✅ ADD THIS
          />
        );

      case "photo-capture":
        return (
          <PhotoCapture
            language={language}
            navigateTo={navigateTo}
            screenHistory={screenHistory}       // ✅ ADD THIS
            setCurrentScreen={setCurrentScreen} // ✅ ADD THIS
          />
        );

      case "voter-id-entry":
        return (
          <VoterIdEntry
  language={language}
  navigateTo={navigateTo}
/>
        );

      case "voting-page":
        return <VotingPage language={language} />;

      default:
        return (
          <Home
            language={language}
            setLanguage={setLanguage}
            navigateTo={navigateTo}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* 🌐 Header */}
      <header className="bg-blue-900 text-white p-4 flex items-center justify-between">
        <h1 className="font-bold text-lg">
          {language === "hindi"
            ? "बिहार ई-मतदान प्रणाली"
            : "Bihar eVoting System"}
        </h1>

        <button
          onClick={() =>
            setLanguage(language === "hindi" ? "english" : "hindi")
          }
          className="flex items-center gap-2 bg-blue-800 hover:bg-blue-700 px-3 py-1 rounded-md text-sm transition"
        >
          <Globe className="w-4 h-4" />
          {language === "hindi" ? "English" : "हिन्दी"}
        </button>
      </header>

      {/* Main Content */}
      <div className="max-w-md mx-auto bg-white shadow-md rounded-lg mt-6">
        {renderScreen()}
      </div>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 mt-4 p-4">
        © 2025 Bihar eVoting Authority
      </footer>
    </div>
  );
}