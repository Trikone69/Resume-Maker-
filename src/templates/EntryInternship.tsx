import React from 'react';
import { ResumeData, ResumeUpdateHandlers } from '../types/resume';
import { getFontFamilyClass, getFontSizeClasses, getMarginClass, getLineSpacingClass, formatUrlForDisplay } from './TemplateHelpers';
import { InlineEditable } from '../components/common/InlineEditable';
import { GraduationCap, FolderGit2, Award, Sparkles } from 'lucide-react';

interface Props {
  data: ResumeData;
  handlers?: ResumeUpdateHandlers;
  isEditable?: boolean;
}

export const EntryInternship: React.FC<Props> = ({ data, handlers, isEditable = true }) => {
  const { personalInfo, experiences, education, skills, projects, certifications, customSections, customization } = data;
  const fontClass = getFontFamilyClass(customization.fontFamily);
  const size = getFontSizeClasses(customization.fontSize);
  const marginClass = getMarginClass(customization.marginSize);
  const spacingClass = getLineSpacingClass(customization.lineSpacing);
  const accentColor = customization.accentColor || '#0284c7'; // Fresh energetic blue

  return (
    <div className={`w-full bg-white text-slate-900 ${fontClass} ${marginClass} shadow-sm print:shadow-none print:p-0 transition-all`}>
      {/* Early Career Header */}
      <header className="border-b-2 pb-3 mb-4 text-center" style={{ borderColor: accentColor }}>
        <h1 className={`${size.name} font-extrabold tracking-tight text-slate-950 mb-1`}>
          <InlineEditable
            value={personalInfo.fullName}
            onSave={(val) => handlers?.onUpdatePersonalInfo('fullName', val)}
            isEditable={isEditable}
            placeholder="Full Name"
          />
        </h1>
        {personalInfo.jobTitle && (
          <p className={`${size.title} font-bold uppercase tracking-wider text-slate-700 mb-2`} style={{ color: accentColor }}>
            <InlineEditable
              value={personalInfo.jobTitle}
              onSave={(val) => handlers?.onUpdatePersonalInfo('jobTitle', val)}
              isEditable={isEditable}
              placeholder="Aspiring Software Engineer / Graduate Associate / Intern"
            />
          </p>
        )}

        {/* Contact Strip */}
        <div className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-1 ${size.meta} text-slate-700 border-t border-slate-200 pt-1.5`}>
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
          )}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-sky-700 hover:underline">
              • LinkedIn
            </a>
          )}
          {personalInfo.github && (
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-slate-800 hover:underline">
              • GitHub / Portfolio
            </a>
          )}
        </div>
      </header>

      {/* Main Body */}
      <div className={spacingClass}>
        {/* Education (Placed First for Students / Grads) */}
        {education.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2 flex items-center gap-1.5`} style={{ color: accentColor }}>
              <GraduationCap className="w-3.5 h-3.5 inline" />
              <span>Education & Academic Achievements</span>
            </h2>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className={`${size.subHeader} font-bold text-slate-950`}>
                      <InlineEditable
                        value={edu.degree}
                        onSave={(val) => handlers?.onUpdateEducation(edu.id, 'degree', val)}
                        isEditable={isEditable}
                      />
                      {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                    </span>
                    <span className={`${size.meta} font-medium text-slate-600`}>
                      {edu.startDate} – {edu.current ? 'Expected Graduation' : edu.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span className={`${size.meta} font-semibold`}>{edu.institution} {edu.location && `• ${edu.location}`}</span>
                    {(edu.gpa || edu.honors) && (
                      <span className={`${size.meta} text-slate-900 font-bold`}>
                        {edu.gpa && `GPA: ${edu.gpa} `}
                        {edu.honors && `(${edu.honors})`}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical & Core Skills */}
        {skills.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2`} style={{ color: accentColor }}>
              Technical Skills & Coursework
            </h2>
            <div className="space-y-1.5">
              {skills.map((cat) => (
                <div key={cat.id} className={`${size.body} text-slate-850`}>
                  <span className="font-bold text-slate-950 text-[10.5px] uppercase">{cat.category}: </span>
                  <span className="text-slate-800">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Academic & Personal Projects (High priority for entry-level) */}
        {projects.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2 flex items-center gap-1.5`} style={{ color: accentColor }}>
              <FolderGit2 className="w-3.5 h-3.5 inline" />
              <span>Key Academic, Hackathon & Capstone Projects</span>
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="border-l-2 pl-3 border-slate-300">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className={`${size.subHeader} font-bold text-slate-950 flex items-center gap-1.5`}>
                      <InlineEditable
                        value={proj.title}
                        onSave={(val) => handlers?.onUpdateProject(proj.id, 'title', val)}
                        isEditable={isEditable}
                      />
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="text-sky-600 text-[10px] hover:underline">
                          [Live Demo]
                        </a>
                      )}
                      {proj.github && (
                        <a href={proj.github} target="_blank" rel="noreferrer" className="text-slate-700 text-[10px] hover:underline">
                          [GitHub]
                        </a>
                      )}
                    </span>
                    {(proj.startDate || proj.endDate) && (
                      <span className={`${size.meta} text-slate-500`}>
                        {proj.startDate} {proj.endDate && `– ${proj.endDate}`}
                      </span>
                    )}
                  </div>
                  {proj.subtitle && (
                    <p className={`${size.meta} text-slate-600 mb-1`}>{proj.subtitle}</p>
                  )}
                  {proj.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-800">
                      {proj.bullets.map((bullet, idx) => (
                        <li key={idx} className={`${size.bullet} leading-relaxed`}>
                          <InlineEditable
                            value={bullet}
                            onSave={(val) => handlers?.onUpdateProjectBullet(proj.id, idx, val)}
                            isEditable={isEditable}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internships & Work Experience */}
        {experiences.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2`} style={{ color: accentColor }}>
              Experience & Campus Leadership
            </h2>
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="border-l-2 pl-3" style={{ borderColor: accentColor }}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className={`${size.subHeader} font-bold text-slate-950`}>
                      <InlineEditable
                        value={exp.jobTitle}
                        onSave={(val) => handlers?.onUpdateExperience(exp.id, 'jobTitle', val)}
                        isEditable={isEditable}
                        placeholder="Intern / Teaching Assistant / Lead"
                      />
                    </span>
                    <span className={`${size.meta} text-slate-500`}>
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1 text-slate-700">
                    <span className={`${size.meta} font-medium`}>
                      <InlineEditable
                        value={exp.company}
                        onSave={(val) => handlers?.onUpdateExperience(exp.id, 'company', val)}
                        isEditable={isEditable}
                        placeholder="Company or University Club"
                      />
                      {exp.location && ` • ${exp.location}`}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-1 text-slate-800">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className={`${size.bullet} leading-relaxed group/bullet relative`}>
                          <InlineEditable
                            value={bullet}
                            onSave={(val) => handlers?.onUpdateBullet(exp.id, idx, val)}
                            isEditable={isEditable}
                          />
                          {isEditable && handlers && (
                            <span className="no-print opacity-0 group-hover/bullet:opacity-100 transition-opacity ml-1 inline-flex gap-1 text-[10px] text-slate-400">
                              <button
                                type="button"
                                onClick={() => handlers.onDeleteBullet(exp.id, idx)}
                                className="text-rose-500 hover:text-rose-700"
                              >
                                ×
                              </button>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  {isEditable && handlers && (
                    <div className="no-print mt-1">
                      <button
                        type="button"
                        onClick={() => handlers.onAddBullet(exp.id)}
                        className="text-[10px] text-sky-700 hover:underline"
                      >
                        + Add bullet
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications & Honors */}
        {certifications.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2`} style={{ color: accentColor }}>
              Certifications & Student Honors
            </h2>
            <div className="space-y-1">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between text-xs text-slate-800">
                  <span className="font-semibold text-slate-900">{cert.name} — {cert.issuer}</span>
                  {cert.issueDate && <span className="text-slate-500">{cert.issueDate}</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Sections */}
        {customSections.map((sec) => (
          <section key={sec.id} className="resume-section">
            <h2 className={`${size.sectionHeader} font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2`} style={{ color: accentColor }}>
              {sec.title}
            </h2>
            <div className="space-y-2">
              {sec.items.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between font-bold text-slate-950 text-xs">
                    <span>{item.title}</span>
                    {item.date && <span className="text-slate-500 text-[10.5px]">{item.date}</span>}
                  </div>
                  {item.subtitle && <p className="text-[11px] text-slate-600">{item.subtitle}</p>}
                  {item.description && <p className={`${size.bullet} text-slate-800 mt-0.5`}>{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
