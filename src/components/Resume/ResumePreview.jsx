import ClassicTemplate from './Templates/ClassicTemplate';
import ModernTemplate from './Templates/ModernTemplate';
import MinimalTemplate from './Templates/MinimalTemplate';

const ResumePreview = ({ data, template = 'classic', headerColor = 'black' }) => {
    if (!data) return <div className="text-gray-400 p-8 text-center italic">Start editing to see your resume...</div>;

    const renderTemplate = () => {
        switch (template) {
            case 'modern': return <ModernTemplate data={data} headerColor={headerColor} />;
            case 'minimal': return <MinimalTemplate data={data} headerColor={headerColor} />;
            case 'classic':
            default:
                return <ClassicTemplate data={data} headerColor={headerColor} />;
        }
    };

    return (
        <div className="bg-white text-black p-8 md:p-12 max-w-[210mm] mx-auto min-h-[297mm] shadow-sm transition-all duration-300">
            {renderTemplate()}
        </div>
    );
};

export default ResumePreview;
