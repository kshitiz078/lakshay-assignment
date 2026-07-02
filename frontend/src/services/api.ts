import axios from 'axios';
import type { UploadResponse, SummaryResponse, ChatResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export const uploadDocument = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await axios.post(`${API_BASE_URL}/upload/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  return response.data;
};

export const getComplianceSummary = async (
  document_id: string, 
  detections: any[], 
  risk_assessment: any
): Promise<SummaryResponse> => {
  const response = await axios.post(`${API_BASE_URL}/summary/`, {
    document_id,
    detections,
    risk_assessment
  });
  
  return response.data;
};

export const chatWithDocument = async (
  document_id: string, 
  question: string
): Promise<ChatResponse> => {
  const response = await axios.post(`${API_BASE_URL}/chat/`, {
    document_id,
    question
  });
  
  return response.data;
};
