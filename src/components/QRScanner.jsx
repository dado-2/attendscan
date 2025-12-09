
import React, { useEffect, useRef, useState } from 'react';
import QrScanner from 'qr-scanner';
import { scanQR } from '../services/api.js';

export default function QRScannerComponent(){
  const [data,setData]=useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const videoRef = useRef(null);
  const scannerRef = useRef(null);

  useEffect(()=>{
    const video = videoRef.current;
    if (!video) return;
    const scanner = new QrScanner(video, async (result) => {
      const qrData = result.data || result;
      setData(qrData);
      
      // Auto-submit to backend
      try {
        setLoading(true);
        const response = await scanQR(qrData);
        setMessage({ type: 'success', text: response.message });
        setTimeout(() => setData(''), 2000); // Clear after 2 seconds
      } catch (error) {
        setMessage({ type: 'error', text: error.message });
      } finally {
        setLoading(false);
      }
    });
    scannerRef.current = scanner;
    (async () => {
      try {
        await scanner.start();
      } catch (e) {
        console.error(e);
        setMessage({ type: 'error', text: 'Camera access denied' });
      }
    })();
    return () => {
      scanner.stop();
      scanner.destroy();
    };
  },[]);

  return (
    <div>
      <h2 className="font-bold text-xl">QR Scanner</h2>
      <p className="text-sm text-gray-500">Point your camera at a QR code</p>
      <div className="mt-4 overflow-hidden rounded-xl border bg-black">
        <video ref={videoRef} className="w-full aspect-video object-cover" />
      </div>

      {message && (
        <div className={`mt-3 p-3 rounded border text-sm ${
          message.type === 'success' 
            ? 'bg-green-50 border-green-400 text-green-700' 
            : 'bg-red-50 border-red-400 text-red-700'
        }`}>
          {message.text}
        </div>
      )}

      {data && !loading && (
        <div className="mt-3 p-3 bg-gray-50 rounded border">
          <span className="text-xs uppercase text-gray-500">Scanned:</span>
          <div className="mt-1 break-words text-sm">{data}</div>
        </div>
      )}

      {loading && (
        <div className="mt-3 p-3 bg-blue-50 rounded border text-sm text-blue-700">
          ⏳ Processing attendance...
        </div>
      )}
    </div>
  )
}
