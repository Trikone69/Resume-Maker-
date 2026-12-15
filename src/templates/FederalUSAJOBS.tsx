import React from 'react';
import { ResumeData, ResumeUpdateHandlers } from '../types/resume';
import { getFontFamilyClass, getFontSizeClasses, getMarginClass, getLineSpacingClass, formatUrlForDisplay } from './TemplateHelpers';
import { InlineEditable } from '../components/common/InlineEditable';
import { ShieldCheck, Flag, Briefcase } from 'lucide-react';

interface Props {
  data: ResumeData;
  handlers?: ResumeUpdateHandlers;
  isEditable?: boolean;
}

export const FederalUSAJOBS: React.FC<Props> = ({ data, handlers, isEditable = true }) => {
  const { personalInfo, experiences, education, skills, projects, certifications, customSections, customization } = data;
  const fontClass = getFontFamilyClass(customization.fontFamily);
  const size = getFontSizeClasses(customization.fontSize);
  const marginClass = getMarginClass(customization.marginSize);
  const spacingClass = getLineSpacingClass(customization.lineSpacing);
  const accentColor = customization.accentColor || '#1e3a8a'; // Navy federal authority

  return (
    <div className={`w-full bg-white text-slate-900 ${fontClass} ${marginClass} shadow-sm print:shadow-none print:p-0 transition-all`}>
      {/* Federal USAJOBS Header */}
      <header className="border-b-2 border-slate-900 pb-3 mb-4 text-center">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-widest mb-1">
          <Flag className="w-3.5 h-3.5 text-rose-700 inline" />
          <span>Federal Resume Format • USAJOBS / OPM Standard</span>
        </div>
        <h1 className={`${size.name} font-black text-slate-950 uppercase tracking-tight mb-1`}>
          <InlineEditable
            value={personalInfo.fullName}
            onSave={(val) => handlers?.onUpdatePersonalInfo('fullName', val)}
            isEditable={isEditable}
            placeholder="FULL LEGAL NAME"
          />
        </h1>
        {personalInfo.jobTitle && (
          <p className={`${size.title} font-bold text-slate-800 tracking-wider uppercase mb-2`} style={{ color: accentColor }}>
            <InlineEditable
              value={personalInfo.jobTitle}
              onSave={(val) => handlers?.onUpdatePersonalInfo('jobTitle', val)}
              isEditable={isEditable}
              placeholder="TARGET GS SERIES / SPECIALIST / ANALYST"
            />
          </p>
        )}

        {/* Federal Compliance Metadata Banner */}
        <div className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-1 ${size.meta} text-slate-800 border-t border-slate-300 pt-2`}>
          {personalInfo.email && (
            <span>Email: <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a></span>
          )}
          {personalInfo.phone && <span>Phone: {personalInfo.phone}</span>}
          {personalInfo.location && <span>Mailing Address: {personalInfo.location}</span>}
          <span>Citizenship: U.S. Citizen</span>
          <span className="font-semibold text-sky-900">Security Clearance: Secret / Active</span>
        </div>
      </header>

      {/* Main Body */}
      <div className={spacingClass}>
        {/* Executive Federal Qualifications Summary */}
        {personalInfo.summary && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-black uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-1.5`}>
              Executive Summary & Core Federal Competencies
            </h2>
            <div className={`${size.body} text-slate-800 leading-relaxed text-justify bg-slate-50 p-2.5 rounded border border-slate-200`}>
              <InlineEditable
                value={personalInfo.summary}
                onSave={(val) => handlers?.onUpdatePersonalInfo('summary', val)}
                isEditable={isEditable}
                multiline
                placeholder="Detailed summary of federal qualifications, specialized experience matching GS requirements, and core competencies..."
              />
            </div>
          </section>
        )}

        {/* Technical & Federal Skills Matrix */}
        {skills.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-black uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2`}>
              Knowledge, Skills & Abilities (KSAs)
            </h2>
            <div className="space-y-1.5">
              {skills.map((cat) => (
                <div key={cat.id} className={`${size.body} text-slate-900`}>
                  <span className="font-bold uppercase text-[10.5px] text-slate-950">{cat.category}: </span>
                  <span className="text-slate-800">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Federal & Professional Work Experience */}
        {experiences.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-black uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2`}>
              Work Experience & Specialized Federal Service
            </h2>
            <div className="space-y-3.5">
              {experiences.map((exp) => (
                <div key={exp.id} className="border-l-2 pl-3 border-slate-400">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className={`${size.subHeader} font-black text-slate-950`}>
                      <InlineEditable
                        value={exp.jobTitle}
                        onSave={(val) => handlers?.onUpdateExperience(exp.id, 'jobTitle', val)}
                        isEditable={isEditable}
                        placeholder="Official Position Title (Series/Grade)"
                      />
                    </span>
                    <span className={`${size.meta} font-bold text-slate-700`}>
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate} (40 hrs/week)
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1.5 text-slate-800">
                    <span className={`${size.meta} font-bold text-slate-900`}>
                      <InlineEditable
                        value={exp.company}
                        onSave={(val) => handlers?.onUpdateExperience(exp.id, 'company', val)}
                        isEditable={isEditable}
                        placeholder="Agency / Department / Division"
                      />
                      {exp.location && ` • ${exp.location}`}
                    </span>
                    <span className={`${size.meta} text-slate-600 font-medium`}>
                      Supervisor Contact: Yes
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-1 text-slate-900">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className={`${size.bullet} leading-relaxed text-justify group/bullet relative`}>
                          <InlineEditable
                            value={bullet}
                            onSave={(val) => handlers?.onUpdateBullet(exp.id, idx, val)}
                            isEditable={isEditable}
                            placeholder="Describe duties, scope of authority, quantitative impact, and regulations administered..."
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
                        className="text-[10px] text-sky-800 hover:underline font-bold"
                      >
                        + Add federal accomplishment
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-black uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2`}>
              Education & Academic Credits
            </h2>
            <div className="space-y-2">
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
                    <span className={`${size.meta} font-bold text-slate-700`}>
                      {edu.startDate} {edu.endDate && `– ${edu.endDate}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-800">
                    <span className={`${size.meta}`}>{edu.institution} {edu.location && `• ${edu.location}`}</span>
                    {(edu.gpa || edu.honors) && (
                      <span className={`${size.meta} font-medium`}>
                        {edu.gpa && `GPA: ${edu.gpa} `}
                        {edu.honors}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications & Federal Credentials */}
        {certifications.length > 0 && (
          <section className="resume-section">
            <h2 className={`${size.sectionHeader} font-black uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2`}>
              Certifications, Training & Professional Licenses
            </h2>
            <div className="space-y-1">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between text-xs text-slate-900">
                  <span className="font-bold text-slate-950">{cert.name} — {cert.issuer}</span>
                  {cert.issueDate && <span className="text-slate-700">{cert.issueDate}</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Sections */}
        {customSections.map((sec) => (
          <section key={sec.id} className="resume-section">
            <h2 className={`${size.sectionHeader} font-black uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2`}>
              {sec.title}
            </h2>
            <div className="space-y-2">
              {sec.items.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between font-bold text-slate-950 text-xs">
                    <span>{item.title}</span>
                    {item.date && <span className="text-slate-600 text-[10.5px]">{item.date}</span>}
                  </div>
                  {item.subtitle && <p className="text-[11px] text-slate-700">{item.subtitle}</p>}
                  {item.description && <p className={`${size.bullet} text-slate-900 mt-0.5`}>{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
