'use client';

import { useRef, useState } from 'react';

import * as Yup from 'yup';

import AnalysisProgress from '../classification/analysisprogress';
import AnalysisResults from '../classification/analysisresult';
import AnalysisSettings from '../classification/analysissetting';
import FileUploader from '../classification/fileuploader';
import InfoCard from '../classification/infocard';

export interface ClassificationResult {
  prediction: string;
  confidence: number;
  severity: 'No DR' | 'Mild' | 'Moderate' | 'Severe';
  recommendations: string[];
}

interface Person {
  id: number;
  name: string;
}

export default function Classification() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState('DenseNet121');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedNurse, setSelectedNurse] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ClassificationResult | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // State kosong, data akan di-fetch di AnalysisSettings
  const [doctors, setDoctors] = useState<Person[]>([]);
  const [patients, setPatients] = useState<Person[]>([]);
  const [nurses, setNurses] = useState<Person[]>([]);

  const fileInputReference = useRef<HTMLInputElement>(null!);
  const videoReference = useRef<HTMLVideoElement>(null!);
  const canvasReference = useRef<HTMLCanvasElement>(null!);

  const handleFileSelect = (file: File, url: string) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setAnalysisResult(null);
  };

  const validationSchema = Yup.object({
    selectedFile: Yup.mixed().required('Image file is required'),
    selectedModel: Yup.string().required('Model selection is required'),
    selectedDoctor: Yup.string().required('Doctor is required'),
    selectedPatient: Yup.string().required('Patient is required')
  });

  const handleAnalyze = async () => {
    try {
      await validationSchema.validate({
        selectedFile,
        selectedModel,
        selectedDoctor,
        selectedPatient
      });

      setIsAnalyzing(true);
      setAnalysisProgress(0);

      const timer = setInterval(() => {
        setAnalysisProgress((previous) =>
          previous >= 90 ? previous : previous + Math.random() * 10
        );
      }, 200);

      const formData = new FormData();

      if (selectedFile) formData.append('file', selectedFile);
      formData.append('model', selectedModel);
      formData.append('doctor', selectedDoctor || '');
      formData.append('patient', selectedPatient || '');
      if (selectedNurse) formData.append('user', selectedNurse || '');

      const response = await fetch('http://127.0.0.1:5050/predict', {
        method: 'POST',
        body: formData
      });

      clearInterval(timer);

      const data = (await response.json()) as {
        predicted_class: string;
        probabilities: Record<string, number>;
      };

      if (!response.ok) {
        const errorData = data as { error?: string };
        alert(`Error: ${errorData.error || 'Unknown error'}`);
        setIsAnalyzing(false);
        setAnalysisProgress(0);
        return;
      }

      setAnalysisProgress(100);
      setAnalysisResult({
        prediction: data.predicted_class,
        confidence: Math.max(...Object.values(data.probabilities)),
        severity: data.predicted_class as 'No DR' | 'Mild' | 'Moderate' | 'Severe',
        recommendations: [
          'Urgent referral to retinal specialist',
          'Schedule follow-up in 3 months',
          'Consider laser treatment'
        ]
      });

      setIsAnalyzing(false);
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        alert(error.message);
      } else {
        alert('Error occurred during analysis: ' + error);
      }
      setIsAnalyzing(false);
      setAnalysisProgress(0);
    }
  };

  return (
    <div className='space-y-6'>
      <div>
        <div className='mb-2 flex items-center space-x-2 text-sm text-gray-500'>
          <span>Dashboard</span>
          <span>/</span>
          <span className='text-blue-600'>Classification</span>
        </div>
        <h1 className='text-2xl font-bold text-gray-900'>Classification</h1>
        <p className='mt-1 text-gray-600'>Upload an image for diabetic retinopathy detection</p>
      </div>

      <div className='grid gap-6 xl:grid-cols-3'>
        <div className='space-y-6 xl:col-span-2'>
          <FileUploader
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            onFileSelect={handleFileSelect}
            fileInputRef={fileInputReference}
            videoRef={videoReference}
            canvasRef={canvasReference}
          />

          <AnalysisSettings
            selectedModel={selectedModel}
            setSelectedModel={setSelectedModel}
            selectedDoctor={selectedDoctor}
            setSelectedDoctor={setSelectedDoctor}
            selectedPatient={selectedPatient}
            setSelectedPatient={setSelectedPatient}
            selectedNurse={selectedNurse}
            setSelectedNurse={setSelectedNurse}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
            doctors={doctors}
            patients={patients}
            nurses={nurses}
            setDoctors={setDoctors}
            setPatients={setPatients}
            setNurses={setNurses}
          />
        </div>

        <div className='space-y-6'>
          {isAnalyzing && <AnalysisProgress progress={analysisProgress} model={selectedModel} />}
          {analysisResult && (
            <AnalysisResults
              isAnalyzing={isAnalyzing}
              result={analysisResult}
              analysisProgress={analysisProgress}
              selectedModel={selectedModel}
            />
          )}
          {!isAnalyzing && !analysisResult && <InfoCard />}
        </div>
      </div>
    </div>
  );
}
