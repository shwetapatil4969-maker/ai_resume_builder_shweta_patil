import { useState, useEffect } from 'react';

const STEPS = [
    { id: '01-problem', label: 'Problem' },
    { id: '02-market', label: 'Market' },
    { id: '03-architecture', label: 'Architecture' },
    { id: '04-hld', label: 'HLD' },
    { id: '05-lld', label: 'LLD' },
    { id: '06-build', label: 'Build' },
    { id: '07-test', label: 'Test' },
    { id: '08-ship', label: 'Ship' },
];

export const useArtifacts = () => {
    const [artifacts, setArtifacts] = useState({});
    const [stepReviews, setStepReviews] = useState({});

    useEffect(() => {
        const loadedArtifacts = {};
        const loadedReviews = {};
        STEPS.forEach((step, index) => {
            const artKey = `rb_step_${index + 1}_artifact`;
            const statusKey = `rb_step_${index + 1}_review_status`;

            const artValue = localStorage.getItem(artKey);
            const statusValue = localStorage.getItem(statusKey);

            if (artValue) loadedArtifacts[step.id] = artValue;
            if (statusValue) loadedReviews[step.id] = statusValue;
        });
        setArtifacts(loadedArtifacts);
        setStepReviews(loadedReviews);
    }, []);

    const saveArtifact = (stepId, content) => {
        const stepIndex = STEPS.findIndex(s => s.id === stepId);
        if (stepIndex === -1) return;

        const key = `rb_step_${stepIndex + 1}_artifact`;
        localStorage.setItem(key, content);
        setArtifacts(prev => ({ ...prev, [stepId]: content }));
    };

    const updateStepReview = (stepId, status) => {
        const stepIndex = STEPS.findIndex(s => s.id === stepId);
        if (stepIndex === -1) return;

        const key = `rb_step_${stepIndex + 1}_review_status`;
        localStorage.setItem(key, status);
        setStepReviews(prev => ({ ...prev, [stepId]: status }));
    };

    const getStepStatus = (stepId) => {
        const stepIndex = STEPS.findIndex(s => s.id === stepId);
        if (stepIndex === -1) return 'locked';

        const review = stepReviews[stepId];
        if (review === 'completed') return 'completed';
        if (review === 'issue') return 'issue';

        // Step 1 is always accessible
        if (stepIndex === 0) return 'active';

        // Check if previous step is completed
        const prevStepId = STEPS[stepIndex - 1].id;
        const prevReview = stepReviews[prevStepId];

        if (prevReview !== 'completed') return 'locked';

        return 'active';
    };

    return { artifacts, saveArtifact, stepReviews, updateStepReview, getStepStatus, steps: STEPS };
};
