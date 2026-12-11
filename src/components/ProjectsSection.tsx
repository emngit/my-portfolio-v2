'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, GitFork, Zap } from 'lucide-react';

const T = 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons';

/* Map every tech tag to an icon URL (empty string = no icon) */
const TECH_ICONS: Record<string, string> = {
  'Vue.js 3':       `${T}/vue/default.svg`,
  'FastAPI':        `${T}/fastapi/default.svg`,
  'PostgreSQL':     `${T}/postgresql/default.svg`,
  'Jira':           `${T}/jira/default.svg`,
  'GitHub Copilot': `${T}/github/default.svg`,
  'HTML5':          `${T}/html5/default.svg`,
  'CSS3':           `${T}/css/default.svg`,
  'C#':             `${T}/csharp/default.svg`,
  'Unity':          `${T}/unity/default.svg`,
  'CodeIgniter':    `${T}/codeigniter/default.svg`,
  'PHP':            `${T}/php/default.svg`,
  'AJAX':           `${T}/javascript/default.svg`,
  'MySQL':          `${T}/mysql/default.svg`,
  'Node.js':        `${T}/nodejs/default.svg`,
};

interface Project {
  name: string;
  description: string;
  tech: string[];
  status: string;
  statusColor: string;
  metric: string;
  bannerType?: 'kairos' | 'kada-tipon';
  folder: 'yellow' | 'blue' | 'orange';
  githubUrl?: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    name: 'Kairos – Operation Assistant',
    description: 'AI-powered Jira workflow platform helping IBM OTC teams manage ticket prioritization, compliance workflows, workforce analytics, and RCA / CAPA processes. (Resolve360)',
    tech: ['Vue.js 3', 'FastAPI', 'PostgreSQL', 'Jira', 'GitHub Copilot'],
    status: 'ICA',
    statusColor: 'var(--color-purple-400)',
    metric: 'AI-powered',
    bannerType: 'kairos', folder: 'yellow',
    githubUrl: 'https://github.com/emngit/Jira-Assistant',
    demoUrl: 'https://kairos-demo-xi.vercel.app/',
  },
  {
    name: 'Kada Tipon Game',
    description: 'A 2D runner where students collect coins while dodging expense obstacles — financial literacy through play.',
    tech: ['HTML5', 'CSS3', 'C#', 'Unity'],
    status: 'Academic',
    statusColor: 'var(--color-green-400)',
    metric: 'EdTech Game',
    bannerType: 'kada-tipon', folder: 'blue',
    githubUrl: 'https://github.com/emngit/Kada-Tipon-Game',
  },
  {
    name: 'SewIt – Tailor Shop Management System',
    description: 'A web-based tailoring shop management system designed to streamline operations and enhance customer experience for tailoring businesses in Naga City.',
    tech: ['CodeIgniter', 'PHP', 'AJAX', 'MySQL', 'Node.js'],
    status: 'Capstone',
    statusColor: '#ecd60e',
    metric: 'Full-stack', folder: 'orange',
    githubUrl: 'https://github.com/emngit/Capstone-Project-Sew-It',
  },
];

