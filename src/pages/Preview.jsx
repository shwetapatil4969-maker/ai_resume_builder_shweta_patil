import { useState, useEffect } from 'react';
import ResumePreview from '../components/Resume/ResumePreview';
import { generatePlainTextResume } from '../utils/exportHelpers';
import { Printer, Copy, AlertTriangle, Check, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import TemplateSelector from '../components/Resume/TemplateSelector';
import ColorPicker from '../components/Resume/ColorPicker';
import { COLORS } from '../utils/constants';

const Preview = () => {
    const [resumeData, setResumeData] = useState(null);
    const [color, setColor] = useState('hsl(168, 60%, 40%)');
    const [template, setTemplate] = useState('classic');
    const [validationWarnings, setValidationWarnings] = useState([]);
    const [copySuccess, setCopySuccess] = useState(false);
    const [downloadToast, setDownloadToast] = useState(false);

    useEffect(() => {
        const savedData = localStorage.getItem('resumeBuilderData');
        const savedTemplate = localStorage.getItem('resumeBuilderTemplate');
        const savedColor = localStorage.getItem('resumeBuilderColor');
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            setResumeData(parsedData);
            validateData(parsedData);
        }
        if (savedTemplate) {
            setTemplate(savedTemplate);
        }
        if (savedColor) {
            setColor(savedColor);
        }
    }, []);

    const validateData = (data) => {
        const warnings = [];
        if (!data.personal?.name) warnings.push("Missing Name");
        if ((!data.projects || data.projects.length === 0) && (!data.experience || data.experience.length === 0)) {
            warnings.push("No Experience or Projects listed");
        }
        setValidationWarnings(warnings);
    };

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPdf = () => {
        setDownloadToast(true);
        setTimeout(() => setDownloadToast(false), 3000);
        // We still print as the actual export mechanism
        setTimeout(() => window.print(), 500);
    };

    const handleCopyText = () => {
        if (!resumeData) return;
        const text = generatePlainTextResume(resumeData);
        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8 print:bg-white print:p-0">
            {/* Control Panel - Hidden in Print */}
            <div className="max-w-4xl mx-auto mb-8 print:hidden">
                <div className="flex justify-between items-center mb-6">
                    <Link to="/builder" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Builder
                    </Link>
                    <h1 className="text-3xl font-serif font-bold text-gray-900">Resume Preview</h1>
                    <div className="w-24"></div> {/* Spacer for centering */}
                </div>

                <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                    {/* Styling Section */}
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
                            <div className="flex-1 w-full">
                                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 text-center lg:text-left">Select Template</h2>
                                <TemplateSelector
                                    selectedTemplate={template}
                                    onSelect={setTemplate}
                                />
                            </div>
                            <div className="w-full lg:w-auto flex flex-col items-center lg:items-end">
                                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Choose Color</h2>
                                <ColorPicker
                                    selectedColor={color}
                                    onSelect={setColor}
                                    colors={COLORS}
                                />
                                {validationWarnings.length > 0 && (
                                    <div className="mt-4 flex items-center text-orange-600 text-xs font-semibold bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100">
                                        <AlertTriangle className="w-3.5 h-3.5 mr-2" />
                                        <span>Focus Area: {validationWarnings.join(', ')}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions Section */}
                    <div className="px-6 py-4 bg-white flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-sm text-gray-500 font-medium">Draft Saved & Ready</span>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            {downloadToast && (
                                <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100 animate-fade-in-down">
                                    Exporting PDF...
                                </span>
                            )}
                            <button
                                onClick={handleCopyText}
                                className="flex-1 sm:flex-none flex items-center justify-center px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm"
                            >
                                {copySuccess ? <Check className="w-4 h-4 mr-2 text-green-600" /> : <Copy className="w-4 h-4 mr-2" />}
                                {copySuccess ? "Copied" : "Copy"}
                            </button>
                            <button
                                onClick={handleDownloadPdf}
                                className="flex-1 sm:flex-none flex items-center justify-center px-8 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all duration-200 shadow-lg hover:shadow-gray-200"
                            >
                                <Printer className="w-4 h-4 mr-2" />
                                Download PDF
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex justify-center items-center gap-8">
                    <div className="flex items-center text-gray-400 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2"></div>
                        High Resolution
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2"></div>
                        Standard Letter Size
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2"></div>
                        ATS-Optimized
                    </div>
                </div>
            </div>

            {/* Resume Container */}
            <div className="max-w-[210mm] mx-auto shadow-2xl print:shadow-none print:w-full print:max-w-none">
                <ResumePreview data={resumeData} template={template} headerColor={color} />
            </div>
        </div>
    );
};

export default Preview;
