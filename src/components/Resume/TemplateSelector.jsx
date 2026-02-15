import { CheckCircle } from 'lucide-react';

const TemplateSelector = ({ selectedTemplate, onSelect }) => {
    const templates = ['classic', 'modern', 'minimal'];

    return (
        <div className="flex justify-center gap-6">
            {templates.map(t => (
                <button
                    key={t}
                    onClick={() => onSelect(t)}
                    className={`group relative w-[120px] rounded-lg overflow-hidden transition-all duration-200 ${selectedTemplate === t ? 'ring-4 ring-blue-500 ring-offset-2 scale-105' : 'hover:scale-105 opacity-80 hover:opacity-100'}`}
                >
                    <div className="bg-white aspect-[210/297] w-full shadow-md flex cursor-pointer pointer-events-none">
                        {/* Thumbnail Sketch */}
                        {t === 'classic' && (
                            <div className="w-full h-full p-2 flex flex-col items-center">
                                <div className="w-3/4 h-2 bg-gray-800 mb-2 mt-2"></div>
                                <div className="w-full h-[1px] bg-gray-300 mb-1"></div>
                                <div className="w-full space-y-1">
                                    <div className="w-full h-1 bg-gray-200"></div>
                                    <div className="w-3/4 h-1 bg-gray-200"></div>
                                </div>
                            </div>
                        )}
                        {t === 'modern' && (
                            <div className="w-full h-full flex">
                                <div className="w-1/3 bg-gray-100 h-full"></div>
                                <div className="w-2/3 h-full p-1 space-y-2">
                                    <div className="w-3/4 h-2 bg-gray-800 mt-2"></div>
                                    <div className="w-full h-1 bg-gray-200"></div>
                                </div>
                            </div>
                        )}
                        {t === 'minimal' && (
                            <div className="w-full h-full p-2 text-left">
                                <div className="w-1/2 h-2 bg-gray-800 mb-4 mt-2"></div>
                                <div className="space-y-2">
                                    <div className="w-full h-1 bg-gray-200"></div>
                                    <div className="w-full h-1 bg-gray-200"></div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        {selectedTemplate === t && <CheckCircle className="w-8 h-8 text-blue-600 bg-white rounded-full shadow-lg p-1" />}
                    </div>
                    <div className="absolute bottom-0 w-full bg-gray-900/80 text-white text-[10px] font-bold py-1 text-center capitalize">
                        {t}
                    </div>
                </button>
            ))}
        </div>
    );
};

export default TemplateSelector;
