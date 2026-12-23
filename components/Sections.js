import { html, certs } from '@/data/content';

export default function Sections({ only }) {
  return (<section>
    <div dangerouslySetInnerHTML={{ __html: html[only] }} />
    {only === 'certifications' && certs.map((c) => (
      <article key={c.t}>
        <h3><a href={c.f.startsWith('http') ? c.f : `/${c.f}`} target="_blank" rel="noopener">{c.t}</a></h3>
        <p>{c.by} · {c.d}{c.score ? ` · ${c.score}` : ''}</p>
        <p>{c.chips.join(' · ')}</p>
        {c.v && <a href={c.v} target="_blank" rel="noopener">Verify ↗</a>}
      </article>
    ))}
  </section>);
}