/* Logo banner (kairos / kada-tipon). `plate` = printed on the folder cover instead of inside the paper. */
function Banner({ type, plate = false }: { type: NonNullable<Project['bannerType']>; plate?: boolean }) {
  return (
    <div
      className={plate ? undefined : 'res-head'}
      style={{
        padding: '12px 20px',
        minHeight: plate ? 130 : 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: plate ? undefined : '1px solid var(--color-border)',
        margin: plate ? '12px 16px 0' : undefined,
        flex: plate ? 1 : undefined,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {!plate && <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />}
      {type === 'kairos' ? (
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          {/* Main App: Kairos */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <Image
              src="/Kairos.png"
              alt="Kairos App"
              width={60}
              height={60}
              style={{ height: 48, width: 'auto', objectFit: 'contain', filter: plate ? undefined : 'drop-shadow(0 4px 14px rgba(59, 130, 246, 0.55))' }}
            />
            <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: '.07em', color: plate ? 'var(--px-ink)' : '#ffffff' }}>KAIROS</span>
          </div>

          {/* Sub-system divider */}
          <span style={{ color: plate ? 'rgba(74,47,0,0.5)' : 'rgba(255,255,255,0.4)', fontSize: 16 }}>•</span>

          {/* Nested Module: Resolve360 */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(255, 107, 0, 0.15)',
              border: '1px solid rgba(255, 107, 0, 0.4)',
            }}
            title="Resolve360 module within Kairos"
          >
            <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: plate ? '#a8470a' : '#ff9040' }}>Module</span>
            <Image
              src={plate ? '/Resolve360-Logo-White-Transparent.png' : '/Resolve360-Logo-Black-Transparent.png'}
              alt="Resolve360"
              width={160}
              height={28}
              style={{ maxHeight: 26, width: 'auto', objectFit: 'contain' }}
            />
          </div>
        </div>
      ) : (
        <Image
          src="/kada-tipon-logo.png"
          alt="Kada Tipon Game"
          width={320}
          height={44}
          style={{
            position: 'relative',
            maxHeight: 44,
            width: 'auto',
            maxWidth: '90%',
            objectFit: 'contain',
            imageRendering: 'pixelated',
            filter: plate ? undefined : 'drop-shadow(0 3px 12px rgba(234, 179, 8, 0.35))',
          }}
        />
      )}
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-grid section-border-b" style={{ background: 'var(--color-background)', padding: '96px 0' }}>
      <div style={{ width: '100%', padding: '0 6.25%' }}>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--color-purple-400)', marginBottom: 12 }}>Portfolio</p>
          <h2 className="text-heading-xl-new" style={{ color: 'var(--color-text-primary)' }}>
            Featured <span className="gradient-text-purple">Projects</span>
          </h2>
        </motion.div>

        <div className="rg-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 32 }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className={`pxf pxf--${p.folder}`}
            >
              {/* Back of the folder (panel + tab) */}
              <div className="px-box pxf-back" />

              {/* Project card = the paper inside the folder */}
              <div className="px-box pxf-paper">
                <div className="pxf-paper-in">
                  {p.bannerType && <Banner type={p.bannerType} />}

                  {/* Card header */}
                  <div style={{ padding: '12px 20px 10px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface)', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                    <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.1em', color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>Project</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: p.statusColor }}>
                        <span>●</span> {p.status}
                      </div>
                    </div>
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Zap size={14} color="var(--color-purple-400)" />
                      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-purple-300)' }}>{p.metric}</span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                    <h3 className="text-body-sm-new" style={{ color: 'var(--color-text-primary)', fontWeight: 600, marginBottom: 8 }}>{p.name}</h3>
                    <p style={{ fontSize: 13, color: 'var(--color-text-faint)', lineHeight: 1.6, marginBottom: 14, flex: 1 }}>{p.description}</p>

                    {/* Tech tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                      {p.tech.map(t => {
                        const iconUrl = TECH_ICONS[t];
                        return (
                          <span key={t} className="badge-purple" style={{ fontSize: 11, padding: '3px 8px' }}>
                            {iconUrl && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={iconUrl} alt={t} width={12} height={12} style={{ objectFit: 'contain', flexShrink: 0 }} />
                            )}
                            {t}
                          </span>
                        );
                      })}
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 20, paddingTop: 12, borderTop: '1px solid var(--color-border)' }}>
                      {p.demoUrl ? (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-gray-400)', textDecoration: 'none', transition: 'color .2s' }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-purple-400)')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gray-400)')}
                        >
                          <ExternalLink size={12} /> Live Demo
                        </a>
                      ) : (
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-gray-600)', cursor: 'default' }}>
                          <ExternalLink size={12} /> Live Demo
                        </span>
                      )}

                      {p.githubUrl ? (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-gray-400)', textDecoration: 'none', marginLeft: 'auto', transition: 'color .2s' }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-purple-400)')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gray-400)')}
                        >
                          <GitFork size={12} /> GitHub
                        </a>
                      ) : (
                        <button style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-gray-400)', background: 'none', border: 'none', cursor: 'pointer', marginLeft: 'auto' }}>
                          <GitFork size={12} /> GitHub
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Front flap — the cover; swings open on hover */}
              <div className="px-box pxf-flap">
                <div className="pxf-flap-in">
                  {p.bannerType ? (
                    <Banner type={p.bannerType} plate />
                  ) : (
                    <div
                      style={{ margin: '12px 16px 0', flex: 1, minHeight: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', flexShrink: 0 }}
                    >
                      <span className="pxf-mono" style={{ position: 'relative', fontSize: 22, fontWeight: 800, color: 'var(--px-ink)' }}>
                        {p.name.split(' – ')[0]}
                      </span>
                    </div>
                  )}

                  <div style={{ padding: '12px 20px 16px', display: 'flex', flexDirection: 'column', color: 'var(--px-ink)' }}>
                    <span className="pxf-mono pxf-hint" style={{ fontSize: 11, opacity: 0.75 }}>
                      ▶ Hover to open
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
