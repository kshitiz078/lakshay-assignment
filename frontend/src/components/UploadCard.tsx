import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { UploadCloud, File as FileIcon, Loader2 } from 'lucide-react';
import { uploadDocument } from '../services/api';
import type { UploadResponse } from '../types';

interface UploadCardProps {
  onUploadSuccess: (data: UploadResponse) => void;
}

const UploadCard: React.FC<UploadCardProps> = ({ onUploadSuccess }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const mutation = useMutation({
    mutationFn: uploadDocument,
    onSuccess: (data) => {
      onUploadSuccess(data);
    },
  });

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
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setSelectedFile(file);
    mutation.mutate(file);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-semibold mb-4 text-slate-800">Upload Document</h2>
      
      <div 
        className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl transition-colors
          ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400 bg-slate-50'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept=".pdf,.txt,.csv"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleChange}
          disabled={mutation.isPending}
        />
        
        {mutation.isPending ? (
          <div className="flex flex-col items-center space-y-3">
            <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
            <p className="text-slate-600 font-medium">Analyzing document...</p>
          </div>
        ) : selectedFile ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-green-100 text-green-600 rounded-full">
              <FileIcon className="w-8 h-8" />
            </div>
            <p className="text-slate-700 font-medium">{selectedFile.name}</p>
            <p className="text-sm text-slate-500">Upload another file</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3">
            <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
              <UploadCloud className="w-8 h-8" />
            </div>
            <p className="text-slate-700 font-medium">Drag & drop or click to upload</p>
            <p className="text-xs text-slate-500">Supports PDF, TXT, CSV</p>
          </div>
        )}
      </div>
      
      {mutation.isError && (
        <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-200">
          Failed to upload document. Please try again.
        </div>
      )}
    </div>
  );
};

export default UploadCard;
