/* eslint-disable @next/next/no-img-element */
'use client';

import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Monitor, MonitorSmartphone, Pause, Play, Smartphone, Sparkles } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { hostedSites } from '@/content/hosted-sites';

type View = 'both' | 'desktop' | 'mobile';

const views: { id: View; label: string; icon: typeof Monitor }[] = [
  { id: 'both', label: 'Both', icon: MonitorSmartphone },
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
];

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Portfolio: an explorer of live DataNest BD sites. Pick a project from the
 * list; its current homepage is shown in a laptop and a phone, and scrolls
 * top to bottom on hover or with the play button.
 */
export function HostedSiteShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 });
  const railY = useTransform(scrollYProgress, [0, 1], [-32, 32]);

  const [active, setActive] = useState(0);
  const [view, setView] = useState<View>('both');
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);

  const site = hostedSites[active];
  const scrolling = playing || hovering;

  const select = (i: number, focus = false) => {
    const next = (i + hostedSites.length) % hostedSites.length;
    setActive(next);
    setPlaying(false);
    const tab = tabRefs.current[next];
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    if (focus) tab?.focus();
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: hostedSites.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  };

  return (
    <section ref={sectionRef} className="hosted-site-showcase" aria-labelledby="hosted-sites-title">
      <div className="hosted-site-intro">
        <div>
          <div className="hosted-site-kicker">
            <Sparkles size={14} aria-hidden="true" /> Live project explorer
          </div>
          <h2 id="hosted-sites-title">Built, shipped, and out in the world.</h2>
          <p>
            Every site here is a live DataNest BD project on its own domain. Pick one to see its current homepage on desktop and
            mobile, then open the live site to explore it yourself.
          </p>
        </div>
        <div className="hosted-site-rail" aria-hidden="true">
          <motion.div className="hosted-site-rail__orb" style={{ y: railY }} />
          <span>{hostedSites.length} live websites</span>
          <span>Current homepages</span>
          <span>Hover to scroll each page</span>
        </div>
      </div>

      <div className="hosted-site-progress" aria-hidden="true">
        <motion.div style={{ scaleX: progress }} />
      </div>

      <div className="px-explorer" data-accent={site.accent}>
        <div className="px-list" role="tablist" aria-label="Projects" aria-orientation="vertical">
          {hostedSites.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`px-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls="px-panel"
              tabIndex={i === active ? 0 : -1}
              data-accent={s.accent}
              className="px-tab"
              onClick={() => select(i)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <span className="px-tab__index">{pad(i + 1)}</span>
              <span className="px-tab__text">
                <span className="px-tab__name">{s.name}</span>
                <span className="px-tab__category">{s.category}</span>
              </span>
              <ArrowRight className="px-tab__arrow" size={16} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="px-stage" id="px-panel" role="tabpanel" aria-labelledby={`px-tab-${site.id}`}>
          <div className="px-toolbar">
            <div className="px-segment" role="group" aria-label="Device">
              {views.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <button type="button" className="px-play" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
              {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {playing ? 'Pause' : 'Scroll the homepage'}
            </button>
          </div>

          <div
            key={site.id}
            className={`px-devices${scrolling ? ' is-scrolling' : ''}`}
            data-view={view}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <div className="px-laptop">
              <div className="px-bar" aria-hidden="true">
                <span className="hosted-site-preview__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="px-bar__url">{site.domain}</span>
              </div>
              <div className="px-screen px-screen--desktop">
                <img src={site.screenshots.desktop} alt={`${site.name} homepage on desktop`} decoding="async" />
              </div>
            </div>
            <div className="px-phone">
              <div className="px-screen px-screen--mobile">
                <img src={site.screenshots.mobile} alt={`${site.name} homepage on mobile`} decoding="async" />
              </div>
            </div>
          </div>

          <div key={`${site.id}-details`} className="px-details">
            <div>
              <div className="px-details__meta">
                <span>{site.category}</span>
                <span className="hosted-site-status hosted-site-status--live">Live · {site.status}</span>
              </div>
              <h3>{site.name}</h3>
              <p className="px-details__tagline">“{site.tagline}”</p>
              <p className="px-details__description">{site.description}</p>
            </div>
            <div className="px-details__side">
              <ul>
                {site.highlights.map((h) => (
                  <li key={h}>
                    <Check size={14} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="px-details__actions">
                <a href={site.href} target="_blank" rel="noreferrer" className="px-visit">
                  Visit {site.domain}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <div className="px-pager">
                  <button type="button" onClick={() => select(active - 1)} aria-label="Previous project">
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                  <span aria-live="polite">
                    {pad(active + 1)} / {pad(hostedSites.length)}
                  </span>
                  <button type="button" onClick={() => select(active + 1)} aria-label="Next project">
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
