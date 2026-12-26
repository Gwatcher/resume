import React from 'react';
import { EnvironmentOutlined, GithubOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import ResumeAvatar from './ResumeAvatar';
import MdText from './MdText';
import { DEFAULT_LAYOUT } from './draft';
import type { ResumeLayout } from './draft';
import type { ResumeData, ResumeSectionKey, SectionSlot } from './types';
import './ResumeDocument.css';

interface ResumeDocumentProps {
  data: ResumeData;
  accent?: string;
  layout?: ResumeLayout;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rd-sec">
      <h2 className="rd-sec-title">{title}</h2>
      {children}
    </section>
  );
}

const SIDE_KEYS: ResumeSectionKey[] = ['skills', 'certs', 'hobbies'];

const ResumeDocument = React.forwardRef<HTMLDivElement, ResumeDocumentProps>(
  function ResumeDocument({ data, accent = '#1d39c4', layout = DEFAULT_LAYOUT }, ref) {
    const { basic, educations, works, projects, awards, skills, certs, hobbies, evaluation, customs } = data;
    const hidden = data.hiddenSections || [];

    const contacts: { icon: React.ReactNode; text: string }[] = [];
    if (basic.phone) contacts.push({ icon: <PhoneOutlined />, text: basic.phone });
    if (basic.email) contacts.push({ icon: <MailOutlined />, text: basic.email });
    if (basic.city) contacts.push({ icon: <EnvironmentOutlined />, text: basic.city });
    if (basic.github) contacts.push({ icon: <GithubOutlined />, text: basic.github });

    const intentLine = [basic.jobIntent, basic.workYears].filter(Boolean).join(' · ');
    const visibleSkills = skills.map((s) => s.trim()).filter(Boolean);
    const hobbyList = hobbies.map((s) => s.trim()).filter(Boolean);

    const renderSection = (key: ResumeSectionKey): React.ReactNode => {
      switch (key) {
        case 'education': {
          if (hidden.includes('education') || educations.length === 0) return null;
          return (
            <Section title="教育经历">
              {educations.map((edu) => (
                <div className="rd-entry" key={edu.id}>
                  <div className="rd-entry-head">
                    <span className="rd-entry-main">{edu.school || '—'}</span>
                    {edu.tags && edu.tags.length > 0 && (
                      <span className="rd-tags">
                        {edu.tags.map((t, i) => (
                          <span className="rd-tag" key={i}>
                            {t}
                          </span>
                        ))}
                      </span>
                    )}
                    {edu.major && (
                      <span className="rd-entry-sub">{[edu.major, edu.degree].filter(Boolean).join(' · ')}</span>
                    )}
                    {edu.period && <span className="rd-entry-time">{edu.period}</span>}
                  </div>
                  {edu.desc && (
                    <div className="rd-entry-desc">
                      <MdText text={edu.desc} />
                    </div>
                  )}
                </div>
              ))}
            </Section>
          );
        }
        case 'work': {
          if (hidden.includes('work') || works.length === 0) return null;
          return (
            <Section title="工作经历">
              {works.map((w) => {
                const sub = [w.position, w.location].filter(Boolean).join(' · ');
                return (
                  <div className="rd-entry" key={w.id}>
                    <div className="rd-entry-head">
                      <span className="rd-entry-main">{w.company || '—'}</span>
                      {sub && <span className="rd-entry-sub">{sub}</span>}
                      {w.period && <span className="rd-entry-time">{w.period}</span>}
                    </div>
                    <MdText text={w.detail} />
                  </div>
                );
              })}
            </Section>
          );
        }
        case 'project': {
          if (hidden.includes('project') || projects.length === 0) return null;
          return (
            <Section title="项目经历">
              {projects.map((p) => (
                <div className="rd-entry" key={p.id}>
                  <div className="rd-entry-head">
                    <span className="rd-entry-main">{p.name || '—'}</span>
                    {p.role && <span className="rd-entry-sub">{p.role}</span>}
                    {p.period && <span className="rd-entry-time">{p.period}</span>}
                  </div>
                  {p.link && (
                    <div className="rd-entry-desc">
                      <MdText text={p.link} />
                    </div>
                  )}
                  <MdText text={p.detail} />
                </div>
              ))}
            </Section>
          );
        }
        case 'awards': {
          if (hidden.includes('awards') || !awards.trim()) return null;
          return (
            <Section title="荣誉奖项">
              <MdText text={awards} />
            </Section>
          );
        }
        case 'skills': {
          if (hidden.includes('skills') || visibleSkills.length === 0) return null;
          return (
            <Section title="技能特长">
              <div className="rd-skills">
                {visibleSkills.map((s, i) => (
                  <span className="rd-skill" key={i}>
                    {s}
                  </span>
                ))}
              </div>
            </Section>
          );
        }
        case 'certs': {
          if (hidden.includes('certs') || !certs.trim()) return null;
          return (
            <Section title="资格证书">
              <MdText text={certs} />
            </Section>
          );
        }
        case 'hobbies': {
          if (hidden.includes('hobbies') || hobbyList.length === 0) return null;
          return (
            <Section title="兴趣爱好">
              <div className="rd-skills">
                {hobbyList.map((s, i) => (
                  <span className="rd-skill" key={i}>
                    {s}
                  </span>
                ))}
              </div>
            </Section>
          );
        }
        case 'evaluation': {
          if (hidden.includes('evaluation') || !evaluation.trim()) return null;
          return (
            <Section title="自我评价">
              <MdText text={evaluation} />
            </Section>
          );
        }
        default:
          return null;
      }
    };

    const renderSlot = (slot: SectionSlot): React.ReactNode => {
      if (slot.startsWith('custom:')) {
        const c = customs.find((x) => x.id === slot.slice(7));
        if (!c || !c.content.trim()) return null;
        return (
          <Section title={c.title.trim() || '自定义'}>
            <MdText text={c.content} />
          </Section>
        );
      }
      return renderSection(slot as ResumeSectionKey);
    };

    const cls = [
      'resume-sheet',
      `lv-${layout.theme}`,
      `lh-${layout.header}`,
      `hs-${layout.avatarShape}`,
      `sa-${layout.avatarSide}`,
      layout.headerLine ? 'lh-line' : '',
      `lt-${layout.titleStyle}`,
      `ld-${layout.density}`,
    ]
      .filter(Boolean)
      .join(' ');

    const sheetStyle = { '--rd-accent': accent } as React.CSSProperties;

    if (layout.theme === 'sidebar') {
      const sideSlots = data.sectionOrder.filter((s) => SIDE_KEYS.includes(s as ResumeSectionKey));
      const mainSlots = data.sectionOrder.filter((s) => !SIDE_KEYS.includes(s as ResumeSectionKey));
      return (
        <div ref={ref} className={cls} style={sheetStyle}>
          <aside className="rd-side">
            <div className="rd-side-head">
              <ResumeAvatar className="rd-avatar" seed={basic.avatarSeed} url={basic.avatarUrl} size={72} />
              <h1 className="rd-name">{basic.name || '你的姓名'}</h1>
              {intentLine && <p className="rd-intent">{intentLine}</p>}
            </div>
            {contacts.length > 0 && (
              <div className="rd-side-contact">
                {contacts.map((c, i) => (
                  <span className="rd-contact-item" key={i}>
                    {c.icon}
                    {c.text}
                  </span>
                ))}
              </div>
            )}
            {sideSlots.map(renderSlot)}
          </aside>
          <main className="rd-main">{mainSlots.map(renderSlot)}</main>
        </div>
      );
    }

    return (
      <div ref={ref} className={cls} style={sheetStyle}>
        <header className="rd-head">
          <ResumeAvatar className="rd-avatar" seed={basic.avatarSeed} url={basic.avatarUrl} size={78} />
          <div className="rd-head-info">
            <h1 className="rd-name">{basic.name || '你的姓名'}</h1>
            {intentLine && <p className="rd-intent">{intentLine}</p>}
            {contacts.length > 0 && (
              <div className="rd-contact">
                {contacts.map((c, i) => (
                  <span className="rd-contact-item" key={i}>
                    {c.icon}
                    {c.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>
        {data.sectionOrder.map(renderSlot)}
      </div>
    );
  }
);

export default ResumeDocument;
