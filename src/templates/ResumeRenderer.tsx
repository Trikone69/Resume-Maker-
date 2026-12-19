import React from 'react';
import { ResumeData, ResumeUpdateHandlers } from '../types/resume';
import { ATSClassic } from './ATSClassic';
import { ModernClean } from './ModernClean';
import { Executive } from './Executive';
import { TechnicalGrid } from './TechnicalGrid';
import { ElegantCompact } from './ElegantCompact';
import { FinanceCorporate } from './FinanceCorporate';
import { CreativeMinimal } from './CreativeMinimal';
import { MedicalClinical } from './MedicalClinical';
import { LegalConsulting } from './LegalConsulting';
import { NordicClean } from './NordicClean';
import { IvyLeagueAcademic } from './IvyLeagueAcademic';
import { TechLeadArchitect } from './TechLeadArchitect';
import { StartupFounder } from './StartupFounder';
import { ModernSidebarATS } from './ModernSidebarATS';
import { MinimalistBold } from './MinimalistBold';
import { FederalUSAJOBS } from './FederalUSAJOBS';
import { CybersecurityInfosec } from './CybersecurityInfosec';
import { DataAIScientist } from './DataAIScientist';
import { EntryInternship } from './EntryInternship';
import { ExecutiveBoard } from './ExecutiveBoard';
import { IndustryTemplate } from './IndustryTemplate';
import { TEMPLATE_CATALOG } from '../data/templateCatalog';

interface Props {
  data: ResumeData;
  scale?: number;
  handlers?: ResumeUpdateHandlers;
  isEditable?: boolean;
}

export const ResumeRenderer: React.FC<Props> = ({ data, scale = 1, handlers, isEditable = true }) => {
  const { template, paperSize } = data.customization;

  const renderTemplate = () => {
    switch (template) {
      case 'federal-usajobs':
        return <FederalUSAJOBS data={data} handlers={handlers} isEditable={isEditable} />;
      case 'cybersecurity-infosec':
        return <CybersecurityInfosec data={data} handlers={handlers} isEditable={isEditable} />;
      case 'data-ai-scientist':
        return <DataAIScientist data={data} handlers={handlers} isEditable={isEditable} />;
      case 'entry-internship':
        return <EntryInternship data={data} handlers={handlers} isEditable={isEditable} />;
      case 'executive-board':
        return <ExecutiveBoard data={data} handlers={handlers} isEditable={isEditable} />;
      case 'ivy-league':
        return <IvyLeagueAcademic data={data} handlers={handlers} isEditable={isEditable} />;
      case 'tech-lead':
        return <TechLeadArchitect data={data} handlers={handlers} isEditable={isEditable} />;
      case 'startup-founder':
        return <StartupFounder data={data} handlers={handlers} isEditable={isEditable} />;
      case 'modern-sidebar':
        return <ModernSidebarATS data={data} handlers={handlers} isEditable={isEditable} />;
      case 'minimalist-bold':
        return <MinimalistBold data={data} handlers={handlers} isEditable={isEditable} />;
      case 'finance-corporate':
        return <FinanceCorporate data={data} handlers={handlers} isEditable={isEditable} />;
      case 'creative-minimal':
        return <CreativeMinimal data={data} handlers={handlers} isEditable={isEditable} />;
      case 'medical-clinical':
        return <MedicalClinical data={data} handlers={handlers} isEditable={isEditable} />;
      case 'legal-consulting':
        return <LegalConsulting data={data} handlers={handlers} isEditable={isEditable} />;
      case 'nordic-clean':
        return <NordicClean data={data} handlers={handlers} isEditable={isEditable} />;
      case 'modern-clean':
        return <ModernClean data={data} />;
      case 'executive':
        return <Executive data={data} />;
      case 'technical-grid':
        return <TechnicalGrid data={data} />;
      case 'elegant-compact':
        return <ElegantCompact data={data} />;
      case 'ats-classic':
        return <ATSClassic data={data} handlers={handlers} isEditable={isEditable} />;
      default: {
        const catalogEntry = TEMPLATE_CATALOG.find((t) => t.id === template);
        if (catalogEntry?.variantConfig) {
          return (
            <IndustryTemplate
              data={data}
              config={catalogEntry.variantConfig}
              handlers={handlers}
              isEditable={isEditable}
            />
          );
        }
        return <ATSClassic data={data} handlers={handlers} isEditable={isEditable} />;
      }
    }
  };

  const isLetter = paperSize === 'letter';
  const widthPx = isLetter ? 816 : 794;
  const minHeightPx = isLetter ? 1056 : 1123;

  return (
    <div className="flex justify-center items-start print:block print:w-full print:m-0 print:p-0 print:border-none print:bg-white">
      <div 
        id="resume-document"
        style={{
          width: `${widthPx}px`,
          minHeight: `${minHeightPx}px`,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: 'top center',
        }}
        className="bg-white text-slate-900 shadow-2xl rounded-sm print:shadow-none print:rounded-none print:w-full print:transform-none print:min-h-0 print:m-0 print:p-0 print:border-none print:border-0 print:outline-none print:bg-white overflow-hidden"
      >
        {renderTemplate()}
      </div>
    </div>
  );
};
