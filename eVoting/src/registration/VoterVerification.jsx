import React from 'react';
import { User } from 'lucide-react';

const VoterVerification = ({ language, setCurrentScreen }) => (
  <div className="p-6">
    <div className="bg-white rounded-xl p-6 mb-6 text-center">
      <User className="w-16 h-16 text-blue-900 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-blue-900 mb-2">
        {language === 'hindi' ? 'मतदाता सत्यापन' : 'Voter Verification'}
      </h2>
      <p className="text-gray-700 mb-6">
        {language === 'hindi'
          ? 'कृपया अपनी पहचान सत्यापित करें।'
          : 'Please verify your identity.'}
      </p>
      <button
        type="button"
        onClick={() => setCurrentScreen('photo-capture')}
        className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
      >
        {language === 'hindi' ? 'आगे बढ़ें' : 'Continue'}
      </button>
    </div>
  </div>
);

export default VoterVerification;
