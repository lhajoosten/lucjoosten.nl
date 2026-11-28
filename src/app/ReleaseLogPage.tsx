import { releaseLog } from '../content/release-log';
import { projectCatalog } from '../content/projects';
import { CaseStudyLayout } from './CaseStudyLayout';
import { ReleaseLogAvailability } from '../components/ReleaseLogAvailability';

export function ReleaseLogPage() {
  const project = projectCatalog['release-log'];
  return (
    <CaseStudyLayout
      project={project}
      heading={
        <>
          {project.title}
          <span className="accent">.</span>
        </>
      }
      introduction={
        <>
          <p className="case-subtitle">{releaseLog.subtitle}</p>
          <p>{releaseLog.introduction}</p>
        </>
      }
      sections={releaseLog.sections}
      firstSection={{ id: 'get-cli-heading', title: 'Get the container' }}
    >
      <ReleaseLogAvailability />
      {releaseLog.sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
          <h2 id={`${section.id}-heading`}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <section className="case-source" aria-labelledby="source-heading">
        <h2 id="source-heading">Source & review</h2>
        <p>
          The public README was reviewed on{' '}
          <time dateTime={releaseLog.source.reviewed}>28 November 2026</time>. The release cycle
          described here reflects that revision. The stable tag above comes from a live GitHub
          lookup.
        </p>
        <a className="small-link" href={releaseLog.source.url} target="_blank" rel="noreferrer">
          Read the reviewed README <span aria-hidden="true">↗</span>
        </a>
        <p>
          <a
            className="small-link"
            href="https://github.com/lhajoosten/rolling-release/blob/d70290ca4e10df8cca979df19303085f1bfce918/docs/consumer-setup.md"
          >
            Read the reviewed consumer setup guide
          </a>
        </p>
        <p className="mono muted source-revision">Revision {releaseLog.source.revision}</p>
        <a className="btn secondary" href={project.repository.url} target="_blank" rel="noreferrer">
          View repository <span aria-hidden="true">↗</span>
        </a>
      </section>
    </CaseStudyLayout>
  );
}
