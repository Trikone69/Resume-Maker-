import React from 'react';
import { ResumeData, ResumeUpdateHandlers } from '../types/resume';
import { getFontFamilyClass, getFontSizeClasses, getMarginClass, getLineSpacingClass, formatUrlForDisplay } from './TemplateHelpers';
import { InlineEditable } from '../components/common/InlineEditable';
import { Briefcase, Award, Building2 } from 'lucide-react';

interface Props {
  data: ResumeData;
  handlers?: ResumeUpdateHandlers;
  isEditable?: boolean;
}

export const ExecutiveBoard: React.FC<Props> = ({ data, handlers, isEditable = true }) => {
  const { personalInfo, experiences, education, skills, projects, certifications, customSections, customization } = data;
  const fontClass = getFontFamilyClass(customization.fontFamily || 'merriweather');
  const size = getFontSizeClasses(customization.fontSize);
  const marginClass = getMarginClass(customization.marginSize);
  const spacingClass = getLineSpacingClass(customization.lineSpacing);
  const accentColor = customization.accentColor || '#1e293b'; // Slate dark authority

  return (
    <div className={`w-full bg-white text-slate-900 ${fontClass} ${marginClass} shadow-sm print:shadow-none print:p-0 transition-all font-serif`}>
      {/* C-Suite & Board Header */}
      <header className="border-b-2 border-slate-900 pb-4 mb-4 text-center">
        <h1 className={`${size.name} font-serif font-black tracking-tight text-slate-950 uppercase mb-1`}>
          <InlineEditable
            value={personalInfo.fullName}
            onSave={(val) => handlers?.onUpdatePersonalInfo('fullName', val)}
            isEditable={isEditable}
            placeholder="FULL NAME"
          />
        </h1>
        {personalInfo.jobTitle && (
          <p className={`${size.title} font-serif font-bold tracking-widest uppercase text-slate-800 mb-2.5`} style={{ color: accentColor }}>
            <InlineEditable
              value={personalInfo.jobTitle}
              onSave={(val) => handlers?.onUpdatePersonalInfo('jobTitle', val)}
              isEditable={isEditable}
              placeholder="CHIEF EXECUTIVE OFFICER • BOARD DIRECTOR • ADVISORY MEMBER"
            />
          </p>
        )}

        {/* Executive Contact Strip */}
        <div className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-1 ${size.meta} text-slate-700 font-serif border-t border-slate-300 pt-2`}>
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
          )}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-slate-900 hover:underline">
              • LinkedIn Executive Profile
            </a>
          )}
          {personalInfo.website && (
            <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-slate-800 hover:underline">
              • {formatUrlForDisplay(personalInfo.website)}
            </a>
          )}
        </div>
      </header>

      {/* Main Body */}
      <div className={spacingClass}>
        {/* Executive Profile & Governance */}
        {personalInfo.summary && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2 text-center`}>
              Executive Profile & Corporate Governance
            </h2>
            <div className={`${size.body} text-slate-800 leading-relaxed text-justify font-serif`}>
              <InlineEditable
                value={personalInfo.summary}
                onSave={(val) => handlers?.onUpdatePersonalInfo('summary', val)}
                isEditable={isEditable}
                multiline
                placeholder="P&L ownership, global growth strategy, capital allocation, board governance, and stakeholder value creation..."
              />
            </div>
          </section>
        )}

        {/* Board & Executive Competencies */}
        {skills.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2 text-center`}>
              Executive Competencies & Strategic Capabilities
            </h2>
            <div className="space-y-1.5 font-serif">
              {skills.map((cat) => (
                <div key={cat.id} className={`${size.body} text-slate-900`}>
                  <span className="font-bold text-slate-950 uppercase text-[10.5px]">{cat.category}: </span>
                  <span className="text-slate-800">{cat.skills.join(' • ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Executive Experience */}
        {experiences.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2.5 text-center`}>
              Executive Leadership & Career History
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className={`${size.subHeader} font-serif font-bold text-slate-950`}>
                      <InlineEditable
                        value={exp.jobTitle}
                        onSave={(val) => handlers?.onUpdateExperience(exp.id, 'jobTitle', val)}
                        isEditable={isEditable}
                        placeholder="Chief Executive Officer / Managing Director"
                      />
                    </span>
                    <span className={`${size.meta} font-serif italic text-slate-600`}>
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1.5 text-slate-700">
                    <span className={`${size.meta} font-serif font-semibold text-slate-900`}>
                      <InlineEditable
                        value={exp.company}
                        onSave={(val) => handlers?.onUpdateExperience(exp.id, 'company', val)}
                        isEditable={isEditable}
                        placeholder="Corporation / Enterprise"
                      />
                      {exp.location && ` • ${exp.location}`}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-1 text-slate-800 font-serif">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className={`${size.bullet} leading-relaxed text-justify group/bullet relative`}>
                          <InlineEditable
                            value={bullet}
                            onSave={(val) => handlers?.onUpdateBullet(exp.id, idx, val)}
                            isEditable={isEditable}
                            placeholder="Delivered 35% compound annual revenue growth; guided organization through successful $400M recapitalization..."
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
                        className="text-[10px] text-slate-800 hover:underline italic font-serif"
                      >
                        + Add executive milestone
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Board Appointments & Advisory Roles */}
        {projects.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2.5 text-center`}>
              Board Directorships & Key M&A Transactions
            </h2>
            <div className="space-y-2.5 font-serif">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className={`${size.subHeader} font-bold text-slate-950`}>
                      <InlineEditable
                        value={proj.title}
                        onSave={(val) => handlers?.onUpdateProject(proj.id, 'title', val)}
                        isEditable={isEditable}
                      />
                    </span>
                    {(proj.startDate || proj.endDate) && (
                      <span className={`${size.meta} text-slate-600 italic`}>
                        {proj.startDate} {proj.endDate && `– ${proj.endDate}`}
                      </span>
                    )}
                  </div>
                  {proj.subtitle && (
                    <p className={`${size.meta} italic text-slate-700 mb-1`}>{proj.subtitle}</p>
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

        {/* Education & Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-serif">
          {education.length > 0 && (
            <section className="resume-section">
              <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2 text-center`}>
                Education
              </h2>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-slate-950 text-xs">
                      <InlineEditable
                        value={edu.degree}
                        onSave={(val) => handlers?.onUpdateEducation(edu.id, 'degree', val)}
                        isEditable={isEditable}
                      />
                      {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                    </div>
                    <div className="text-[11px] text-slate-700 flex justify-between italic">
                      <span>{edu.institution}</span>
                      <span>{edu.endDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section className="resume-section">
              <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2 text-center`}>
                Board Certifications & Affiliations
              </h2>
              <div className="space-y-1.5">
                {certifications.map((cert) => (
                  <div key={cert.id} className="text-xs flex justify-between">
                    <span className="font-bold text-slate-900">{cert.name}</span>
                    <span className="text-slate-600 italic">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Custom Sections */}
        {customSections.map((sec) => (
          <section key={sec.id} className="resume-section">
            <h2 className={`${size.sectionHeader} font-serif font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-0.5 mb-2 text-center`}>
              {sec.title}
            </h2>
            <div className="space-y-2 font-serif">
              {sec.items.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between font-bold text-slate-950 text-xs">
                    <span>{item.title}</span>
                    {item.date && <span className="text-slate-600 italic text-[10.5px]">{item.date}</span>}
                  </div>
                  {item.subtitle && <p className="text-[11px] text-slate-700 italic">{item.subtitle}</p>}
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
