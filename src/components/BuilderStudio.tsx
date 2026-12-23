import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
  MailOpen,
  Layers,
  Briefcase,
  Anchor,
  Share2,
} from 'lucide-react';
import { PortfolioData, SkillCategory } from '../types/portfolio';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import { encodePortfolioToUrl } from '../utils/shareCodec';

interface BuilderStudioProps {
  initialData: PortfolioData;
  onApplyAndPreview: (data: PortfolioData, shareUrl: string) => void;
  onBack: () => void;
  onResetToOriginal: () => void;
  isViewingCustom: boolean;
  defaultOwnerName: string;
}

type TabKey = 'identity' | 'letter' | 'skills' | 'projects' | 'journey' | 'socials';

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'identity', label: 'Identity', icon: User },
  { key: 'letter', label: 'Bottle Letter', icon: MailOpen },
  { key: 'skills', label: 'Skill Bubbles', icon: Layers },
  { key: 'projects', label: 'Projects', icon: Briefcase },
  { key: 'journey', label: 'Journey', icon: Anchor },
  { key: 'socials', label: 'Seabed Links', icon: Share2 },
];

const OUTFIT_SWATCHES: { id: PortfolioData['characterPreset']; label: string; color: string }[] = [
  { id: 'coral', label: 'Coral Sunset', color: '#fb7185' },
  { id: 'teal', label: 'Seafoam Teal', color: '#2dd4bf' },
  { id: 'sunset', label: 'Amber Dawn', color: '#fb923c' },
  { id: 'indigo', label: 'Twilight Indigo', color: '#818cf8' },
];

const SKILL_CATS: SkillCategory[] = ['Frontend', '3D & Motion', 'Design', 'Backend', 'Tools'];

