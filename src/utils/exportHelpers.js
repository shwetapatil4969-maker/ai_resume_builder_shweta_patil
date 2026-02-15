export const generatePlainTextResume = (data) => {
    if (!data) return '';

    let text = '';

    // Header
    if (data.personal?.name) text += `${data.personal.name.toUpperCase()}\n`;
    if (data.personal?.email) text += `Email: ${data.personal.email}\n`;
    if (data.personal?.phone) text += `Phone: ${data.personal.phone}\n`;
    if (data.personal?.location) text += `Location: ${data.personal.location}\n`;
    if (data.links?.linkedin) text += `LinkedIn: ${data.links.linkedin}\n`;
    if (data.links?.github) text += `GitHub: ${data.links.github}\n`;
    text += '\n';

    // Summary
    if (data.summary) {
        text += 'PROFESSIONAL SUMMARY\n';
        text += '--------------------\n';
        text += `${data.summary}\n\n`;
    }

    // Experience
    if (data.experience?.length > 0) {
        text += 'EXPERIENCE\n';
        text += '----------\n';
        data.experience.forEach(exp => {
            text += `${exp.role} | ${exp.company} | ${exp.location}\n`;
            text += `${exp.date}\n`;
            text += `${exp.description}\n\n`;
        });
    }

    // Projects
    if (data.projects?.length > 0) {
        text += 'PROJECTS\n';
        text += '--------\n';
        data.projects.forEach(proj => {
            text += `${proj.name} | ${proj.date}\n`;
            if (proj.link) text += `${proj.link}\n`;
            text += `${proj.description}\n\n`;
        });
    }

    // Education
    if (data.education?.length > 0) {
        text += 'EDUCATION\n';
        text += '---------\n';
        data.education.forEach(edu => {
            text += `${edu.school} | ${edu.degree}\n`;
            text += `${edu.date}\n\n`;
        });
    }

    // Skills
    if (data.skills) {
        text += 'SKILLS\n';
        text += '------\n';
        text += `${data.skills}\n`;
    }

    return text;
};
