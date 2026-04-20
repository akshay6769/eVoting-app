import React from "react";
import { ArrowLeft } from "lucide-react";

export default function GoBackButton({ language, setCurrentScreen, screenHistory }) {
  const handleGoBack = () => {
    if (screenHistory.length > 1) {
      const previousScreen = screenHistory[screenHistory.length - 2];
      setCurrentScreen(previousScreen);
    } else {
      setCurrentScreen("home");
    }
  };

  return (
    <button
      onClick={handleGoBack}
      className="flex items-center gap-2 px-4 py-2 mb-4 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 hover:bg-gray-100 transition"
    >
      <ArrowLeft className="w-5 h-5 text-blue-600" />
      <span className="font-semibold">
        {language === "hindi" ? "वापस जाएं" : "Go Back"}
      </span>
    </button>
  );
}
