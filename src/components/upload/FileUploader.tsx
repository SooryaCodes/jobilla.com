'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, AlertCircle, Check, Loader2, Sparkles } from 'lucide-react';
import { getAllRoles, RoleKey } from '@/lib/mappingDictionary';
import { ParsedResume } from '@/lib/types';

interface FileUploaderProps {
  onUploadComplete: (data: {
    fileId: string;
    parsedResume: ParsedResume;
    selectedRole: RoleKey;
  }) => void;
  onError: (error: string) => void;
}

interface UploadState {
  status: 'idle' | 'uploading' | 'parsing' | 'complete' | 'error';
  progress: number;
  message: string;
  file?: File;
  fileId?: string;
  parsedResume?: ParsedResume;
}

export default function FileUploader({ onUploadComplete, onError }: FileUploaderProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    status: 'idle',
    progress: 0,
    message: ''
  });
  const [selectedRole, setSelectedRole] = useState<RoleKey | null>(null);
  const [showRoleSelection, setShowRoleSelection] = useState(false);

  const roles = getAllRoles();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      onError('Please upload only PDF or DOCX files.');
      return;
    }

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      onError('File size must be less than 10MB.');
      return;
    }

    setUploadState({
      status: 'uploading',
      progress: 10,
      message: 'Uploading your resume...',
      file
    });

    try {
      // Upload file
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResult.success) {
        throw new Error(uploadResult.error);
      }

      setUploadState(prev => ({
        ...prev,
        progress: 40,
        message: 'Upload complete! Parsing resume...',
        fileId: uploadResult.data.fileId
      }));

      // Parse resume
      const parseResponse = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileId: uploadResult.data.fileId,
          fileName: file.name
        })
      });

      if (!parseResponse.ok) {
        const errorText = await parseResponse.text();
        throw new Error(`Parse request failed: ${parseResponse.status}`);
      }

      let parseResult;
      try {
        parseResult = await parseResponse.json();
      } catch (e) {
        throw new Error('Invalid response from server. Please try again.');
      }

      if (!parseResult.success) {
        throw new Error(parseResult.error);
      }

      setUploadState(prev => ({
        ...prev,
        status: 'complete',
        progress: 100,
        message: 'Resume parsed successfully! Choose your transformation.',
        parsedResume: parseResult.data
      }));

      setShowRoleSelection(true);

    } catch (error) {
      console.error('Upload/Parse error:', error);
      setUploadState({
        status: 'error',
        progress: 0,
        message: error instanceof Error ? error.message : 'Upload failed',
        file
      });
      onError(error instanceof Error ? error.message : 'Upload failed');
    }
  }, [onError]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    multiple: false,
    disabled: uploadState.status === 'uploading' || uploadState.status === 'parsing'
  });

  const handleRoleSelect = async (roleKey: RoleKey) => {
    if (!uploadState.fileId || !uploadState.parsedResume) return;

    setSelectedRole(roleKey);
    onUploadComplete({
      fileId: uploadState.fileId,
      parsedResume: uploadState.parsedResume,
      selectedRole: roleKey
    });
  };

  const resetUpload = () => {
    setUploadState({
      status: 'idle',
      progress: 0,
      message: ''
    });
    setShowRoleSelection(false);
    setSelectedRole(null);
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <AnimatePresence mode="wait">
        {!showRoleSelection ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Upload Area */}
            <div
              {...getRootProps()}
              className={`
                relative overflow-hidden brutal-card cursor-pointer transition-all duration-300
                ${isDragActive ? 'bg-gradient-to-br from-purple to-pink text-white transform scale-105' : 'bg-white hover:scale-102'}
                ${uploadState.status === 'uploading' || uploadState.status === 'parsing' ? 'cursor-not-allowed opacity-75' : ''}
              `}
              style={{ 
                transform: isDragActive ? 'scale(1.02) translateY(-4px)' : '',
                background: isDragActive ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' : ''
              }}
            >
              <input {...getInputProps()} />
              
              {/* Animated Background Shapes */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8 bg-purple-solid rounded-lg opacity-20"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-6 h-6 bg-pink-solid rounded-lg opacity-20"
                  animate={{ 
                    rotate: [360, 0],
                    y: [0, -10, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute top-1/2 right-8 w-4 h-4 bg-cyan-solid rounded-lg opacity-20"
                  animate={{ 
                    x: [0, 20, 0],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
              </div>
              
              {/* Content */}
              <div className="relative z-10 text-center py-12">
                <motion.div
                  className="mb-8"
                  animate={{ 
                    rotate: isDragActive ? [0, 10, -10, 0] : 0,
                    scale: uploadState.status === 'uploading' || uploadState.status === 'parsing' ? [1, 1.1, 1] : 1
                  }}
                  transition={{ duration: 0.5, repeat: uploadState.status === 'uploading' ? Infinity : 0 }}
                >
                  {uploadState.status === 'uploading' || uploadState.status === 'parsing' ? (
                    <div className="relative">
                      <Loader2 className="w-20 h-20 mx-auto text-purple animate-spin" />
                      <Sparkles className="w-6 h-6 absolute top-2 right-2 text-pink animate-pulse" />
                    </div>
                  ) : uploadState.status === 'complete' ? (
                    <div className="relative">
                      <Check className="w-20 h-20 mx-auto text-success" />
                      <motion.div
                        className="absolute -top-2 -right-2 text-2xl"
                        animate={{ 
                          rotate: [0, 360],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ✨
                      </motion.div>
                    </div>
                  ) : uploadState.status === 'error' ? (
                    <AlertCircle className="w-20 h-20 mx-auto text-danger" />
                  ) : (
                    <div className="relative">
                      <Upload className={`w-20 h-20 mx-auto ${isDragActive ? 'text-white' : 'text-primary'}`} />
                      {isDragActive && (
                        <motion.div
                          className="absolute inset-0 bg-white bg-opacity-20 rounded-full"
                          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                    </div>
                  )}
                </motion.div>

                <h3 className={`text-4xl font-black mb-4 ${isDragActive ? 'text-white' : 'text-black'}`}>
                  {uploadState.status === 'idle' && (isDragActive ? 'Drop it like it\'s hot! 🔥' : 'Drop Your Resume Here')}
                  {uploadState.status === 'uploading' && 'Magic is happening... ✨'}
                  {uploadState.status === 'parsing' && 'Analyzing your skills... 🧠'}
                  {uploadState.status === 'complete' && 'Ready for transformation! 🚀'}
                  {uploadState.status === 'error' && 'Oops! Something went wrong 😕'}
                </h3>

                <p className={`text-lg mb-6 ${isDragActive ? 'text-white' : 'text-gray-600'}`}>
                  {uploadState.message || (
                    <>
                      Upload your PDF or DOCX resume to transform it with AI-powered professional enhancements
                      <br />
                      <span className={`text-sm mt-2 block ${isDragActive ? 'text-white opacity-90' : 'text-gray-500'}`}>
                        Maximum file size: 10MB • Supports: PDF, DOCX
                      </span>
                    </>
                  )}
                </p>

                {/* Progress Bar */}
                {uploadState.progress > 0 && (
                  <motion.div
                    className="w-full max-w-md mx-auto mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="progress-bar">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: '0%' }}
                        animate={{ width: `${uploadState.progress}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      >
                        {uploadState.progress > 15 && `${Math.round(uploadState.progress)}%`}
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {/* File Info */}
                {uploadState.file && (
                  <motion.div
                    className="inline-flex items-center space-x-3 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg px-4 py-3 border-2 border-gray-200"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-black">{uploadState.file.name}</span>
                    <span className="text-gray-500 text-sm">({(uploadState.file.size / 1024 / 1024).toFixed(1)} MB)</span>
                  </motion.div>
                )}

                {/* Retry Button */}
                {uploadState.status === 'error' && (
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      resetUpload();
                    }}
                    className="brutal-button accent mt-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Try Again
                  </motion.button>
                )}
              </div>
            </div>

            {/* Upload Instructions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="dashboard-grid"
            >
              {[
                { 
                  step: '1', 
                  title: 'Upload Resume', 
                  desc: 'Drop your PDF or DOCX resume file',
                  bg: 'bg-purple',
                  icon: '📄'
                },
                { 
                  step: '2', 
                  title: 'Choose Style', 
                  desc: 'Select your professional transformation theme',
                  bg: 'bg-orange',
                  icon: '🎨'
                },
                { 
                  step: '3', 
                  title: 'Download & Share', 
                  desc: 'Get your enhanced resume and portfolio',
                  bg: 'bg-cyan',
                  icon: '🚀'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className={`dashboard-card ${item.bg} text-white text-center hover:scale-105 cursor-default`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ y: -4 }}
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center font-black text-xl mb-4 mx-auto rounded-lg">
                    {item.step}
                  </div>
                  <h4 className="font-black text-xl mb-3">{item.title}</h4>
                  <p className="text-white text-opacity-90 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ) : (
          <RoleSelection
            roles={roles}
            onRoleSelect={handleRoleSelect}
            onBack={resetUpload}
            uploadedFile={uploadState.file}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Role Selection Component
interface RoleSelectionProps {
  roles: Array<{key: RoleKey, title: string, description: string, color: string}>;
  onRoleSelect: (roleKey: RoleKey) => void;
  onBack: () => void;
  uploadedFile?: File;
}

function RoleSelection({ roles, onRoleSelect, onBack, uploadedFile }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] = useState<RoleKey | null>(null);

  return (
    <motion.div
      key="roles"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="text-center">
        <motion.h2 
          className="text-5xl font-black mb-4 animate-gradient bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Choose Your Style
        </motion.h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Select a transformation theme that best matches your career goals and expertise
        </p>
        {uploadedFile && (
          <motion.div
            className="mt-6 inline-flex items-center space-x-3 brutal-badge bg-success text-white border-emerald"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Check className="w-4 h-4" />
            <span>{uploadedFile.name} ready for transformation</span>
          </motion.div>
        )}
      </div>

      {/* Role Cards */}
      <div className="dashboard-grid">
        {roles.map((role, index) => (
          <motion.div
            key={role.key}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            className={`
              dashboard-card cursor-pointer transition-all duration-300 hover:scale-105
              ${selectedRole === role.key ? 'ring-4 ring-primary shadow-lg transform scale-105' : ''}
            `}
            onClick={() => setSelectedRole(role.key)}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            style={{ 
              background: selectedRole === role.key 
                ? `linear-gradient(135deg, ${role.color}15, ${role.color}25)` 
                : 'white',
              borderColor: selectedRole === role.key ? role.color : '#e2e8f0'
            }}
          >
            <div className="text-center">
              <motion.div 
                className="w-20 h-20 mx-auto mb-6 flex items-center justify-center text-white font-black text-2xl rounded-xl shadow-lg"
                style={{ backgroundColor: role.color }}
                whileHover={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 0.3 }}
              >
                {role.title.split(' ')[0][0]}{role.title.split(' ')[1] ? role.title.split(' ')[1][0] : ''}
              </motion.div>
              
              <h3 className="font-black text-xl mb-4 leading-tight" style={{ color: role.color }}>
                {role.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                {role.description}
              </p>
              
              {selectedRole === role.key && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center justify-center space-x-2 text-primary"
                >
                  <Check className="w-5 h-5" />
                  <span className="font-semibold">Selected</span>
                </motion.div>
              )}
            </div>

            {/* Selection Ring */}
            {selectedRole === role.key && (
              <motion.div
                className="absolute -inset-1 rounded-xl border-4 border-primary opacity-50"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ 
                  scale: [0.8, 1.05, 1],
                  opacity: [0, 0.5, 0.3]
                }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Action Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row justify-center items-center gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={onBack}
          className="brutal-button bg-gray-200 text-black border-gray-400 hover:bg-gray-300"
        >
          ← Back to Upload
        </button>

        <motion.button
          onClick={() => selectedRole && onRoleSelect(selectedRole)}
          disabled={!selectedRole}
          className={`brutal-button primary ${!selectedRole ? 'opacity-50 cursor-not-allowed' : 'animate-pulse-glow'}`}
          whileHover={selectedRole ? { scale: 1.05 } : {}}
          whileTap={selectedRole ? { scale: 0.95 } : {}}
        >
          Transform My Resume ✨
        </motion.button>
      </motion.div>
    </motion.div>
  );
}