export const BuilderStudio: React.FC<BuilderStudioProps> = ({
  initialData,
  onApplyAndPreview,
  onBack,
  onResetToOriginal,
  isViewingCustom,
  defaultOwnerName,
}) => {
  const [draft, setDraft] = useState<PortfolioData>(() => structuredClone(initialData));
  const [tab, setTab] = useState<TabKey>('identity');
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => encodePortfolioToUrl(draft), [draft]);

  const updateField = <K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.prompt('Copy your shareable ocean portfolio link:', shareUrl);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draft.displayFirstName.toLowerCase().replace(/\s+/g, '-') || 'ocean'}-portfolio.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputCls =
    'w-full rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 transition';
  const labelCls = 'block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-cyan-200/85 mb-1.5';

  return (
    <div className="relative min-h-screen w-full text-slate-100 pb-24">
      {/* Sticky Studio Header */}
      <header className="sticky top-0 z-40 border-b border-white/12 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-300/50 hover:text-white transition"
              aria-label="Back to showcase portfolio"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="h-3 w-3" />
                <span>Version 2 · Ocean Portfolio Builder</span>
              </div>
              <h1 className="font-display text-lg sm:text-xl font-semibold text-white">
                Create Your Own Shareable Deep-Dive
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isViewingCustom && (
              <button
                type="button"
                onClick={onResetToOriginal}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-100 hover:bg-amber-400/28 transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {defaultOwnerName}&apos;s Portfolio
              </button>
            )}
            <button
              type="button"
              onClick={() => setDraft(structuredClone(DEFAULT_PORTFOLIO))}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/12 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sample
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/12 transition"
            >
              <Download className="h-3.5 w-3.5" />
              JSON
            </button>
            <button
              type="button"
              onClick={() => onApplyAndPreview(draft, shareUrl)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 px-5 py-2 text-xs font-semibold text-slate-950 shadow-lg hover:scale-[1.02] transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Launch My Ocean
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-6 px-4 pt-6 sm:px-6">
        {/* Left: Form Editor */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition border ${
                    active
                      ? 'border-cyan-300/65 bg-cyan-400/20 text-white'
                      : 'border-white/12 bg-slate-950/45 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="deep-glass rounded-3xl p-6 sm:p-7 space-y-5"
          >
            {tab === 'identity' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Full Name</label>
                    <input
                      className={inputCls}
                      value={draft.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateField('name', val);
                        updateField('displayFirstName', val.split(' ')[0] || 'You');
                      }}
                      placeholder="e.g. Aarav Mehta"
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Location</label>
                    <input
                      className={inputCls}
                      value={draft.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="City · Remote"
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Role / Title</label>
                  <input
                    className={inputCls}
                    value={draft.role}
                    onChange={(e) => updateField('role', e.target.value)}
                    placeholder="Creative Developer & Designer"
                  />
                </div>
                <div>
                  <label className={labelCls}>Dolphin Greeting Bubble (floating above the cove)</label>
                  <input
                    className={inputCls}
                    value={draft.greetingBubble}
                    onChange={(e) => updateField('greetingBubble', e.target.value)}
                    placeholder="Hi! Follow the dolphin dive into my world..."
                  />
                </div>
                <div>
                  <label className={labelCls}>Horizon Tagline (revealed after splash)</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={draft.tagline}
                    onChange={(e) => updateField('tagline', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Dolphin Palette</label>
                  <div className="flex flex-wrap gap-2.5">
                    {OUTFIT_SWATCHES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => updateField('characterPreset', s.id)}
                        className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                          draft.characterPreset === s.id
                            ? 'border-white bg-white/15 text-white'
                            : 'border-white/15 bg-slate-950/50 text-slate-300 hover:border-white/40'
                        }`}
                      >
                        <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: s.color }} />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === 'letter' && (
              <>
                <div>
                  <label className={labelCls}>Torn-Paper Letter Heading</label>
                  <input
                    className={inputCls}
                    value={draft.introHeading}
                    onChange={(e) => updateField('introHeading', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Introduction Paragraphs (blank line separates paragraphs)</label>
                  <textarea
                    rows={7}
                    className={inputCls}
                    value={draft.introParagraphs.join('\n\n')}
                    onChange={(e) =>
                      updateField(
                        'introParagraphs',
                        e.target.value
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean)
                      )
                    }
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Letter Sign-Off</label>
                    <input
                      className={inputCls}
                      value={draft.letterSignoff}
                      onChange={(e) => updateField('letterSignoff', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Availability Line</label>
                    <input
                      className={inputCls}
                      value={draft.availability}
                      onChange={(e) => updateField('availability', e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Abyssal Philosophy Quote</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={draft.philosophyQuote}
                    onChange={(e) => updateField('philosophyQuote', e.target.value)}
                  />
                </div>
              </>
            )}

            {tab === 'skills' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-300">Each skill floats inside its own interactive bubble in Layer 02.</p>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('skills', [
                        ...draft.skills,
                        {
                          id: `s-${Date.now()}`,
                          name: 'New Skill',
                          category: 'Frontend',
                          level: 85,
                          note: 'Describe how you apply this skill.',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/25"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Bubble
                  </button>
                </div>
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {draft.skills.map((skill, idx) => (
                    <div key={skill.id} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                        <input
                          className={`${inputCls} sm:col-span-5`}
                          value={skill.name}
                          onChange={(e) => {
                            const next = [...draft.skills];
                            next[idx] = { ...skill, name: e.target.value };
                            updateField('skills', next);
                          }}
                        />
                        <select
                          className={`${inputCls} sm:col-span-4`}
                          value={skill.category}
                          onChange={(e) => {
                            const next = [...draft.skills];
                            next[idx] = { ...skill, category: e.target.value as SkillCategory };
                            updateField('skills', next);
                          }}
                        >
                          {SKILL_CATS.map((c) => (
                            <option key={c} value={c} className="bg-slate-900">
                              {c}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          min={20}
                          max={100}
                          className={`${inputCls} sm:col-span-2`}
                          value={skill.level}
                          onChange={(e) => {
                            const next = [...draft.skills];
                            next[idx] = { ...skill, level: Math.max(20, Math.min(100, Number(e.target.value) || 50)) };
                            updateField('skills', next);
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => updateField('skills', draft.skills.filter((_, i) => i !== idx))}
                          className="sm:col-span-1 flex h-9 w-9 items-center justify-center rounded-xl border border-rose-400/25 text-rose-300 hover:bg-rose-500/20"
                          aria-label="Remove skill"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        className={inputCls}
                        value={skill.note}
                        onChange={(e) => {
                          const next = [...draft.skills];
                          next[idx] = { ...skill, note: e.target.value };
                          updateField('skills', next);
                        }}
                        placeholder="Short description shown when bubble is popped"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'projects' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-300">Shown as sunken pressure-glass capsules in the Twilight Zone.</p>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('projects', [
                        ...draft.projects,
                        {
                          id: `p-${Date.now()}`,
                          title: 'Untitled Project',
                          subtitle: 'One-line project hook',
                          year: String(new Date().getFullYear()),
                          role: 'Creator',
                          description: 'Share what you built and why it matters.',
                          impact: 'Key outcome or metric',
                          tags: ['React', 'TypeScript'],
                          liveUrl: '',
                          repoUrl: '',
                          accent: '#38bdf8',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/25"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Project
                  </button>
                </div>
                <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                  {draft.projects.map((p, idx) => (
                    <div key={p.id} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-cyan-300">
                          Project 0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateField('projects', draft.projects.filter((_, i) => i !== idx))}
                          className="inline-flex items-center gap-1 text-[11px] text-rose-300 hover:text-rose-200"
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          className={`${inputCls} sm:col-span-2`}
                          value={p.title}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = { ...p, title: e.target.value };
                            updateField('projects', next);
                          }}
                          placeholder="Project Title"
                        />
                        <input
                          className={inputCls}
                          value={p.year}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = { ...p, year: e.target.value };
                            updateField('projects', next);
                          }}
                          placeholder="Year"
                        />
                      </div>
                      <input
                        className={inputCls}
                        value={p.subtitle}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...p, subtitle: e.target.value };
                          updateField('projects', next);
                        }}
                        placeholder="Subtitle"
                      />
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={p.description}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...p, description: e.target.value };
                          updateField('projects', next);
                        }}
                        placeholder="Project description"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          className={inputCls}
                          value={p.tags.join(', ')}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = {
                              ...p,
                              tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                            };
                            updateField('projects', next);
                          }}
                          placeholder="Tags (comma separated)"
                        />
                        <input
                          className={inputCls}
                          value={p.impact}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = { ...p, impact: e.target.value };
                            updateField('projects', next);
                          }}
                          placeholder="Impact metric"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'journey' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-300">Experience milestones along the Midnight Zone deep cable.</p>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('journey', [
                        ...draft.journey,
                        {
                          id: `j-${Date.now()}`,
                          period: '2026',
                          role: 'Role Title',
                          organization: 'Company / School',
                          location: 'Location',
                          summary: 'What you built or learned during this chapter.',
                          highlight: 'Key win',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/25"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Milestone
                  </button>
                </div>
                <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                  {draft.journey.map((j, idx) => (
                    <div key={j.id} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 space-y-2.5">
                      <div className="flex justify-between">
                        <span className="font-mono-tech text-[10px] uppercase text-sky-300">Milestone 0{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => updateField('journey', draft.journey.filter((_, i) => i !== idx))}
                          className="text-[11px] text-rose-300 hover:text-rose-200"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          className={inputCls}
                          value={j.role}
                          onChange={(e) => {
                            const next = [...draft.journey];
                            next[idx] = { ...j, role: e.target.value };
                            updateField('journey', next);
                          }}
                          placeholder="Role"
                        />
                        <input
                          className={inputCls}
                          value={j.period}
                          onChange={(e) => {
                            const next = [...draft.journey];
                            next[idx] = { ...j, period: e.target.value };
                            updateField('journey', next);
                          }}
                          placeholder="2024 – 2026"
                        />
                      </div>
                      <input
                        className={inputCls}
                        value={j.organization}
                        onChange={(e) => {
                          const next = [...draft.journey];
                          next[idx] = { ...j, organization: e.target.value };
                          updateField('journey', next);
                        }}
                        placeholder="Organization"
                      />
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={j.summary}
                        onChange={(e) => {
                          const next = [...draft.journey];
                          next[idx] = { ...j, summary: e.target.value };
                          updateField('journey', next);
                        }}
                        placeholder="Summary"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'socials' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">
                  These become glowing beacon stones anchored on the ocean seabed at 16,500 ft.
                </p>
                <div>
                  <label className={labelCls}>LinkedIn URL</label>
                  <input
                    className={inputCls}
                    value={draft.socials.linkedin}
                    onChange={(e) => updateField('socials', { ...draft.socials, linkedin: e.target.value })}
                    placeholder="https://linkedin.com/in/your-handle"
                  />
                </div>
                <div>
                  <label className={labelCls}>GitHub URL</label>
                  <input
                    className={inputCls}
                    value={draft.socials.github}
                    onChange={(e) => updateField('socials', { ...draft.socials, github: e.target.value })}
                    placeholder="https://github.com/your-handle"
                  />
                </div>
                <div>
                  <label className={labelCls}>Instagram URL</label>
                  <input
                    className={inputCls}
                    value={draft.socials.instagram}
                    onChange={(e) => updateField('socials', { ...draft.socials, instagram: e.target.value })}
                    placeholder="https://instagram.com/your-handle"
                  />
                </div>
                <div>
                  <label className={labelCls}>Email Address</label>
                  <input
                    className={inputCls}
                    value={draft.socials.email}
                    onChange={(e) => updateField('socials', { ...draft.socials, email: e.target.value })}
                    placeholder="you@domain.com"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Right: Live Summary & Shareable Link Generator */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          {/* Shareable Link Box */}
          <div className="deep-glass rounded-3xl p-6 border border-cyan-300/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyan-200">
                <Share2 className="h-3.5 w-3.5" />
                Instant Shareable Link
              </span>
              <span className="rounded-full bg-emerald-400/15 border border-emerald-300/30 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-200">
                100% Client-Side
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your entire custom ocean portfolio is compressed directly into this link — send it to recruiters, friends, or judges with zero database or signup.
            </p>
            <div className="rounded-xl border border-white/15 bg-slate-950/70 p-3 font-mono-tech text-[11px] text-cyan-100 break-all max-h-24 overflow-y-auto">
              {shareUrl}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-cyan-50 transition"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied Link!' : 'Copy Share Link'}
              </button>
              <button
                type="button"
                onClick={() => onApplyAndPreview(draft, shareUrl)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/45 bg-cyan-400/18 px-4 py-2.5 text-xs font-semibold text-white hover:bg-cyan-400/30 transition"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Live Ocean
              </button>
            </div>
          </div>

          {/* Live Mini-Preview Card */}
          <div className="deep-glass rounded-3xl p-6 space-y-5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Live Snapshot Preview
            </div>

            <div className="rounded-2xl p-4 border border-white/12 bg-gradient-to-br from-sky-900/50 via-cyan-950/40 to-slate-950/80">
              <div className="inline-block rounded-2xl rounded-bl-sm bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow">
                “{draft.greetingBubble}”
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">{draft.name || 'Your Name'}</h3>
              <p className="text-xs text-cyan-200 mt-0.5">{draft.role}</p>
              <p className="text-xs text-slate-300 mt-2 line-clamp-2">{draft.tagline}</p>
            </div>

            {/* Sample bubble cluster */}
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-teal-200 mb-2">
                Skill Bubbles ({draft.skills.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {draft.skills.slice(0, 7).map((s) => (
                  <span
                    key={s.id}
                    className="rounded-full border border-cyan-200/35 bg-cyan-400/12 px-3 py-1 text-[11px] font-medium text-cyan-50"
                  >
                    {s.name}
                  </span>
                ))}
                {draft.skills.length > 7 && (
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-slate-400">
                    +{draft.skills.length - 7} more
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
              <div>
                <div className="font-display text-xl font-semibold text-white">{draft.skills.length}</div>
                <div className="font-mono-tech text-[9.5px] uppercase text-slate-400">Bubbles</div>
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-white">{draft.projects.length}</div>
                <div className="font-mono-tech text-[9.5px] uppercase text-slate-400">Capsules</div>
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-white">{draft.journey.length}</div>
                <div className="font-mono-tech text-[9.5px] uppercase text-slate-400">Milestones</div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};
