import { useState } from "react";
import axios from "axios";
import QRCode from "qrcode";


const API_BASE = "http://localhost:8001";

export default function App() {
  const [url, setUrl] = useState("");
  const [shortId, setShortId] = useState("");
  const [analytics, setAnalytics] = useState(null);
  const [qrCodeData, setQrCodeData] = useState("");

  //Generate QR code
const generateQRCode = async () => {
  const urlToEncode = `${API_BASE}/${shortId}`;

  const qr = await QRCode.toDataURL(urlToEncode);
  setQrCodeData(qr);
};

  const createShortURL = async () => {
    if (!url) return alert("Please enter a URL");
    const res = await axios.post(`${API_BASE}/url`, { url });
    setShortId(res.data.id);
    setAnalytics(null);
  };

  const fetchAnalytics = async () => {
    const res = await axios.get(`${API_BASE}/url/analytics/${shortId}`);
    setAnalytics(res.data);
  };

  const shortURL = `${API_BASE}/${shortId}`;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-gray-800 p-8 rounded-xl shadow-xl border border-gray-700">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          URL Shortener
        </h1>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter long URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600"
          />
          <button
            onClick={createShortURL}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
          >
            Shorten
          </button>
        </div>

        {shortId && (
          <div className="mt-6 p-4 bg-gray-700 rounded-lg border border-gray-600">
            <p className="text-gray-300">Short URL:</p>

            <div className="flex items-center justify-between mt-2">
              <a
                href={shortURL}
                target="_blank"
                className="text-blue-400 hover:underline"
              >
                {shortURL}
              </a>
              <button
                onClick={() => navigator.clipboard.writeText(shortURL)}
                className="px-3 py-1 text-sm bg-gray-600 hover:bg-gray-500 text-white rounded"
              >
                Copy
              </button>
              <button
                onClick={generateQRCode}
                className="px-3 py-1 text-sm bg-purple-600 hover:bg-purple-700 text-white rounded"
              >
                Generate QR
              </button>
              {qrCodeData && (
          <div className="mt-4 text-center">
            <img src={qrCodeData} alt="QR Code" className="mx-auto w-48" />
            <p className="text-gray-400 mt-2">Scan to open link</p>
          </div>
        )}
            </div>

            <button
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
              onClick={fetchAnalytics}
            >
              View Analytics
            </button>
          </div>
        )}
        

        {analytics && (
          <div className="mt-6 bg-gray-700 p-4 rounded-lg border border-gray-600">
            <h2 className="text-xl text-white font-semibold">Analytics</h2>
            <p className="text-gray-300 mt-2">
              Total Clicks: {analytics.totalClicks}
            </p>

            <h3 className="text-gray-200 font-bold mt-4">Visit History:</h3>
            <ul className="text-gray-300 text-sm mt-2 space-y-1">
              {analytics.analytics.map((hit, index) => (
                <li key={index}>
                  •{" "}
                  {new Date(hit.timestamp).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  })}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
