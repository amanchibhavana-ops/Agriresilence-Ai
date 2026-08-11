import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CropType } from '../types';
import { DEMO_SAMPLE_IMAGES } from '../data/demoImages';
import { Upload, X, Check, Image as ImageIcon, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  onAnalyzeSuccess?: () => void;
}

export const ImageUploader: React.FC<Props> = ({ onAnalyzeSuccess }) => {
  const { selectedCrop, setSelectedCrop, isAnalyzing, analyzeCrop, t } = useApp();

  const [imagePreview, setImagePreview] = useState<string | null>(DEMO_SAMPLE_IMAGES.tomato);
  const [symptomsText, setSymptomsText] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableCrops: CropType[] = [
    'Tomato',
    'Rice',
    'Wheat',
    'Cotton',
    'Maize',
    'Chili',
    'Potato',
    'Sugarcane',
    'Onion',
    'Groundnut',
  ];

  const handleFileChange = (file: File) => {
    setErrorMsg(null);
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Invalid image file format. Please upload JPG, JPEG, PNG, or WEBP.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Image size exceeds 10MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSelectSample = (sampleKey: keyof typeof DEMO_SAMPLE_IMAGES, crop: CropType) => {
    setImagePreview(DEMO_SAMPLE_IMAGES[sampleKey]);
    setSelectedCrop(crop);
    setErrorMsg(null);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRunAnalysis = async () => {
    if (!imagePreview) {
      setErrorMsg('Please select or upload a crop leaf image first.');
      return;
    }
    setErrorMsg(null);
    await analyzeCrop(imagePreview, selectedCrop, symptomsText);
    if (onAnalyzeSuccess) {
      onAnalyzeSuccess();
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-6">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <Upload className="w-5 h-5 text-agri-600" />
        <h3 className="text-lg font-bold text-slate-900">{t.uploadHeading}</h3>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Image Dropzone or Preview */}
      {!imagePreview ? (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
            dragActive
              ? 'border-agri-500 bg-agri-50'
              : 'border-slate-300 hover:border-agri-400 bg-slate-50/50 hover:bg-slate-50'
          }`}
        >
          <div className="w-14 h-14 rounded-2xl bg-agri-100 text-agri-700 flex items-center justify-center mx-auto mb-3">
            <ImageIcon className="w-7 h-7" />
          </div>
          <p className="text-sm font-semibold text-slate-800 mb-1">{t.uploadDropText}</p>
          <p className="text-xs text-slate-500">{t.uploadSupportText}</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/jpg"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
          />
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-slate-300 bg-slate-900 max-h-72 flex items-center justify-center group">
          <img src={imagePreview} alt="Crop Preview" className="max-h-72 w-full object-contain" />
          <button
            onClick={handleRemoveImage}
            className="absolute top-3 right-3 p-2 bg-slate-900/80 hover:bg-red-600 text-white rounded-full transition-colors shadow-md"
            title="Remove Image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Pre-loaded Demo Samples for 1-click testing */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-600 block">{t.selectSampleImage}</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => handleSelectSample('tomato', 'Tomato')}
            className={`p-2 rounded-xl text-xs font-medium border text-left flex items-center gap-2 transition-all ${
              selectedCrop === 'Tomato' && imagePreview === DEMO_SAMPLE_IMAGES.tomato
                ? 'bg-agri-100 border-agri-500 text-agri-900 font-bold'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
            <span className="truncate">{t.sample1}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSample('rice', 'Rice')}
            className={`p-2 rounded-xl text-xs font-medium border text-left flex items-center gap-2 transition-all ${
              selectedCrop === 'Rice' && imagePreview === DEMO_SAMPLE_IMAGES.rice
                ? 'bg-agri-100 border-agri-500 text-agri-900 font-bold'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate">{t.sample2}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSample('cotton', 'Cotton')}
            className={`p-2 rounded-xl text-xs font-medium border text-left flex items-center gap-2 transition-all ${
              selectedCrop === 'Cotton' && imagePreview === DEMO_SAMPLE_IMAGES.cotton
                ? 'bg-agri-100 border-agri-500 text-agri-900 font-bold'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
            <span className="truncate">{t.sample3}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSample('maize', 'Maize')}
            className={`p-2 rounded-xl text-xs font-medium border text-left flex items-center gap-2 transition-all ${
              selectedCrop === 'Maize' && imagePreview === DEMO_SAMPLE_IMAGES.maize
                ? 'bg-agri-100 border-agri-500 text-agri-900 font-bold'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
            <span className="truncate">{t.sample4}</span>
          </button>
        </div>
      </div>

      {/* Form Controls: Crop selection & Symptoms */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">{t.selectCropLabel}</label>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value as CropType)}
            className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-agri-500 font-semibold text-slate-800"
          >
            {availableCrops.map((c) => (
              <option key={c} value={c}>
                🌾 {c}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">{t.symptomsLabel}</label>
          <input
            type="text"
            value={symptomsText}
            onChange={(e) => setSymptomsText(e.target.value)}
            placeholder={t.symptomsPlaceholder}
            className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-agri-500 text-slate-800"
          />
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={handleRunAnalysis}
        disabled={isAnalyzing}
        className="w-full py-3.5 px-6 bg-gradient-to-r from-agri-600 to-agri-800 hover:from-agri-700 hover:to-agri-900 text-white font-extrabold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-[0.99] disabled:opacity-50"
      >
        {isAnalyzing ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span>{t.btnAnalyzing}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>{t.btnRunAnalysis}</span>
          </>
        )}
      </button>
    </div>
  );
};
