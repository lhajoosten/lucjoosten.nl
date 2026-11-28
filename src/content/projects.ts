export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  status: string;
  tags: readonly string[];
  diagram: 'release' | 'lint' | 'review' | 'workbench' | 'terminal' | 'cluster' | 'portfolio';
  repository: { visibility: 'public'; url: string } | { visibility: 'private' };
};

// Reviewed summaries shared by the homepage and projects index.
export const projectCatalog = {
  'release-log': {
    slug: 'release-log',
    title: 'Rolling Release',
    category: 'Developer tooling',
    summary: 'A GitHub Actions bot that turns merged PRs into one reviewed release proposal.',
    detail:
      'Rolling Release refreshes a single release PR with the next version, changelog, and package updates. Merging that PR approves tagging and publication from the exact release commit.',
    status: 'Public · GitHub Actions release bot',
    tags: ['TypeScript', 'GitHub', 'Developer tooling'],
    diagram: 'release',
    repository: { visibility: 'public', url: 'https://github.com/lhajoosten/rolling-release' },
  },
  'lint-action': {
    slug: 'lint-action',
    title: 'Lint Gate',
    category: 'Developer tooling',
    summary:
      'A Rust CLI and GitHub Action for measuring source complexity and catching regressions in review.',
    detail:
      'Lint Gate scores complexity across four languages, adds optional source checks, and compares findings against the PR base. Teams can start with reports and adopt enforcement with a reviewed baseline.',
    status: 'Public · CLI and GitHub Action',
    tags: ['Rust', 'Tree-sitter', 'GitHub Actions'],
    diagram: 'lint',
    repository: { visibility: 'public', url: 'https://github.com/lhajoosten/lint-gate' },
  },
  upkeep: {
    slug: 'upkeep',
    title: 'Upkeep',
    category: 'Developer tooling',
    summary:
      'A Rust dependency bot that inventories Python and npm packages and prepares reviewable updates.',
    detail:
      'Upkeep reads supported lockfiles, evaluates update candidates against repository policy, and prepares verified patches. Azure Repos publication is opt-in. GitHub and GitLab.com support opt-in draft delivery.',
    status: 'Public · inventory and update delivery',
    tags: ['Rust', 'Dependency management', 'Azure DevOps'],
    diagram: 'review',
    repository: { visibility: 'public', url: 'https://github.com/lhajoosten/upkeep-bot' },
  },
  'azure-ai-workbench': {
    slug: 'azure-ai-workbench',
    title: 'Azure AI Workbench',
    category: 'Cloud & AI',
    summary: 'A study project planning a document-processing backend on Azure.',
    detail:
      'Currently documentation only: a project brief, learning roadmap and exercises. The study material supports AI-200 preparation through a planned document-processing backend on Azure. There is no application or deployed infrastructure yet.',
    status: 'Planning · documentation only',
    tags: ['Azure', 'AI engineering', 'Learning'],
    diagram: 'workbench',
    repository: { visibility: 'public', url: 'https://github.com/lhajoosten/azure-ai-workbench' },
  },
  reviewbot: {
    slug: 'reviewbot',
    title: 'ReviewBot',
    category: 'Personal project',
    summary:
      'A private project exploring a review workflow through a terminal interface and dashboard.',
    detail:
      'The terminal interface and dashboard are two ways into the review workflow. A public engineering overview is in preparation.',
    status: 'Private · overview pending',
    tags: ['Private project'],
    diagram: 'terminal',
    repository: { visibility: 'private' },
  },
  'kube-lab': {
    slug: 'kube-lab',
    title: 'kube-lab',
    category: 'Cloud operations',
    summary: 'A lab exploring incident response with a Kubernetes dashboard and bot.',
    detail:
      'The intended workflow brings a dashboard and bot into incident resolution so operators can work through an incident in a lab setting.',
    status: 'Private · intended workflow',
    tags: ['Kubernetes', 'Incident response'],
    diagram: 'cluster',
    repository: { visibility: 'private' },
  },
  'lucjoosten-nl': {
    slug: 'lucjoosten-nl',
    title: 'lucjoosten.nl',
    category: 'Web engineering',
    summary: 'A static React portfolio with client-side navigation and prerendered pages.',
    detail:
      'The build renders the homepage, About page, and project routes to HTML. React adds interactive navigation and theme controls in the browser.',
    status: 'Live · static site',
    tags: ['React', 'TypeScript', 'Vite'],
    diagram: 'portfolio',
    repository: { visibility: 'public', url: 'https://github.com/lhajoosten/lucjoosten.nl' },
  },
} as const satisfies Record<string, Project>;

export const projects = Object.values(projectCatalog);
