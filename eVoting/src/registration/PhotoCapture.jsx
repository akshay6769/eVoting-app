import React, { useState, useRef, useEffect } from "react";
import { Camera, CheckCircle, ArrowLeft, Undo2 } from "lucide-react";

export default function PhotoCapture({ language, navigateTo }) {
  const [photo, setPhoto] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  // 🎥 Start camera on load
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  // 🔹 Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (error) {
      alert(
        language === "hindi"
          ? "कैमरा तक पहुँच संभव नहीं है। कृपया अनुमति दें।"
          : "Unable to access camera. Please grant permission."
      );
    }
  };

  // 🔹 Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  // 📸 Capture photo
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    setPhoto(imageData);
    stopCamera();
  };

  // 🔁 Retake
  const undoPhoto = () => {
    setPhoto(null);
    startCamera();
  };

  return (
    <div className="p-6">
      {/* 🔙 Back Button */}
      <button
        onClick={() => {
          stopCamera();
          navigateTo("voter-verification"); // ✅ FIXED
        }}
        className="flex items-center text-blue-700 font-semibold mb-4"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        {language === "hindi" ? "वापस जाएं" : "Go Back"}
      </button>

      <h2 className="text-gray-900 font-bold text-center mb-4">
        {language === "hindi" ? "अपनी फोटो कैप्चर करें" : "Capture Your Photo"}
      </h2>

      {/* 📷 Camera */}
      {!photo ? (
        <div className="flex flex-col items-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full rounded-lg mb-4 border border-gray-300"
          />
          <canvas ref={canvasRef} className="hidden" />

          {!cameraActive && (
            <button
              onClick={startCamera}
              className="bg-gray-100 border-2 border-gray-300 rounded-lg py-2 px-4 mb-2"
            >
              {language === "hindi" ? "कैमरा चालू करें" : "Start Camera"}
            </button>
          )}

          <button
            onClick={capturePhoto}
            disabled={!cameraActive}
            className={`${
              cameraActive
                ? "bg-blue-900 hover:bg-blue-800"
                : "bg-gray-400 cursor-not-allowed"
            } text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2`}
          >
            <Camera className="w-5 h-5" />
            {language === "hindi" ? "फोटो लें" : "Capture"}
          </button>
        </div>
      ) : (
        <div className="text-center">
          <img
            src={photo}
            alt="Captured"
            className="rounded-lg mx-auto mb-4 border border-gray-300"
          />

          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-4" />

          <p className="text-green-800 font-semibold mb-4">
            {language === "hindi"
              ? "फोटो सफलतापूर्वक कैप्चर की गई"
              : "Photo captured successfully"}
          </p>

          <div className="flex justify-center gap-4">
            {/* 🔁 Retake */}
            <button
              onClick={undoPhoto}
              className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg"
            >
              <Undo2 className="w-4 h-4" />
              {language === "hindi" ? "फिर से लें" : "Retake"}
            </button>

            {/* 🏠 Go Home */}
            <button
              onClick={() => {
                const voterData = {
                  photo: photo,
                };

                localStorage.setItem(
                  "voterData",
                  JSON.stringify(voterData)
                );

                navigateTo("home"); // ✅ FIXED
              }}
              className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-lg"
            >
              {language === "hindi" ? "होम पर जाएं" : "Go to Home"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}