import React from "react";
import { CreditCard, User, Camera, Smartphone } from "lucide-react";
import GoBackButton from "../pages/GoBackButton";

export default function MobileVerification({
  language,
  formData,
  handleInputChange,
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

      {/* Stepper */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="w-0.5 h-12 bg-gray-300 my-1"></div>
          </div>
          <span className="text-gray-900 font-semibold">
            {language === "hindi"
              ? "वोटिंग स्मार्टफोन सत्यापन"
              : "Voting Smartphone Verification"}
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white">
              <User className="w-5 h-5" />
            </div>
            <div className="w-0.5 h-12 bg-gray-300 my-1"></div>
          </div>
          <span className="text-gray-500 font-semibold">
            {language === "hindi" ? "मतदाता सत्यापन" : "Voter Verification"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white">
              <Camera className="w-5 h-5" />
            </div>
          </div>
          <span className="text-gray-500 font-semibold">
            {language === "hindi" ? "फोटो कैप्चर" : "Photo Capture"}
          </span>
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-xl p-6 mb-6">
        {/* EPIC */}
        <div className="mb-6">
          <label className="text-gray-900 font-semibold block mb-3">
            {language === "hindi"
              ? "अपने मतदाता पहचान पत्र का EPIC नंबर दर्ज करें"
              : "Enter your EPIC (Voter ID) number"}
          </label>

          <div className="relative">
            <input
              type="text"
              placeholder="ABC1234567"   // ✅ ADDED
              value={formData.voterIdNumber}
              onChange={(e) =>
                handleInputChange("voterIdNumber", e.target.value.toUpperCase())
              }
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-blue-600"
            />
            <CreditCard className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
          </div>

          {/* 🔹 Hint */}
          <p className="text-xs text-gray-500 mt-2">
            {language === "hindi"
              ? "उदाहरण: ABC1234567"
              : "Example: ABC1234567"}
          </p>
        </div>

        {/* MOBILE */}
        <div>
          <label className="text-gray-900 font-semibold block mb-3">
            {language === "hindi"
              ? "मोबाइल नंबर दर्ज करें"
              : "Enter mobile number"}
          </label>

          <div className="relative">
            <input
              type="tel"
              placeholder="9876543210"   // ✅ ADDED
              value={formData.mobileNumber}
              onChange={(e) =>
                handleInputChange("mobileNumber", e.target.value)
              }
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-blue-600"
            />
            <Smartphone className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
          </div>

          {/* 🔹 Hint */}
          <p className="text-xs text-gray-500 mt-2">
            {language === "hindi"
              ? "10 अंकों का मोबाइल नंबर"
              : "10 digit mobile number"}
          </p>
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={() => {
          const epic = formData.voterIdNumber.trim();
          const mobile = formData.mobileNumber.trim();

          if (!epic) return alert("EPIC number required");
          if (!mobile) return alert("Mobile number required");

          if (!/^[A-Z]{3}[0-9]{7}$/.test(epic)) {
            alert("Invalid EPIC format (ABC1234567)");
            return;
          }

          if (mobile.length !== 10) {
            alert("Enter valid 10 digit mobile number");
            return;
          }

          if (epic !== "TET2495778" || mobile !== "8271461580") {
            alert(
              language === "hindi"
                ? "गलत EPIC या मोबाइल नंबर"
                : "Invalid EPIC or Mobile Number"
            );
            return;
          }

          localStorage.setItem("voterId", epic);
          localStorage.setItem("mobile", mobile);

          navigateTo("voter-verification");
        }}
        className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-lg"
      >
        {language === "hindi" ? "जमा करें" : "Submit"}
      </button>
    </div>
  );
}