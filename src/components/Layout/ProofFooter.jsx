import { Link } from 'react-router-dom';

const ProofFooter = ({ steps, currentStepId }) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
            <div className="flex justify-center space-x-2">
                {steps.map((step, index) => {
                    const isActive = step.id === currentStepId;
                    const isCompleted = localStorage.getItem(`rb_step_${index + 1}_artifact`);

                    return (
                        <Link
                            key={step.id}
                            to={`/rb/${step.id}`}
                            className={`w-3 h-3 rounded-full ${isActive ? 'bg-blue-600 ring-2 ring-blue-300' :
                                    isCompleted ? 'bg-green-500' :
                                        'bg-gray-300'
                                }`}
                            title={step.label}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default ProofFooter;
