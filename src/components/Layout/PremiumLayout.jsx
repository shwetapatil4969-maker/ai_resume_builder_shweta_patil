import { Outlet, useParams, useLocation } from 'react-router-dom';
import TopBar from './TopBar';
import BuildPanel from './BuildPanel';
import ProofFooter from './ProofFooter';
import { useArtifacts } from '../../hooks/useArtifacts';

const PremiumLayout = () => {
    const { stepId } = useParams();
    const location = useLocation();
    const { artifacts, saveArtifact, stepReviews, updateStepReview, getStepStatus, steps } = useArtifacts();

    // Determine current step information
    const isProofPage = stepId === 'proof' || location.pathname.endsWith('/rb/proof');
    const effectiveStepId = isProofPage ? 'proof' : stepId;

    const currentStepIndex = steps.findIndex(s => s.id === effectiveStepId);
    const currentStep = isProofPage ? { id: 'proof', label: 'Proof' } : steps[currentStepIndex];
    const stepNumber = isProofPage ? 9 : currentStepIndex + 1;

    const stepStatus = isProofPage ? (localStorage.getItem('rb_shipped_status') === 'true' ? 'shipped' : 'in-progress') : getStepStatus(effectiveStepId);

    const handleSaveArtifact = (content) => {
        saveArtifact(stepId, content);
    };

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-white">
            <TopBar step={currentStep} stepNumber={stepNumber} status={stepStatus} />

            <div className="flex flex-1 overflow-hidden">
                <div className="flex-1 overflow-auto p-8 relative">
                    <Outlet context={{
                        stepId: effectiveStepId,
                        saveArtifact,
                        artifacts,
                        stepReviews,
                        updateStepReview,
                        getStepStatus,
                        steps
                    }} />
                </div>

                {!isProofPage && (
                    <div className="w-[30%] border-l border-gray-200">
                        <BuildPanel
                            artifact={artifacts[stepId] || ''}
                            onSave={handleSaveArtifact}
                            stepNumber={stepNumber}
                        />
                    </div>
                )}
            </div>

            <ProofFooter steps={steps} currentStepId={stepId} />
        </div>
    );
};

export default PremiumLayout;
