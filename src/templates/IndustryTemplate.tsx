import React from 'react';
import { ResumeData, ResumeUpdateHandlers } from '../types/resume';
import { IndustryVariantConfig } from '../data/templateCatalog';
import {
  getFontFamilyClass,
  getFontSizeClasses,
  getMarginClass,
  getLineSpacingClass,
  formatUrlForDisplay
} from './TemplateHelpers';
import { InlineEditable } from '../components/common/InlineEditable';

interface Props {
  data: ResumeData;
  config: IndustryVariantConfig;
  handlers?: ResumeUpdateHandlers;
  isEditable?: boolean;
}

export const IndustryTemplate: React.FC<Props> = ({
  data,
  config,
  handlers,
  isEditable = true
}) => {
  const {
    personalInfo,
    experiences,
    education,
    skills,
    projects,
    certifications,
    customSections,
    customization
  } = data;

  const baseFontClass = getFontFamilyClass(customization.fontFamily);
  const fontClass =
    config.layout === 'serif-prestige' && customization.fontFamily === 'inter'
      ? 'font-serif'
      : config.layout === 'mono-tech' && customization.fontFamily === 'inter'
      ? 'font-sans'
      : baseFontClass;

  const size = getFontSizeClasses(customization.fontSize);
  const marginClass = getMarginClass(customization.marginSize);
  const spacingClass = getLineSpacingClass(customization.lineSpacing);
  const accentColor =
    customization.accentColor && customization.accentColor !== '#0f172a'
      ? customization.accentColor
      : config.defaultAccent;

  const isSerif = config.layout === 'serif-prestige';
  const isMono = config.layout === 'mono-tech';
  const isModern = config.layout === 'modern-accent';
  const isDual = config.layout === 'dual-header';
  const isGrid = config.layout === 'minimal-grid';

  const sectionHeading = (title: string) => (
    <h2
      className={`${size.sectionHeader} font-bold uppercase tracking-wider pb-0.5 mb-2 ${
        isSerif
          ? 'border-b-2 border-slate-800 text-slate-950'
          : isModern
          ? 'border-l-4 pl-2 text-slate-950'
          : isGrid
          ? 'border-b border-slate-300 text-slate-900 flex items-center justify-between'
          : 'border-b border-slate-200 text-slate-950'
      }`}
      style={{
        color: isSerif ? '#0f172a' : accentColor,
        borderColor: isModern ? accentColor : undefined
      }}
    >
      <span>{title}</span>
    </h2>
  );

  const renderHeader = () => {
    const contactLine = (
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${size.meta} text-slate-700 ${
          isDual ? 'sm:justify-end' : isSerif ? 'justify-center' : ''
        } ${isMono ? 'font-mono' : ''}`}
      >
        {personalInfo.email && (
          <a href={`mailto:${personalInfo.email}`} className="hover:underline">
            {personalInfo.email}
          </a>
        )}
        {personalInfo.phone && <span>• {personalInfo.phone}</span>}
        {personalInfo.location && <span>• {personalInfo.location}</span>}
        {personalInfo.linkedin && (
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
            style={{ color: accentColor }}
          >
            • {formatUrlForDisplay(personalInfo.linkedin)}
          </a>
        )}
        {personalInfo.github && (
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
            style={{ color: accentColor }}
          >
            • {formatUrlForDisplay(personalInfo.github)}
          </a>
        )}
        {personalInfo.website && (
          <a
            href={personalInfo.website}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
            style={{ color: accentColor }}
          >
            • {formatUrlForDisplay(personalInfo.website)}
          </a>
        )}
      </div>
    );

    if (isDual) {
      return (
        <header
          className="pb-3.5 mb-4 border-b-2 flex flex-col sm:flex-row sm:items-end justify-between gap-2"
          style={{ borderColor: accentColor }}
        >
          <div>
            <h1 className={`${size.name} font-black tracking-tight text-slate-950`}>
              <InlineEditable
                value={personalInfo.fullName}
                onSave={(val) => handlers?.onUpdatePersonalInfo('fullName', val)}
                isEditable={isEditable}
                placeholder="Full Name"
              />
            </h1>
            {personalInfo.jobTitle && (
              <p className={`${size.title} font-bold mt-0.5`} style={{ color: accentColor }}>
                <InlineEditable
                  value={personalInfo.jobTitle}
                  onSave={(val) => handlers?.onUpdatePersonalInfo('jobTitle', val)}
                  isEditable={isEditable}
                  placeholder={config.titlePlaceholder}
                />
              </p>
            )}
          </div>
          {contactLine}
        </header>
      );
    }

    if (isSerif) {
      return (
        <header className="pb-3 mb-4 border-b-2 border-slate-900 text-center">
          <h1 className={`${size.name} font-bold tracking-wide text-slate-950 uppercase`}>
            <InlineEditable
              value={personalInfo.fullName}
              onSave={(val) => handlers?.onUpdatePersonalInfo('fullName', val)}
              isEditable={isEditable}
              placeholder="Full Name"
            />
          </h1>
          {personalInfo.jobTitle && (
            <p className={`${size.title} font-semibold mt-0.5`} style={{ color: accentColor }}>
              <InlineEditable
                value={personalInfo.jobTitle}
                onSave={(val) => handlers?.onUpdatePersonalInfo('jobTitle', val)}
                isEditable={isEditable}
                placeholder={config.titlePlaceholder}
              />
            </p>
          )}
          <div className="mt-1.5">{contactLine}</div>
        </header>
      );
    }

    return (
      <header
        className={`pb-3 mb-4 ${
          isModern ? 'border-l-4 pl-3.5' : 'border-b-2'
        }`}
        style={{ borderColor: accentColor }}
      >
        <h1 className={`${size.name} font-black tracking-tight text-slate-950`}>
          <InlineEditable
            value={personalInfo.fullName}
            onSave={(val) => handlers?.onUpdatePersonalInfo('fullName', val)}
            isEditable={isEditable}
            placeholder="Full Name"
          />
        </h1>
        {personalInfo.jobTitle && (
          <p
            className={`${size.title} font-bold mt-0.5 ${isMono ? 'font-mono' : ''}`}
            style={{ color: accentColor }}
          >
            <InlineEditable
              value={personalInfo.jobTitle}
              onSave={(val) => handlers?.onUpdatePersonalInfo('jobTitle', val)}
              isEditable={isEditable}
              placeholder={config.titlePlaceholder}
            />
          </p>
        )}
        <div className="mt-1.5">{contactLine}</div>
      </header>
    );
  };

  const renderSummary = () =>
    personalInfo.summary ? (
      <section className="resume-section">
        {sectionHeading(config.summaryLabel)}
        <div
          className={`${size.body} text-slate-800 leading-relaxed ${
            isModern ? 'bg-slate-50 p-2.5 rounded border border-slate-200' : ''
          }`}
        >
          <InlineEditable
            value={personalInfo.summary}
            onSave={(val) => handlers?.onUpdatePersonalInfo('summary', val)}
            isEditable={isEditable}
            multiline
            placeholder="Write a quantified impact summary tailored to your target role..."
          />
        </div>
      </section>
    ) : null;

  const renderSkills = () =>
    skills.length > 0 ? (
      <section className="resume-section">
        {sectionHeading(config.skillsLabel)}
        {isGrid || isMono ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {skills.map((cat) => (
              <div key={cat.id} className="p-2 rounded bg-slate-50 border border-slate-200 text-xs">
                <div className={`font-bold text-slate-950 mb-1 text-[11px] ${isMono ? 'font-mono' : ''}`}>
                  <InlineEditable
                    value={cat.category}
                    onSave={(val) => handlers?.onUpdateSkillCategory(cat.id, val)}
                    isEditable={isEditable}
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`bg-white border border-slate-300 text-slate-800 px-1.5 py-0.5 rounded text-[10px] ${
                        isMono ? 'font-mono' : ''
                      }`}
                    >
                      <InlineEditable
                        value={skill}
                        onSave={(val) => handlers?.onUpdateSkill(cat.id, sIdx, val)}
                        isEditable={isEditable}
                      />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {skills.map((cat) => (
              <div key={cat.id} className={`${size.body} text-slate-800`}>
                <span className="font-bold text-slate-950">
                  <InlineEditable
                    value={cat.category}
                    onSave={(val) => handlers?.onUpdateSkillCategory(cat.id, val)}
                    isEditable={isEditable}
                  />
                  :{' '}
                </span>
                <span>
                  {cat.skills.map((skill, sIdx) => (
                    <React.Fragment key={sIdx}>
                      <InlineEditable
                        value={skill}
                        onSave={(val) => handlers?.onUpdateSkill(cat.id, sIdx, val)}
                        isEditable={isEditable}
                      />
                      {sIdx < cat.skills.length - 1 ? ', ' : ''}
                    </React.Fragment>
                  ))}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    ) : null;

  const renderExperience = () =>
    experiences.length > 0 ? (
      <section className="resume-section">
        {sectionHeading(config.experienceLabel)}
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className={isModern ? 'border-l-2 pl-3' : ''}
              style={isModern ? { borderColor: accentColor } : undefined}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                <span className={`${size.subHeader} font-bold text-slate-950`}>
                  <InlineEditable
                    value={exp.jobTitle}
                    onSave={(val) => handlers?.onUpdateExperience(exp.id, 'jobTitle', val)}
                    isEditable={isEditable}
                    placeholder="Role Title"
                  />
                </span>
                <span className={`${size.meta} text-slate-600 ${isMono ? 'font-mono' : 'font-medium'}`}>
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                <span className={`${size.meta} font-semibold text-slate-700`}>
                  <InlineEditable
                    value={exp.company}
                    onSave={(val) => handlers?.onUpdateExperience(exp.id, 'company', val)}
                    isEditable={isEditable}
                    placeholder="Company / Organization"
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
                        placeholder="Quantified achievement..."
                      />
                      {isEditable && handlers && (
                        <span className="no-print opacity-0 group-hover/bullet:opacity-100 transition-opacity ml-1 inline-flex">
                          <button
                            type="button"
                            onClick={() => handlers.onDeleteBullet(exp.id, idx)}
                            className="text-[10px] text-rose-500 hover:text-rose-700"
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
                    className="text-[10px] hover:underline"
                    style={{ color: accentColor }}
                  >
                    + Add accomplishment
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    ) : null;

  const renderProjects = () =>
    projects.length > 0 ? (
      <section className="resume-section">
        {sectionHeading(config.projectsLabel)}
        <div className="space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                <span className={`${size.subHeader} font-bold text-slate-950 flex items-center gap-1.5`}>
                  <InlineEditable
                    value={proj.title}
                    onSave={(val) => handlers?.onUpdateProject(proj.id, 'title', val)}
                    isEditable={isEditable}
                  />
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] hover:underline"
                      style={{ color: accentColor }}
                    >
                      [Link]
                    </a>
                  )}
                </span>
                {(proj.startDate || proj.endDate) && (
                  <span className={`${size.meta} text-slate-500`}>
                    {proj.startDate} {proj.endDate && `– ${proj.endDate}`}
                  </span>
                )}
              </div>
              {proj.subtitle && <p className={`${size.meta} text-slate-600 mb-0.5`}>{proj.subtitle}</p>}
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
    ) : null;

  const renderCertifications = () =>
    certifications.length > 0 ? (
      <section className="resume-section">
        {sectionHeading(config.certsLabel)}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-2 rounded bg-slate-50 border border-slate-200 flex justify-between items-center text-xs"
            >
              <div>
                <span className="font-bold text-slate-950 block">
                  <InlineEditable
                    value={cert.name}
                    onSave={(val) => handlers?.onUpdateCertification(cert.id, 'name', val)}
                    isEditable={isEditable}
                  />
                </span>
                <span className="text-[10px] text-slate-500">{cert.issuer}</span>
              </div>
              {cert.issueDate && (
                <span className="text-slate-500 text-[10.5px] font-mono">{cert.issueDate}</span>
              )}
            </div>
          ))}
        </div>
      </section>
    ) : null;

  const renderEducation = () =>
    education.length > 0 ? (
      <section className="resume-section">
        {sectionHeading('Education')}
        <div className="space-y-2">
          {education.map((edu) => (
            <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs">
              <div>
                <span className="font-bold text-slate-950">
                  <InlineEditable
                    value={edu.degree}
                    onSave={(val) => handlers?.onUpdateEducation(edu.id, 'degree', val)}
                    isEditable={isEditable}
                  />
                  {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                </span>
                <span className="text-slate-600 block text-[11px]">
                  <InlineEditable
                    value={edu.institution}
                    onSave={(val) => handlers?.onUpdateEducation(edu.id, 'institution', val)}
                    isEditable={isEditable}
                  />
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                  {edu.honors && ` • ${edu.honors}`}
                </span>
              </div>
              <span className="text-slate-500 font-mono text-[10.5px]">{edu.endDate}</span>
            </div>
          ))}
        </div>
      </section>
    ) : null;

  const renderCustom = () =>
    customSections.map((sec) => (
      <section key={sec.id} className="resume-section">
        {sectionHeading(sec.title)}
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
    ));

  return (
    <div
      className={`w-full bg-white text-slate-900 ${fontClass} ${marginClass} shadow-sm print:shadow-none print:p-0 transition-all`}
    >
      {renderHeader()}

      <div className={spacingClass}>
        {renderSummary()}
        {config.certsFirst && renderCertifications()}
        {config.educationFirst && renderEducation()}
        {renderSkills()}
        {renderExperience()}
        {renderProjects()}
        {!config.certsFirst && renderCertifications()}
        {!config.educationFirst && renderEducation()}
        {renderCustom()}
      </div>
    </div>
  );
};
