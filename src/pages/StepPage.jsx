import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { CheckCircle, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';

const StepPage = () => {
    const { stepId } = useParams();
    const navigate = useNavigate();
    const { artifacts, stepReviews, updateStepReview, steps } = useOutletContext();

    const currentStepIndex = steps.findIndex(s => s.id === stepId);
    const nextStep = steps[currentStepIndex + 1];
    const prevStep = steps[currentStepIndex - 1];

    const currentStatus = stepReviews[stepId];

    const stepTitles = {
        '01-problem': 'Define the Problem',
        '02-market': 'Market Research',
        '03-architecture': 'System Architecture',
        '04-hld': 'High-Level Design',
        '05-lld': 'Low-Level Design',
        '06-build': 'Build & Implementation',
        '07-test': 'Testing Strategy',
        '08-ship': 'Deployment & Shipping',
    };

    const handleNext = () => {
        if (nextStep) {
            navigate(`/rb/${nextStep.id}`);
        } else {
            navigate('/rb/proof');
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-24">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-gray-900 capitalize">
                    {stepTitles[stepId] || stepId?.replace('-', ' ')}
                </h1>

                <div className="flex items-center gap-3">
                    {currentStatus === 'completed' && (
                        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">
                            <CheckCircle className="w-3.5 h-3.5" />
                            COMPLETED
                        </div>
                    )}
                    {currentStatus === 'issue' && (
                        <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-bold border border-red-100">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            ISSUE FOUND
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    Review Step Objectives
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                    Review your progress for this step. Once you've verified the artifact in the build panel, mark the step as completed to unlock the next phase.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                        onClick={() => updateStepReview(stepId, 'completed')}
                        className={`flex items-center justify-center gap-3 p-4 rounded-xl font-bold transition-all border-2 ${currentStatus === 'completed' ? 'bg-green-600 border-green-600 text-white shadow-lg shadow-green-100' : 'bg-white border-gray-100 text-gray-600 hover:border-green-400 hover:text-green-600'}`}
                    >
                        <CheckCircle className="w-5 h-5" />
                        Mark as Completed
                    </button>

                    <button
                        onClick={() => updateStepReview(stepId, 'issue')}
                        className={`flex items-center justify-center gap-3 p-4 rounded-xl font-bold transition-all border-2 ${currentStatus === 'issue' ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-100' : 'bg-white border-gray-100 text-gray-600 hover:border-red-400 hover:text-red-600'}`}
                    >
                        <AlertTriangle className="w-5 h-5" />
                        Issue Found
                    </button>
                </div>
            </div>

            {/* Navigation Bar */}
            <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 flex items-center justify-between pointer-events-none">
                <div className="pointer-events-auto">
                    {prevStep && (
                        <button
                            onClick={() => navigate(`/rb/${prevStep.id}`)}
                            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>
                    )}
                </div>

                <div className="pointer-events-auto mr-48">
                    <button
                        onClick={handleNext}
                        disabled={currentStatus !== 'completed'}
                        className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all shadow-lg ${currentStatus === 'completed' ? 'bg-gray-900 text-white hover:bg-black hover:scale-105 active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'}`}
                    >
                        {nextStep ? 'Next Step' : 'Go to Proof'}
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StepPage;
