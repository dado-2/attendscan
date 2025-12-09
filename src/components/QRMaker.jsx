
import React,{useState} from 'react';
import QRCode from 'qrcode.react';
import { generateQR } from '../services/api.js';

export default function QRMaker({user}){
  const [subject,setSubject]=useState('');
  const [qrCode, setQRCode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateQR = async () => {
    setError('');
    setLoading(true);

    try {
      if (!subject.trim()) {
        setError('Please enter a subject');
        return;
      }

      const result = await generateQR(subject);
      setQRCode(result);
    } catch (err) {
      setError(err.message || 'Failed to generate QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveShare = () => {
    if (!qrCode) return;
    // Download QR as image
    const qrElement = document.querySelector('canvas');
    if (qrElement) {
      const link = document.createElement('a');
      link.href = qrElement.toDataURL('image/png');
      link.download = `QR-${subject}-${Date.now()}.png`;
      link.click();
    }
  };

  return (
    <div>
      <h2 className="font-bold text-xl">Generate QR</h2>
      <p className="text-sm text-gray-500">Create a QR code for attendance</p>
      <div className="mt-6 space-y-4">
        <label className="label" htmlFor="subject">Subject</label>
        <input 
          id="subject" 
          className="input" 
          placeholder="e.g. Math 101" 
          value={subject}
          onChange={e=>setSubject(e.target.value)}
        />

        {error && <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">{error}</div>}

        {qrCode && (
          <div className="mt-4 flex items-center justify-center p-4 border rounded-xl bg-gray-50">
            <QRCode value={qrCode.qrData} size={256} />
          </div>
        )}

        <div className="flex gap-3">
          <button 
            className="btn btn-primary flex-1 disabled:opacity-60" 
            onClick={handleGenerateQR}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate QR'}
          </button>
          {qrCode && (
            <button className="btn btn-ghost flex-1" onClick={handleSaveShare}>Save/Share</button>
          )}
        </div>

        {qrCode && (
          <div className="p-3 bg-green-50 border border-green-400 rounded-lg text-sm text-green-700">
            ✅ QR Code expires at: {new Date(qrCode.expiresAt).toLocaleString()}
          </div>
        )}
      </div>
    </div>
  )
}
