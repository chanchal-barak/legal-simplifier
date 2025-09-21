import React from 'react';
import UploadForm from './components/UploadForm';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow rounded p-6">
        <h1 className="text-2xl font-semibold mb-4">Legal Simplifier — Demo</h1>
        <p className="text-sm text-gray-600 mb-4">Upload a legal document (pdf, png, jpg) to get a plain-language summary.</p>
        <UploadForm />
      </div>
    </div>
  );
}
