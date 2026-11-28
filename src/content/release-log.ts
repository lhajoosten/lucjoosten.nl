export const releaseLog = {
  title: 'Rolling Release',
  subtitle: 'From merged changes to a reviewed release.',
  introduction:
    'A GitHub Actions release bot for repositories that ship a single stable version from main. Maintainers approve the next version by merging its release PR.',
  source: {
    url: 'https://github.com/lhajoosten/rolling-release/blob/d70290ca4e10df8cca979df19303085f1bfce918/README.md',
    revision: 'd70290ca4e10df8cca979df19303085f1bfce918',
    reviewed: '2026-11-28',
  },
  sections: [
    {
      id: 'problem',
      title: 'Keep normal merges and release approval separate',
      paragraphs: [
        'Ordinary PRs can merge throughout a release cycle. Rolling Release collects the changes since the last stable tag in one accumulating release PR. Reviewers can see the next version, changelog, manifest edits and lockfile changes together.',
      ],
    },
    {
      id: 'approach',
      title: 'Capture the inputs used to build the proposal',
      paragraphs: [
        'Git ancestry defines the change range. GitHub PR identities connect commits to their reviewed changes, including squash merges and supported stacked PRs. A missing or ambiguous association identifies the commit that blocks the proposal.',
        'The release PR stores a review record with the source commit, captured titles and required actions, and digests of generated files. A later edit to an ordinary PR description leaves the captured inputs available for verifying and reproducing the reviewed notes.',
      ],
    },
    {
      id: 'release-cycle',
      title: 'A release PR, then an exact version tag',
      paragraphs: [
        'The first releasable change opens the proposal, and later merges refresh it. Supported npm, pnpm and Bun projects, static Python projects using Poetry or uv, and Cargo projects can have their version files synchronized. Existing changelog sections keep their original bytes.',
        'After a maintainer merges the release PR, the workflow verifies the reviewed files and tags that exact landing commit. Rolling Release uses this flow to publish a versioned GHCR image and a GitHub Release with the reviewed notes. A retry checks existing outputs and completes missing work even after main advances.',
      ],
    },
    {
      id: 'capabilities',
      title: 'Preview the next release or rebuild historical notes',
      paragraphs: [
        'A manual dispatch can preview the next proposal without writing to GitHub. A separate backfill workflow can propose an updated changelog using historical stable tags and the PR metadata still available for them. It reports gaps in that evidence.',
      ],
    },
    {
      id: 'availability',
      title: 'Source tags and container publication',
      paragraphs: [
        'The public repository exposes stable source tags. For Rolling Release itself, the documented publication flow promotes a Linux/amd64 container for the verified release landing. The source tag and container publication are separate steps, so check the upstream package for the image version before using it.',
      ],
    },
    {
      id: 'ai-boundary',
      title: 'How changelog text is generated',
      paragraphs: [
        'Conventional PR titles provide the change descriptions and determine the version bump. The largest bump in the batch wins. A documentation-only change can wait for the next releasable batch, and a maintainer can add a required-action line to record a migration step.',
        'The renderer groups the captured text and links it back to its source PRs. This makes the documented release cycle deterministic and independent of a model or AI credentials.',
      ],
    },
    {
      id: 'limitations',
      title: 'Where the release model fits',
      paragraphs: [
        'The workflow is designed around one shared stable release series. It is a fit for packages and workspace members that move together. Consumers can preview the first release from an agreed starting commit or adopt an existing stable tag.',
        'The proposal records the provider revision that generated it. Verification and publication replay the reviewed proposal using that revision. Consumers can also record that a release should ship as a Git tag and GitHub Release without an image. Source-project tests were not executed for this case study.',
      ],
    },
  ],
} as const;
