import { BadgeCheck, Lock } from 'lucide-react';

const TopBar = ({ step, stepNumber, status }) => {
    return (
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
            <div className="text-xl font-bold text-gray-800">
                AI Resume Builder
            </div>

            <div className="text-sm font-medium text-gray-600">
                Project 3 — Step {stepNumber} of 8
            </div>

            <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider ${status === 'completed' || status === 'shipped' ? 'bg-green-100 text-green-800 border border-green-200' :
                    status === 'active' || status === 'in-progress' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                        'bg-gray-100 text-gray-500 border border-gray-200'
                    }`}>
                    {status}
                </span>
            </div>
        </div>
    );
};

export default TopBar;
