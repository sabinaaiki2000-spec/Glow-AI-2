
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Image as ImageIcon, Loader2, AlertCircle, Smartphone, X } from 'lucide-react';
import { compressImage } from '../utils/imageUtils';

interface ImageUploadProps {
  onImageReady: (base64: string) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageReady }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Cleanup stream on unmount
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError("Please upload a valid image file.");
      return;
    }
    processFile(file);
  };

  const processFile = async (file: File | Blob) => {
    try {
      setIsProcessing(true);
      setError(null);
      const fileToCompress = file instanceof File ? file : new File([file], "camera_capture.jpg", { type: 'image/jpeg' });
      const compressed = await compressImage(fileToCompress);
      onImageReady(compressed.split(',')[1]);
    } catch (err) {
      setError("Failed to process image. Try another one.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user', 
          width: { ideal: 1024 }, 
          height: { ideal: 1024 } 
        }, 
        audio: false 
      });
      streamRef.current = stream;
      setShowCamera(true);
      
      // Need to wait for the element to be in DOM before assigning srcObject
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().catch(e => console.error("Play failed", e));
          };
        }
      }, 50);
    } catch (err) {
      console.error("Camera access error:", err);
      setError("Could not access camera. Please check browser permissions.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      // Mirror if using front camera
      ctx?.translate(canvas.width, 0);
      ctx?.scale(-1, 1);
      ctx?.drawImage(videoRef.current, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) {
          stopCamera();
          processFile(blob);
        }
      }, 'image/jpeg', 0.8);
    }
  };

  if (showCamera) {
    return (
      <div className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md flex flex-col gap-6 items-center">
          <div className="relative w-full aspect-square rounded-[32px] overflow-hidden shadow-2xl bg-gray-900 border border-white/10">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
            <button 
              onClick={stopCamera}
              className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-all"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex flex-col items-center gap-4 w-full">
            <p className="text-white/70 text-sm font-medium">Position your face within the frame</p>
            <button 
              onClick={capturePhoto}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              <div className="w-16 h-16 border-4 border-gray-100 rounded-full bg-white flex items-center justify-center">
                <div className="w-12 h-12 bg-pink-500 rounded-full"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto px-6 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-1">Get Analyzed</h2>
        <p className="text-gray-500 text-sm">Upload or take a clear selfie for AI analysis</p>
      </div>

      <div className="flex flex-col gap-4 w-full">
        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-[24px] p-8 transition-all cursor-pointer group flex flex-col items-center justify-center
            ${isProcessing ? 'border-gray-200 bg-gray-50' : 'border-pink-200 bg-pink-50/30 hover:bg-pink-50 hover:border-pink-300'}
          `}
        >
          <input 
            type="file" 
            className="hidden" 
            ref={fileInputRef} 
            accept="image/*"
            onChange={handleFileChange}
            disabled={isProcessing}
          />
          
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <Loader2 size={32} className="text-pink-500 animate-spin mb-2" />
              <p className="text-pink-600 font-bold text-sm">Processing...</p>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-pink-500 shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Upload size={24} />
              </div>
              <p className="font-bold text-gray-700 text-sm mb-1">Upload Photo</p>
              <p className="text-gray-400 text-xs text-center">Tap to browse files</p>
            </>
          )}
        </div>

        <button 
          onClick={startCamera}
          className="w-full py-4 bg-white border-2 border-gray-100 rounded-[24px] flex items-center justify-center gap-3 text-lg font-bold text-gray-700 hover:border-pink-200 hover:bg-pink-50/20 transition-all shadow-sm group"
        >
          <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
            <Camera size={20} />
          </div>
          Use Camera
        </button>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 w-full">
          <AlertCircle size={18} />
          <span className="text-xs font-medium">{error}</span>
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-2 w-full text-center">
        <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
          <div className="w-1 h-1 rounded-full bg-green-400"></div>
          Face visible
        </div>
        <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
          <div className="w-1 h-1 rounded-full bg-green-400"></div>
          Even lighting
        </div>
        <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
          <div className="w-1 h-1 rounded-full bg-green-400"></div>
          No filters
        </div>
        <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
          <div className="w-1 h-1 rounded-full bg-green-400"></div>
          Natural look
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
