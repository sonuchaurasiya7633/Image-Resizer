import React, { useState } from "react";
import { Moon, Sun, RefreshCw, Image as ImageIcon } from "lucide-react"; // icons

const App = () => {
  const [originalImage, setOriginalImage] = useState("/sample.png");
  const [resizedImage, setResizedImage] = useState("/sample.png");
  const [form, setForm] = useState({ width: "", height: "" });
  const [keepRatio, setKeepRatio] = useState(false);
  const [originalSize, setOriginalSize] = useState({ width: 0, height: 0 });
  const [darkMode, setDarkMode] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (keepRatio && name === "width" && originalSize.width) {
      const newHeight = Math.round(
        (value / originalSize.width) * originalSize.height
      );
      setForm({ width: value, height: newHeight });
    } else if (keepRatio && name === "height" && originalSize.height) {
      const newWidth = Math.round(
        (value / originalSize.height) * originalSize.width
      );
      setForm({ width: newWidth, height: value });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const showImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        setOriginalSize({ width: img.width, height: img.height });
      };
      img.src = url;
      setOriginalImage(url);
    }
  };

  const resizeImage = (e, format = "png") => {
    if (e) e.preventDefault();
    const image = new Image();
    image.src = originalImage;
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const targetWidth = Number(form.width);
      const targetHeight = Number(form.height);
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, 0, 0, targetWidth, targetHeight);
      const imageString = canvas.toDataURL(`image/${format}`, 0.92);
      setResizedImage(imageString);

      // auto download if triggered with format button
      if (!e) {
        const link = document.createElement("a");
        link.href = imageString;
        link.download = `resized-${form.width}x${form.height}.${format}`;
        link.click();
      }
    };
  };

  const resetAll = () => {
    setOriginalImage("/sample.png");
    setResizedImage("/sample.png");
    setForm({ width: "", height: "" });
    setKeepRatio(false);
    setShowComparison(false);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 sm:p-6 transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white"
          : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-black"
      }`}
    >
      <div className="w-full max-w-7xl bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Header */}
        <div className="col-span-1 lg:col-span-2 flex flex-wrap justify-between items-center gap-4 mb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold drop-shadow text-center w-full sm:w-auto">
            🎨 Image Resizer Pro
          </h1>
          <div className="flex gap-3 justify-center sm:justify-end w-full sm:w-auto">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 bg-white/30 rounded-lg hover:scale-110 transition"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={resetAll}
              className="p-2 bg-white/30 rounded-lg hover:scale-110 transition"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </div>

        {/* LEFT SECTION */}
        <div className="space-y-6">
          {/* Upload Box */}
          <div className="relative h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] bg-slate-900 rounded-xl p-4 overflow-hidden flex items-center justify-center">
            {originalImage === "/sample.png" ? (
              <div className="text-white text-center">
                <ImageIcon size={50} className="mx-auto mb-2 opacity-70" />
                <p>Upload an image</p>
              </div>
            ) : (
              <img
                src={originalImage}
                className="rounded-lg object-contain w-full h-full"
                alt="original"
              />
            )}
            <input
              onChange={showImage}
              accept="image/*"
              type="file"
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          {/* Form Inputs */}
          <form
            className="flex flex-col sm:flex-row gap-4"
            onSubmit={resizeImage}
          >
            <input
              name="width"
              placeholder="Width"
              className="border border-gray-300 p-2 rounded-lg flex-1 text-black"
              required
              value={form.width}
              onChange={handleChange}
              disabled={originalImage === "/sample.png"}
              type="number"
            />

            <input
              type="number"
              name="height"
              placeholder="Height"
              className="border border-gray-300 p-2 rounded-lg flex-1 text-black"
              required
              value={form.height}
              onChange={handleChange}
              disabled={originalImage === "/sample.png"}
            />

            <button
              disabled={originalImage === "/sample.png"}
              className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold py-2 px-6 sm:px-8 rounded-lg shadow-md hover:scale-105 hover:from-pink-600 hover:to-indigo-600 transition-all duration-300 disabled:opacity-50"
            >
              Resize
            </button>
          </form>

          {/* Aspect Ratio */}
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={keepRatio}
              onChange={() => setKeepRatio(!keepRatio)}
            />
            Keep Aspect Ratio
          </label>
        </div>

        {/* RIGHT SECTION */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold drop-shadow">
              Result
            </h1>
            <button
              onClick={() => setShowComparison(!showComparison)}
              className="text-sm bg-white/30 px-3 py-1 rounded hover:scale-105 transition"
            >
              {showComparison ? "Hide Comparison" : "Compare Original vs Resized"}
            </button>
          </div>

          {/* Preview Box */}
          <div className="h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] bg-slate-900 rounded-xl p-4 flex items-center justify-center overflow-auto">
            {showComparison ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div className="flex flex-col items-center">
                  <p className="text-white mb-2 text-sm">Original</p>
                  <img
                    src={originalImage}
                    className="rounded-lg max-h-[300px] sm:max-h-[400px]"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-white mb-2 text-sm">Resized</p>
                  <img
                    src={resizedImage}
                    className="rounded-lg"
                    style={{ width: form.width, height: form.height }}
                  />
                </div>
              </div>
            ) : (
              <img
                src={resizedImage}
                className="rounded-lg"
                alt="resized"
                style={{ width: form.width, height: form.height }}
              />
            )}
          </div>

          {/* Download Buttons */}
          {resizedImage !== "/sample.png" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => resizeImage(null, "png")}
                className="bg-gradient-to-r from-green-500 to-teal-600 text-white py-2 px-4 rounded-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
              >
                Download PNG
              </button>
              <button
                onClick={() => resizeImage(null, "jpeg")}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 px-4 rounded-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
              >
                Download JPG
              </button>
              <button
                onClick={() => resizeImage(null, "webp")}
                className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-2 px-4 rounded-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
              >
                Download WebP
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
