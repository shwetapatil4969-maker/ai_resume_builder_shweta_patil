import { useState, useEffect } from 'react';
import { CheckCircle, ExternalLink, Copy, Check, AlertCircle, Sparkles, Globe, Github as GithubIcon, Layout, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useArtifacts } from '../hooks/useArtifacts';

// Basic validation: allows localhost, query params, etc.
const VALID_URL_REGEX = /^(https?:\/\/)?([\da-z.-]+|localhost)(:[0-9]+)?(\/[^\s]*)?$/i;

const CHECKLIST_ITEMS = [
    "All form sections save to localStorage",
    "Live preview updates in real-time",
    "Template switching preserves data",
    "Color theme persists after refresh",
    "ATS score calculates correctly",
    "Score updates live on edit",
    "Export buttons work (copy/download)",
    "Empty states handled gracefully",
    "Mobile responsive layout works",
    "No console errors on any page"
];

const ProofPage = () => {
    const { artifacts, steps, getStepStatus, stepReviews } = useArtifacts();

    const [links, setLinks] = useState(() => {
        const saved = localStorage.getItem('rb_final_submission');
        return saved ? JSON.parse(saved) : { lovable: '', github: '', deployment: '' };
    });

    const [checklist, setChecklist] = useState(() => {
        const saved = localStorage.getItem('rb_checklist_status');
        return saved ? JSON.parse(saved) : new Array(CHECKLIST_ITEMS.length).fill(false);
    });

    const [copySuccess, setCopySuccess] = useState(false);

    const isUrlValid = (url) => VALID_URL_REGEX.test(url);

    const allStepsCompleted = steps.every(step => stepReviews[step.id] === 'completed');
    const allChecklistPassed = checklist.every(item => item === true);
    const allLinksProvided = Object.values(links).every(link => isUrlValid(link));

    const isShipped = allStepsCompleted && allChecklistPassed && allLinksProvided;

    useEffect(() => {
        localStorage.setItem('rb_final_submission', JSON.stringify(links));
    }, [links]);

    useEffect(() => {
        localStorage.setItem('rb_checklist_status', JSON.stringify(checklist));
    }, [checklist]);

    useEffect(() => {
        localStorage.setItem('rb_shipped_status', isShipped.toString());
    }, [isShipped]);

    const handleLinkChange = (key, value) => {
        setLinks(prev => ({ ...prev, [key]: value }));
    };

    const toggleChecklist = (index) => {
        const newChecklist = [...checklist];
        newChecklist[index] = !newChecklist[index];
        setChecklist(newChecklist);
    };

    const handleCopySubmission = () => {
        const text = `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployment}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;

        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Final Submission & Proof</h1>
                        <p className="text-gray-500 text-sm">Review your progress and collect artifacts for final shipping.</p>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-2">
                        <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${isShipped ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-amber-100 text-amber-700 border border-amber-200'}`}>
                            {isShipped ? 'Shipped' : 'In Progress'}
                        </div>
                        {isShipped && (
                            <div className="text-sm font-medium text-gray-900 animate-fade-in">
                                Project 3 Shipped Successfully.
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left & Middle Column: Steps and Checklist */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* A) Step Completion Overview */}
                        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                <Sparkles className="w-5 h-5 mr-2 text-blue-500" />
                                Build Completion Overview
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {steps.map((step, idx) => {
                                    const reviewStatus = stepReviews[step.id];
                                    const isDone = reviewStatus === 'completed';
                                    const hasIssue = reviewStatus === 'issue';

                                    return (
                                        <div key={step.id} className={`flex items-center justify-between p-3 rounded-xl border transition-all ${isDone ? 'bg-green-50/50 border-green-100' : hasIssue ? 'bg-red-50/50 border-red-100' : 'bg-gray-50 border-gray-100'}`}>
                                            <div className="flex items-center gap-3">
                                                <span className="text-[10px] font-bold text-gray-400 w-4">0{idx + 1}</span>
                                                <span className={`text-sm font-medium ${isDone ? 'text-green-900' : hasIssue ? 'text-red-900' : 'text-gray-500'}`}>{step.label}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className={`text-[10px] font-bold uppercase tracking-wider ${isDone ? 'text-green-600' : hasIssue ? 'text-red-600' : 'text-gray-400'}`}>
                                                    {isDone ? 'Done' : hasIssue ? 'Issue' : 'Pending'}
                                                </span>
                                                {isDone ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : hasIssue ? (
                                                    <AlertCircle className="w-4 h-4 text-red-500" />
                                                ) : (
                                                    <div className="w-4 h-4 rounded-full border-2 border-gray-200"></div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Checklist Section */}
                        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                <Layout className="w-5 h-5 mr-2 text-purple-500" />
                                Feature Checklist (10 Items)
                            </h2>
                            <div className="space-y-2">
                                {CHECKLIST_ITEMS.map((item, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => toggleChecklist(idx)}
                                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group border border-transparent hover:border-gray-100"
                                    >
                                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${checklist[idx] ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                                            {checklist[idx] && <Check className="w-3.5 h-3.5 text-white" />}
                                        </div>
                                        <span className={`text-sm ${checklist[idx] ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Artifact Collection and Actions */}
                    <div className="space-y-8">

                        {/* B) Artifact Collection */}
                        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Artifact Collection</h2>
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        <Sparkles className="w-3 h-3 mr-1" /> Lovable Project
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="https://lovable.dev/projects/..."
                                            className={`w-full p-3 rounded-xl border text-sm focus:ring-1 transition-all ${links.lovable && !isUrlValid(links.lovable) ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-gray-900'}`}
                                            value={links.lovable}
                                            onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                        />
                                        {links.lovable && isUrlValid(links.lovable) && <CheckCircle className="absolute right-3 top-3 w-4 h-4 text-green-500" />}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        <GithubIcon className="w-3 h-3 mr-1" /> GitHub Repository
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="https://github.com/..."
                                            className={`w-full p-3 rounded-xl border text-sm focus:ring-1 transition-all ${links.github && !isUrlValid(links.github) ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-gray-900'}`}
                                            value={links.github}
                                            onChange={(e) => handleLinkChange('github', e.target.value)}
                                        />
                                        {links.github && isUrlValid(links.github) && <CheckCircle className="absolute right-3 top-3 w-4 h-4 text-green-500" />}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                                        <Globe className="w-3 h-3 mr-1" /> Deployed URL
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="https://yourapp.vercel.app"
                                            className={`w-full p-3 rounded-xl border text-sm focus:ring-1 transition-all ${links.deployment && !isUrlValid(links.deployment) ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-gray-900'}`}
                                            value={links.deployment}
                                            onChange={(e) => handleLinkChange('deployment', e.target.value)}
                                        />
                                        {links.deployment && isUrlValid(links.deployment) && <CheckCircle className="absolute right-3 top-3 w-4 h-4 text-green-500" />}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Final Submission Export */}
                        <div className="space-y-4">
                            <button
                                onClick={handleCopySubmission}
                                disabled={!isShipped}
                                className={`w-full flex items-center justify-center gap-3 p-4 rounded-2xl font-bold transition-all shadow-sm ${isShipped ? 'bg-gray-900 text-white hover:bg-black hover:shadow-lg' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                            >
                                {copySuccess ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                {copySuccess ? 'Copied Details' : 'Copy Final Submission'}
                            </button>

                            {!isShipped && (
                                <div className="flex items-start gap-2 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                    <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                                    <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                                        Complete all 8 steps, verify the 10-point checklist, and provide valid URLs to ship your project.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Debug Info */}
                        {!isShipped && (
                            <div className="text-xs text-gray-400 mt-2 text-center">
                                Missing:
                                {!allStepsCompleted && <span className="text-red-500 mx-1">Steps Incomplete</span>}
                                {!allChecklistPassed && <span className="text-red-500 mx-1">Checklist Unchecked</span>}
                                {!allLinksProvided && <span className="text-red-500 mx-1">Invalid Link(s)</span>}
                            </div>
                        )}

                        {/* Right side below corner link */}
                        <div className="pt-4 text-center">
                            <Link
                                to="/rb/01-problem"
                                className="inline-flex items-center text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors group"
                            >
                                REVIEW BUILD STEPS
                                <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProofPage;
