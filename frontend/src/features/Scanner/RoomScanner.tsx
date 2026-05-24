import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/* ---------------- TYPES ---------------- */

type Product = {
  id: number;
  name: string;
  productType: string;
  pictureUrl: string;
  salePrice: number;
};

/* ---------------- STORAGE KEYS ---------------- */

const STORAGE_IMAGE_KEY = 'room_scanner_image';
const STORAGE_SUGGESTIONS_KEY = 'room_scanner_suggestions';

/* ---------------- COMPONENT ---------------- */

export default function RoomScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);

  /* -------- Load products -------- */

  useEffect(() => {
    fetch('/product.json')
      .then(res => res.json())
      .then(data => setAllProducts(data))
      .catch(err => console.error(err));
  }, []);

  /* -------- Restore saved state -------- */

  useEffect(() => {
    const savedImage = localStorage.getItem(STORAGE_IMAGE_KEY);
    const savedSuggestions = localStorage.getItem(STORAGE_SUGGESTIONS_KEY);

    if (savedImage) {
      setImage(savedImage);
    }

    if (savedSuggestions) {
      setSuggestions(JSON.parse(savedSuggestions));
    }
  }, []);

  /* -------- Camera handling -------- */

  useEffect(() => {
    if (!showCamera) return;

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });

    return () => stopCamera();
  }, [showCamera]);

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream | null;
    stream?.getTracks().forEach(track => track.stop());
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    canvas.getContext('2d')?.drawImage(video, 0, 0);
    const img = canvas.toDataURL('image/png');

    setImage(img);
    localStorage.setItem(STORAGE_IMAGE_KEY, img);

    setShowCamera(false);
    suggestFurniture();
  };

  /* -------- Upload -------- */

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imgUrl = URL.createObjectURL(file);
    setImage(imgUrl);
    localStorage.setItem(STORAGE_IMAGE_KEY, imgUrl);

    suggestFurniture();
  };

  /* -------- Suggest 1 product per category -------- */

  const suggestFurniture = () => {
    if (!allProducts.length) return;

    const categoryMap: Record<string, Product[]> = {};

    allProducts.forEach(p => {
      if (!categoryMap[p.productType]) {
        categoryMap[p.productType] = [];
      }
      categoryMap[p.productType].push(p);
    });

    const result = Object.values(categoryMap).map(list => {
      const index = Math.floor(Math.random() * list.length);
      return list[index];
    });

    setSuggestions(result);
    localStorage.setItem(STORAGE_SUGGESTIONS_KEY, JSON.stringify(result));
  };

  /* -------- Optional: clear scan -------- */

  const clearScan = () => {
    setImage(null);
    setSuggestions([]);
    localStorage.removeItem(STORAGE_IMAGE_KEY);
    localStorage.removeItem(STORAGE_SUGGESTIONS_KEY);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Room Scan & Furniture Suggestions
      </h1>

      {/* Controls */}
      <div className="border rounded-md p-6 bg-white mb-8">
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setShowCamera(true)}
            className="px-5 py-2 bg-gray-800 text-white text-sm rounded hover:bg-gray-700"
          >
            Open Camera
          </button>

          <label className="px-5 py-2 border border-gray-300 text-sm rounded cursor-pointer hover:bg-gray-50">
            Upload Photo
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleUpload}
            />
          </label>

          {(image || suggestions.length > 0) && (
            <button
              onClick={clearScan}
              className="px-5 py-2 text-sm border rounded hover:bg-gray-50"
            >
              Clear Scan
            </button>
          )}
        </div>

        {image && (
          <img
            src={image}
            alt="Room Preview"
            className="mt-6 w-full max-h-96 object-cover rounded border"
          />
        )}
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
          <div className="bg-white w-full max-w-lg rounded-md p-5">
            <h2 className="text-base font-medium text-gray-800 mb-3">
              Capture Photo
            </h2>

            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full rounded border"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  stopCamera();
                  setShowCamera(false);
                }}
                className="px-4 py-2 text-sm border rounded hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={capturePhoto}
                className="px-4 py-2 text-sm bg-gray-800 text-white rounded hover:bg-gray-700"
              >
                Capture
              </button>
            </div>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} hidden />

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <>
          <h2 className="text-xl font-medium text-gray-800 mb-4">
            Recommended Furniture
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map(product => (
              <Link to={`/product/${product.id}`} key={product.id}>
                <div className="border rounded-md bg-white hover:shadow transition">
                  <img
                    src={product.pictureUrl}
                    alt={product.name}
                    className="w-full h-52 object-cover rounded-t-md"
                  />

                  <div className="p-4">
                    <h3 className="text-sm font-medium text-gray-800">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      ₹{product.salePrice.toLocaleString('en-IN')}
                    </p>

                    <p className="text-xs text-gray-400 mt-1 capitalize">
                      {product.productType}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
