import React, { useState } from "react";
import { ArrowLeft, CreditCard, ArrowRight, AlertCircle } from "lucide-react";

export default function VoterIdEntry({ language, navigateTo }) {
  const [voterId, setVoterId] = useState("");
  const [error, setError] = useState("");
  const [verifiedPhoto, setVerifiedPhoto] = useState(null);

  const handleSubmit = () => {
    const epic = voterId.trim().toUpperCase();

    // ❌ Empty check
    if (!epic) {
      setError(
        language === "hindi"
          ? "कृपया अपना मतदाता पहचान पत्र नंबर दर्ज करें"
          : "Please enter your Voter ID number"
      );
      return;
    }

    // ❌ Format check
    if (!/^[A-Z]{3}[0-9]{7}$/.test(epic)) {
      setError(
        language === "hindi"
          ? "गलत EPIC फॉर्मेट (ABC1234567)"
          : "Invalid EPIC format (ABC1234567)"
      );
      return;
    }

    // ✅ Demo DB value
    const storedEpicNumber = "TET2495778";

    // ❌ Wrong EPIC
    if (epic !== storedEpicNumber) {
      setVerifiedPhoto(null);
      setError(
        language === "hindi"
          ? "मतदाता पहचान पत्र नंबर नहीं मिला"
          : "Voter ID Not Found"
      );
      return;
    }

    // ✅ SUCCESS
    setError("");
    setVerifiedPhoto("/VoterCard.jpg"); // image from public folder
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      
      {/* 🔙 Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
  onClick={() => navigateTo("home")}
  className="p-2 hover:bg-gray-100 rounded-lg transition"
>
  <ArrowLeft className="w-6 h-6 text-gray-700" />
</button>

        <h1 className="text-xl font-bold text-gray-900">
          {language === "hindi"
            ? "मतदाता पहचान पत्र सत्यापन"
            : "Voter ID Verification"}
        </h1>
      </div>

      {/* 📦 Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-100 p-4 rounded-full">
            <CreditCard className="w-12 h-12 text-blue-600" />
          </div>
        </div>

        <h2 className="text-center text-lg font-semibold text-gray-900 mb-2">
          {language === "hindi"
            ? "अपना मतदाता पहचान पत्र नंबर दर्ज करें"
            : "Enter Your Voter ID Number"}
        </h2>

        <p className="text-center text-sm text-gray-600 mb-6">
          {language === "hindi"
            ? "मतदाता पहचान पत्र पर दिखाया गया EPIC नंबर दर्ज करें"
            : "Enter the EPIC number from your Voter ID card"}
        </p>

        {/* 🧾 Input */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === "hindi"
                ? "मतदाता पहचान पत्र नंबर"
                : "Voter ID Number"}
            </label>

            <input
              type="text"
              value={voterId}
              onChange={(e) => {
                setVoterId(e.target.value.toUpperCase());
                setError("");
                setVerifiedPhoto(null);
              }}
              placeholder="ABC1234567"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-lg font-mono"
              maxLength={10}
            />
          </div>

          {/* ❌ Error */}
          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* ℹ️ Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>{language === "hindi" ? "नोट:" : "Note:"}</strong>{" "}
              {language === "hindi"
                ? "EPIC नंबर 10 अक्षरों का होता है (3 अक्षर + 7 अंक)"
                : "EPIC is a 10 character code (3 letters + 7 digits)"}
            </p>
          </div>

          {/* 🔘 Submit */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            {language === "hindi" ? "जारी रखें" : "Continue"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* ✅ VERIFIED BLOCK */}
        {verifiedPhoto && (
          <div className="mt-6 p-4 bg-green-50 border-4 border-green-600 rounded-xl text-center">
            
            <h3 className="text-green-800 font-bold mb-3">
              {language === "hindi" ? "सत्यापित!" : "Verified!"}
            </h3>

            <img
              src={verifiedPhoto}
              alt="Voter"
              className="w-48 mx-auto rounded-lg border-2 border-green-600"
            />

            <p className="mt-2 text-green-700 text-sm">
              {language === "hindi" ? "मतदाता की तस्वीर" : "Voter Photo"}
            </p>

            {/* 🚀 GO TO VOTING */}
            <button
              onClick={() => navigateTo("voting-page")}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg"
            >
              {language === "hindi" ? "आगे बढ़ें" : "Proceed to Vote"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}