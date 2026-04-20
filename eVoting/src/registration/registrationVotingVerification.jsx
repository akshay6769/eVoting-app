import React from "react";
import { CheckCircle, Camera } from "lucide-react";
import GoBackButton from "../pages/GoBackButton";

export default function RegistrationVotingVerification({
  language,
  navigateTo,
  screenHistory,
  setCurrentScreen,
}) {
  return (
    <div className="p-6">

      {/* 🔙 Back Button */}
      <GoBackButton
        language={language}
        screenHistory={screenHistory}
        setCurrentScreen={setCurrentScreen}
      />

      {/* ✅ Verification Block */}
      <div className="bg-green-50 border-2 border-green-500 rounded-xl p-4 mb-6 text-center">
        <div className="flex items-center justify-center gap-2 text-green-700 font-bold mb-3">
          <span className="w-2 h-2 bg-green-600 rounded-full"></span>
          {language === "hindi" ? "सत्यापित" : "Verified"}
        </div>

        {/* 🪪 Voter Card Image */}
        <img
          src="/VoterCard.jpg"   // ✅ FIXED
          alt="Voter Card"
          className="mx-auto rounded-lg border border-gray-300 mb-4"
        />

        <p className="text-green-800 font-semibold">
          {language === "hindi"
            ? "आपका विवरण सफलतापूर्वक सत्यापित हो गया है"
            : "Your details have been successfully verified"}
        </p>
      </div>

      {/* 📸 Instructions */}
      <div className="bg-gray-50 rounded-xl p-6 mb-8">
        <h3 className="text-gray-900 font-bold text-center mb-6">
          {language === "hindi"
            ? "फोटो कैप्चर करते समय ध्यान देने योग्य बातें"
            : "Things to keep in mind while capturing photo"}
        </h3>

        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="text-green-900 font-bold">
              {language === "hindi" ? "क्या करें" : "What to do"}
            </span>
          </div>

          <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
            <li>साफ पृष्ठभूमि रखें</li>
            <li>चेहरा स्पष्ट और केंद्र में हो</li>
            <li>अच्छी रोशनी का प्रयोग करें</li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Camera className="w-6 h-6 text-red-600" />
            <span className="text-red-900 font-bold">
              {language === "hindi" ? "क्या न करें" : "What not to do"}
            </span>
          </div>

          <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
            <li>चेहरे पर छाया न हो</li>
            <li>टोपी या चश्मा न पहनें</li>
            <li>धुंधली फोटो न लें</li>
          </ul>
        </div>
      </div>

      {/* 🚀 Next Button */}
      <button
        onClick={() => navigateTo("photo-capture")}
        className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-lg"
      >
        {language === "hindi" ? "फोटो कैप्चर करें" : "Capture Photo"}
      </button>
    </div>
  );
}