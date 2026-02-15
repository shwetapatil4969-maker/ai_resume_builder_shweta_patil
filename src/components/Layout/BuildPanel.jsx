import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';

const BuildPanel = ({ artifact, onSave, onFeedback, stepNumber }) => {
    const [copied, setCopied] = useState(false);
    const [feedback, setFeedback] = useState(null); // 'success', 'error'

    const handleCopy = () => {
        navigator.clipboard.writeText(artifact);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 border-l border-gray-200 p-4">
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Copy This Into Lovable
                </label>
                <textarea
                    className="w-full h-48 p-3 text-sm border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    value={artifact}
                    onChange={(e) => onSave(e.target.value)}
                    placeholder="Paste your prompt or code here..."
                />
            </div>

            <div className="flex space-x-2 mb-6">
                <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    {copied ? <Check size={16} className="mr-2" /> : <Copy size={16} className="mr-2" />}
                    {copied ? 'Copied' : 'Copy'}
                </button>

                <a
                    href="https://lovable.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                    Build in Lovable <ExternalLink size={16} className="ml-2" />
                </a>
            </div>

            <div className="space-y-2">
                <button
                    onClick={() => setFeedback('success')}
                    className={`w-full px-4 py-2 text-sm font-medium rounded-md ${feedback === 'success' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                >
                    It Worked!
                </button>

                <button
                    onClick={() => setFeedback('error')}
                    className={`w-full px-4 py-2 text-sm font-medium rounded-md ${feedback === 'error' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                >
                    Error
                </button>

                <button className="w-full px-4 py-2 text-sm font-medium rounded-md bg-gray-100 text-gray-800 hover:bg-gray-200">
                    Add Screenshot
                </button>
            </div>
        </div>
    );
};

export default BuildPanel;
