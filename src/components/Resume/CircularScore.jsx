const CircularScore = ({ score, size = "large" }) => {
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - score / 100);

    const getColor = (s) => {
        if (s <= 40) return 'text-red-500';
        if (s <= 70) return 'text-amber-500';
        return 'text-green-500';
    };

    const getBgColor = (s) => {
        if (s <= 40) return 'bg-red-50 text-red-700';
        if (s <= 70) return 'bg-amber-50 text-amber-700';
        return 'bg-green-50 text-green-700';
    };

    const getStatus = (s) => {
        if (s <= 40) return 'Needs Work';
        if (s <= 70) return 'Getting There';
        return 'Strong Resume';
    };

    const isSmall = size === "small";

    return (
        <div className="flex flex-col items-center">
            <div className={`relative ${isSmall ? 'w-20 h-20' : 'w-32 h-32'}`}>
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-gray-100"
                    />
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className={`${getColor(score)} transition-all duration-1000 ease-out`}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`${isSmall ? 'text-xl' : 'text-3xl'} font-bold ${getColor(score).replace('text-', 'text-600')}`}>
                        {score}
                    </span>
                    {!isSmall && <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Score</span>}
                </div>
            </div>

            <div className={`mt-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getBgColor(score)}`}>
                {getStatus(score)}
            </div>
        </div>
    );
};

export default CircularScore;
