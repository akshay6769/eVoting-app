// import React from "react";
// import { Radio, CreditCard, Shield, Camera } from "lucide-react";
// import BackToHome from "../pages/GoBackButton";

// export default function RegistrationInfo({ language, setCurrentScreen }) {
//   return (
//     <div className="p-6">
//       <BackToHome language={language} setCurrentScreen={setCurrentScreen} />

//       <div className="bg-white rounded-xl p-6 mb-6">
//         <h3 className="text-gray-900 font-bold text-lg mb-6">
//           {language === "hindi"
//             ? "कृपया पंजीकरण से पहले निम्नलिखित सुनिश्चित करें"
//             : "Please ensure the following before registration"}
//         </h3>

//         <div className="space-y-4">
//           <div className="flex items-start gap-3">
//             <div className="bg-blue-100 p-2 rounded-lg mt-1">
//               <Radio className="w-5 h-5 text-blue-700" />
//             </div>
//             <p className="text-gray-700 text-sm leading-relaxed">
//               {language === "hindi"
//                 ? "एप्लिकेशन के सुचारू रूप से काम करने हेतु विश्वसनीय इंटरनेट कनेक्शन का उपयोग करें"
//                 : "Use reliable internet connection for smooth functioning of the application"}
//             </p>
//           </div>

//           <div className="flex items-start gap-3">
//             <div className="bg-blue-100 p-2 rounded-lg mt-1">
//               <CreditCard className="w-5 h-5 text-blue-700" />
//             </div>
//             <p className="text-gray-700 text-sm leading-relaxed">
//               {language === "hindi"
//                 ? "आपका इलेक्ट्रॉनिक (मतदाता पहचान पत्र) संख्या"
//                 : "Your Electronic (Voter ID Card) number"}
//             </p>
//           </div>

//           <div className="flex items-start gap-3">
//             <div className="bg-blue-100 p-2 rounded-lg mt-1">
//               <Shield className="w-5 h-5 text-blue-700" />
//             </div>
//             <p className="text-gray-700 text-sm leading-relaxed">
//               {language === "hindi"
//                 ? "आपके मतदान स्मार्टफोन का मोबाइल नंबर डिवाइस प्रमाणीकरण के लिए उपयोग किया जा रहा है"
//                 : "Your voting smartphone mobile number is being used for device authentication"}
//             </p>
//           </div>

//           <div className="flex items-start gap-3">
//             <div className="bg-blue-100 p-2 rounded-lg mt-1">
//               <Camera className="w-5 h-5 text-blue-700" />
//             </div>
//             <p className="text-gray-700 text-sm leading-relaxed">
//               {language === "hindi"
//                 ? "सेल्फी लेने के लिए कैमरा उपयोग की अनुमति"
//                 : "Permission to use camera for taking selfie"}
//             </p>
//           </div>
//         </div>
//       </div>

//       <button
//         onClick={() => setCurrentScreen("mobile-verification")}
//         className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-lg transition"
//       >
//         {language === "hindi" ? "ठीक है" : "OK"}
//       </button>
//     </div>
//   );
// }
import React from "react";
import { Radio, CreditCard, Shield, Camera } from "lucide-react";
import GoBackButton from "../pages/GoBackButton";

export default function RegistrationInfo({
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

      <div className="bg-white rounded-xl p-6 mb-6">
        <h3 className="text-gray-900 font-bold text-lg mb-6">
          {language === "hindi"
            ? "कृपया पंजीकरण से पहले निम्नलिखित सुनिश्चित करें"
            : "Please ensure the following before registration"}
        </h3>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg mt-1">
              <Radio className="w-5 h-5 text-blue-700" />
            </div>
            <p className="text-gray-700 text-sm">
              {language === "hindi"
                ? "एप्लिकेशन के सुचारू रूप से काम करने हेतु विश्वसनीय इंटरनेट कनेक्शन का उपयोग करें"
                : "Use reliable internet connection"}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg mt-1">
              <CreditCard className="w-5 h-5 text-blue-700" />
            </div>
            <p className="text-gray-700 text-sm">
              {language === "hindi"
                ? "आपका इलेक्ट्रॉनिक (मतदाता पहचान पत्र) संख्या"
                : "Your Voter ID number"}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg mt-1">
              <Shield className="w-5 h-5 text-blue-700" />
            </div>
            <p className="text-gray-700 text-sm">
              {language === "hindi"
                ? "मोबाइल नंबर डिवाइस प्रमाणीकरण के लिए उपयोग होगा"
                : "Mobile number will be used for authentication"}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg mt-1">
              <Camera className="w-5 h-5 text-blue-700" />
            </div>
            <p className="text-gray-700 text-sm">
              {language === "hindi"
                ? "सेल्फी लेने के लिए कैमरा अनुमति"
                : "Camera permission required"}
            </p>
          </div>
        </div>
      </div>

      {/* ✅ FIXED BUTTON */}
      <button
        onClick={() => navigateTo("mobile-verification")}
        className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-lg transition"
      >
        {language === "hindi" ? "ठीक है" : "OK"}
      </button>
    </div>
  );
}