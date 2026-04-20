import React, { useState } from "react";

export default function VotingPage({ language }) {
  const [selectedParty, setSelectedParty] = useState(null);
  const [voteDone, setVoteDone] = useState(false);

  const parties = [
  {
    id: 1,
    name: "BSP",
    hindi: "बसपा",
    logo: "/logos/bsp.png",
    leader: "/leaders/mayawati.jpa.jpg",
  },
  {
    id: 2,
    name: "BJP",
    hindi: "भाजपा",
    logo: "/logos/bjp.png",
    leader: "/leaders/modi.jpa.jpeg",
  },
  {
    id: 3,
    name: "Congress",
    hindi: "कांग्रेस",
    logo: "/logos/congress.png",
    leader: "/leaders/rahul.jpa.webp",
  },
  {
    id: 4,
    name: "AAP",
    hindi: "आप",
    logo: "/logos/app.png",
    leader: "/leaders/kejriwal.jpa.webp",
  },
  {
    id: 5,
    name: "RJD",
    hindi: "राजद",
    logo: "/logos/rjd.png",
    leader: "/leaders/lalu.jpa.jpeg",
  },
  {
    id: 6,
    name: "JD(U)",
    hindi: "जदयू",
    logo: "/logos/jdu.png",
    leader: "/leaders/nitish.jpa.jpg",
  },
  {
    id: 14,
    name: "NOTA",
    hindi: "नोटा",
    logo: "/logos/nota.png",
    leader: "/leaders/nota.jpg", // अगर नहीं है तो डालना पड़ेगा
  },
];

  const handleVote = (id) => {
    if (voteDone) return;

    setSelectedParty(id);
    setVoteDone(true);

    setTimeout(() => {
      alert(
        language === "hindi"
          ? "आपका कीमती मतदान सफलतापूर्वक जमा हो गया है, अब आप इसे बदल नहीं सकते। धन्यवाद!"
          : "Your vote has been submitted successfully. You cannot change it now."
      );
    }, 200);
  };

  return (
    <div className="p-6">
      <h2 className="text-center font-bold text-lg mb-6">
        {language === "hindi" ? "पार्टी चुनें" : "Select Party"}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {parties.map((party) => (
          <button
            key={party.id}
            onClick={() => handleVote(party.id)}
            className={`p-4 border-2 rounded-xl transition ${
              selectedParty === party.id
                ? "bg-green-100 border-green-600"
                : "bg-white border-gray-200"
            }`}
          >
            {/* 🧑 Leader Photo */}
            <img
              src={party.leader}
              alt="leader"
              className="w-16 h-16 mx-auto rounded-full object-cover mb-2"
            />

            {/* 🏳️ Party Logo */}
            <img
              src={party.logo}
              alt="logo"
              className="w-10 h-10 mx-auto mb-2"
            />

            {/* 🏷️ Party Name */}
            <p className="font-semibold text-sm">
              {language === "hindi" ? party.hindi : party.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}