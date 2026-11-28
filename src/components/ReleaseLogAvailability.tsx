import { useEffect, useState } from 'react';
import { resolveReleaseLogVersion } from '../content/release-log-version';

export function ReleaseLogAvailability() {
  const [version, setVersion] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    void resolveReleaseLogVersion(controller.signal).then((resolved) => {
      if (!controller.signal.aborted) setVersion(resolved);
      window.clearTimeout(timeout);
    });
    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <section aria-labelledby="get-cli-heading">
      <h2 id="get-cli-heading">Get the container</h2>
      <p>
        See the upstream workflow for how the Linux/amd64 image is published and check GHCR for
        available versions.
      </p>
      <a
        className="btn secondary"
        href="https://github.com/lhajoosten/rolling-release/blob/main/docs/container-release.md"
        target="_blank"
        rel="noreferrer"
      >
        Read the container publication guide <span aria-hidden="true">↗</span>
      </a>
      <p aria-live="polite" aria-atomic="true">
        {version ? (
          <>
            Latest stable tag:{' '}
            <a href={`https://github.com/lhajoosten/rolling-release/tree/${version}`}>{version}</a>.
            Container publication is a separate step.
          </>
        ) : (
          <a href="https://github.com/lhajoosten/rolling-release/tags">
            Browse version tags on GitHub
          </a>
        )}
      </p>
    </section>
  );
}
