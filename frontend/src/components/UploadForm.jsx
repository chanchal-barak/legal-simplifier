import React, { useState } from 'react';
import axios from 'axios';

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setError('Choose a file first.');
    setError(null);
    setLoading(true);
    setResult(null);
    const fd = new FormData();
    fd.append('file', file);

    try {
      const resp = await axios.post('http://localhost:4000/api/simplify', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(resp.data.simplified || resp.data);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.error || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={submit} className="space-y-4">
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <div>
          <button disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
            {loading ? 'Processing...' : 'Upload & Simplify'}
          </button>
        </div>
      </form>

      {error && <div className="mt-4 text-red-600">{error}</div>}

      {result && (
        <div className="mt-6 p-4 bg-gray-50 rounded">
          <h2 className="font-semibold">Simplified Summary</h2>
          <pre className="whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
