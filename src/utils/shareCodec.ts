import LZString from 'lz-string';
import { PortfolioData } from '../types/portfolio';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';

const SHARE_PARAM = 'ocean';

export function encodePortfolioToUrl(data: PortfolioData): string {
  const json = JSON.stringify(data);
  const compressed = LZString.compressToEncodedURIComponent(json);
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.set(SHARE_PARAM, compressed);
  return url.toString();
}

export function decodePortfolioFromUrl(): { data: PortfolioData | null; isShared: boolean } {
  try {
    const url = new URL(window.location.href);
    const raw = url.searchParams.get(SHARE_PARAM);
    if (!raw) {
      return { data: null, isShared: false };
    }
    const json = LZString.decompressFromEncodedURIComponent(raw);
    if (!json) {
      return { data: null, isShared: false };
    }
    const parsed = JSON.parse(json) as Partial<PortfolioData>;
    const merged: PortfolioData = {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      socials: {
        ...DEFAULT_PORTFOLIO.socials,
        ...(parsed.socials || {}),
      },
      skills: Array.isArray(parsed.skills) && parsed.skills.length > 0 ? parsed.skills : DEFAULT_PORTFOLIO.skills,
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0 ? parsed.projects : DEFAULT_PORTFOLIO.projects,
      journey: Array.isArray(parsed.journey) && parsed.journey.length > 0 ? parsed.journey : DEFAULT_PORTFOLIO.journey,
      achievements:
        Array.isArray(parsed.achievements) && parsed.achievements.length > 0
          ? parsed.achievements
          : DEFAULT_PORTFOLIO.achievements,
      introParagraphs:
        Array.isArray(parsed.introParagraphs) && parsed.introParagraphs.length > 0
          ? parsed.introParagraphs
          : DEFAULT_PORTFOLIO.introParagraphs,
      quickFacts:
        Array.isArray(parsed.quickFacts) && parsed.quickFacts.length > 0
          ? parsed.quickFacts
          : DEFAULT_PORTFOLIO.quickFacts,
    };
    return { data: merged, isShared: true };
  } catch {
    return { data: null, isShared: false };
  }
}

export function getShareLinkLength(data: PortfolioData): number {
  return encodePortfolioToUrl(data).length;
}
