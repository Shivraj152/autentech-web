import { CaseStudy } from './types';

// Default empty: requires approved && permissionConfirmed per §5.7, §14
export const caseStudies: CaseStudy[] = [];

export function getVisibleCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.approved && cs.permissionConfirmed);
}
