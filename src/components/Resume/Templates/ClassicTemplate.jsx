const ClassicTemplate = ({ data, headerColor }) => {
    return (
        <div className="font-serif text-black leading-relaxed">
            {/* Header */}
            <header className="mb-8 border-b-2 pb-4 text-center" style={{ borderColor: headerColor }}>
                <h1 className="text-3xl font-bold uppercase mb-3 tracking-widest">
                    {data.personal?.name || 'Your Name'}
                </h1>
                <div className="text-sm flex flex-wrap justify-center gap-4 text-gray-700">
                    {data.personal?.email && <span>{data.personal.email}</span>}
                    {data.personal?.phone && <span>• {data.personal.phone}</span>}
                    {data.personal?.location && <span>• {data.personal.location}</span>}
                    {data.links?.linkedin && <span>• {data.links.linkedin}</span>}
                    {data.links?.github && <span>• {data.links.github}</span>}
                </div>
            </header>

            {/* Summary */}
            {data.summary && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-center" style={{ color: headerColor }}>
                        Professional Summary
                    </h2>
                    <p className="text-sm text-justify">
                        {data.summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-center">
                        Experience
                    </h2>
                    <div className="space-y-4">
                        {data.experience.map((exp, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-baseline mb-1 font-bold">
                                    <h3>{exp.role}</h3>
                                    <span className="text-xs">{exp.date}</span>
                                </div>
                                <div className="text-sm italic mb-1">
                                    {exp.company}, {exp.location}
                                </div>
                                <p className="text-sm whitespace-pre-line text-justify pl-2 border-l-2 border-gray-100">
                                    {exp.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h3 className="uppercase tracking-widest text border-b border-gray-300 mb-4 pb-1 font-bold text-sm" style={{ color: headerColor }}>Projects</h3>
                    <div className="space-y-4">
                        {data.projects.map((proj, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-gray-800">
                                        {proj.name}
                                        {proj.link && <a href={`https://${proj.link}`} className="ml-2 text-xs text-blue-600 hover:underline font-normal" target="_blank" rel="noreferrer">Live Demo</a>}
                                        {proj.github && <a href={`https://${proj.github}`} className="ml-2 text-xs text-blue-600 hover:underline font-normal" target="_blank" rel="noreferrer">GitHub</a>}
                                    </h4>
                                    <span className="text-sm text-gray-600">{proj.date}</span>
                                </div>
                                <p className="text-sm text-gray-700 mb-1">{proj.description}</p>
                                {proj.techStack && proj.techStack.length > 0 && (
                                    <div className="text-xs text-gray-500">
                                        <span className="font-semibold">Tech Stack:</span> {proj.techStack.join(', ')}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Education */}
            {data.education?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-center">
                        Education
                    </h2>
                    <div className="space-y-3">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="font-bold">{edu.school}</h3>
                                    <div className="text-sm italic">{edu.degree}</div>
                                </div>
                                <span className="text-xs font-bold">{edu.date}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && (
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-center">
                        Skills
                    </h2>
                    <div className="text-sm text-center">
                        {typeof data.skills === 'string' ? (
                            <p>{data.skills}</p>
                        ) : (
                            <div className="space-y-2">
                                {data.skills.technical?.length > 0 && <div><span className="font-bold">Technical:</span> {data.skills.technical.join(', ')}</div>}
                                {data.skills.soft?.length > 0 && <div><span className="font-bold">Soft Skills:</span> {data.skills.soft.join(', ')}</div>}
                                {data.skills.tools?.length > 0 && <div><span className="font-bold">Tools:</span> {data.skills.tools.join(', ')}</div>}
                            </div>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ClassicTemplate;
