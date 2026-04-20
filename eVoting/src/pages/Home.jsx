import React from "react";
import { Calendar, Smartphone, ArrowRight, Globe } from "lucide-react";

export default function Home({ language, setLanguage, navigateTo }) {
  return (
    <div className="p-6">
      {/* 🔘 Header Section */}
      <div className="bg-white border-2 border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-gray-900 text-lg font-bold">
            {language === "hindi"
              ? "बिहार नगर पालिका चुनाव 2025"
              : "Bihar Municipal Election 2025"}
          </h2>

          {/* 🌐 Language Toggle */}
          <button
            onClick={() =>
              setLanguage(language === "hindi" ? "english" : "hindi")
            }
            className="flex items-center gap-2 px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition"
          >
            <Globe className="w-4 h-4 text-blue-600" />
            {language === "hindi" ? "English" : "हिन्दी"}
          </button>
        </div>

        {/* 🕓 Live Label */}
        <div className="flex items-center justify-between mt-3">
          <span className="flex items-center gap-2 text-green-600 font-semibold text-sm">
            <span className="w-2 h-2 bg-green-600 rounded-full"></span>
            {language === "hindi" ? "लाइव" : "Live"}
          </span>
        </div>

        {/* 📅 Dates Section */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          {/* Registration */}
          <div>
            <div className="text-blue-900 font-semibold mb-2">
              {language === "hindi" ? "पंजीकरण" : "Registration"}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700 mb-1">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>17/5/2025, 12:46 pm</span>
            </div>
            <div className="text-center text-xs text-gray-500 my-1">
              {language === "hindi" ? "से" : "to"}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>6/6/2025, 12:44 pm</span>
            </div>
          </div>

          {/* Voting */}
          <div>
            <div className="text-blue-900 font-semibold mb-2">
              {language === "hindi" ? "मतदान" : "Voting"}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700 mb-1">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>21/5/2025, 12:44 pm</span>
            </div>
            <div className="text-center text-xs text-gray-500 my-1">
              {language === "hindi" ? "से" : "to"}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>6/6/2025, 1:00 pm</span>
            </div>
          </div>
        </div>
      </div>

      {/* 🧭 Navigation Buttons */}
      <div className="space-y-3">
        {/* Registration */}
        <button
          onClick={() => navigateTo("registration-info")}
          className="w-full bg-gray-50 hover:bg-gray-100 border-2 border-gray-200 rounded-xl p-4 flex items-center justify-between transition group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Smartphone className="w-6 h-6 text-blue-700" />
            </div>
            <span className="text-gray-900 font-semibold text-lg">
              {language === "hindi" ? "पंजीकरण" : "Registration"}
            </span>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
        </button>

        {/* Vote */}
        <button
          onClick={() => navigateTo("voter-id-entry")}
          className="w-full bg-gray-50 hover:bg-gray-100 border-2 border-gray-200 rounded-xl p-4 flex items-center justify-between transition group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Smartphone className="w-6 h-6 text-blue-700" />
            </div>
            <span className="text-gray-900 font-semibold text-lg">
              {language === "hindi" ? "वोट" : "Vote"}
            </span>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
        </button>

        {/* Help */}
        <button
          onClick={() => navigateTo("help")}
          className="w-full bg-gray-50 hover:bg-gray-100 border-2 border-gray-200 rounded-xl p-4 flex items-center justify-between transition group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Smartphone className="w-6 h-6 text-blue-700" />
            </div>
            <span className="text-gray-900 font-semibold text-lg">
              {language === "hindi" ? "सहायता" : "Help"}
            </span>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
        </button>
      </div>
    </div>
  );
}