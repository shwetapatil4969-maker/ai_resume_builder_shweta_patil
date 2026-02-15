import { useState } from 'react';
import { X, Plus } from 'lucide-react';

const TagInput = ({ tags = [], onAdd, onRemove, placeholder = "Type and press Enter...", label }) => {
    const [input, setInput] = useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    };

    const addTag = () => {
        const trimmed = input.trim();
        if (trimmed && !tags.includes(trimmed)) {
            onAdd(trimmed);
            setInput('');
        }
    };

    return (
        <div className="space-y-2">
            {label && <label className="block text-sm font-medium text-gray-700">{label}</label>}
            <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                    <span key={index} className="inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {tag}
                        <button
                            type="button"
                            onClick={() => onRemove(tag)}
                            className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-blue-200 text-blue-500 hover:text-blue-800 focus:outline-none"
                        >
                            <span className="sr-only">Remove {tag}</span>
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                ))}
            </div>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    className="flex-1 p-2 border border-gray-300 rounded focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none transition text-sm"
                />
                <button
                    type="button"
                    onClick={addTag}
                    disabled={!input.trim()}
                    className="p-2 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 disabled:opacity-50 transition"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default TagInput;
