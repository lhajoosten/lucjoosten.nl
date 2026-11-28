import { projectCatalog } from './projects.ts';

type StudyContent = {
  subtitle: string;
  sections: readonly { id: string; title: string; paragraphs: readonly string[] }[];
  source?: { url: string; revision: string; reviewed: string };
};

const studies = {
  'lint-action': {
    subtitle: 'Make complexity visible before making it a merge gate.',
    sections: [
      {
        id: 'scoring',
        title: 'One scoring engine for local runs and CI',
        paragraphs: [
          'The Rust CLI and GitHub Action share a Tree-sitter scanner. Cyclomatic complexity counts decision paths in Rust, TypeScript, TSX and Python callables. TypeScript and TSX also get cognitive complexity scoring, which accounts for how control flow is structured.',
          'Repositories can opt into source duplication checks for TypeScript and TSX and exception-handling checks for TypeScript, TSX and Python. The latter flag empty handlers or control transfers that leave a finally block. Each rule has its own identifier and can be configured to warn or enforce where enabled.',
        ],
      },
      {
        id: 'baseline',
        title: 'Adopt the gate in stages',
        paragraphs: [
          'Report-only mode surfaces existing findings. Strict mode blocks enforcement-level findings. Baseline mode allows reviewed exceptions for uniquely identifiable callables while their scores stay at or below the recorded values.',
          'Suppose a TypeScript function scores 24 against a limit of 20. A reviewed baseline can accept that function at 24, while an increase to 25 blocks the run. Inserting lines above it preserves its identity. Moving it to another file or introducing an ambiguous name can invalidate the exception.',
          'As the code improves, baseline-review can produce a JSON Patch that tightens eligible exceptions. Maintainers review and apply the patch explicitly.',
        ],
      },
      {
        id: 'ci',
        title: 'Compare a pull request against trusted policy',
        paragraphs: [
          'The reusable GitHub workflow checks out the candidate and reads the policy and baseline from the PR base. This keeps the review policy stable while someone is changing the code it evaluates. Local comparison can scan the same two trees with that same policy.',
          'The summary puts new and worsened findings first and shows both locations for duplication findings. The JSON report records coverage and diagnostics, and the CLI distinguishes blocking findings from analysis failures with separate exit codes. The public README documents this workflow and its rule coverage.',
        ],
      },
    ],
    source: {
      url: 'https://github.com/lhajoosten/lint-gate/blob/d91ce19f61d6888c80631887280ce99989f86f8d/README.md',
      revision: 'd91ce19f61d6888c80631887280ce99989f86f8d',
      reviewed: '2026-11-28',
    },
  },
  upkeep: {
    subtitle: 'Trace a dependency update from its lockfile to its review.',
    sections: [
      {
        id: 'local-discovery',
        title: 'Inventory what actually resolves',
        paragraphs: [
          'A declared range and the version installed from a lockfile answer different questions. Upkeep pairs static Python and npm declarations with resolutions from supported lockfiles. The inventory records which projects it could cover and explains gaps such as missing, stale or unsupported lockfiles.',
          'Discovery and inventory run locally. Resolution inventory supports adjacent npm package-lock v2 and v3 files and single-project uv lockfiles. The scanner also reports unsupported declarations such as npm workspace protocols and dynamic Python inputs.',
        ],
      },
      {
        id: 'planning',
        title: 'Plan with policy and replayable inputs',
        paragraphs: [
          'The planner uses registry metadata, verified lockfile baselines and repository policy to propose updates. For example, a newer npm version that still satisfies a declared range can produce a lockfile-only candidate. Changing an exact pin calls for both a manifest edit and a lockfile edit.',
          'A saved registry response and a fixed evaluation time let the planner reconstruct a preview offline. Upkeep can also take a completed Trivy report, match findings to the inventory and use that evidence in planning. Preparation turns an individual proposal into a verified local Git patch.',
        ],
      },
      {
        id: 'integration',
        title: 'Move from a verified patch to a review',
        paragraphs: [
          'The Azure Pipelines monitoring job runs in report-only mode by default and retains a summary with the source revision. An opted-in Azure Repos target can publish verified updates through a federated pipeline connection, with publication policy scoped to selected ecosystems or update groups.',
          'GitHub and GitLab.com support explicitly authorized draft PR or merge request creation from verified updates. These are create-only integrations. The reviewer still decides whether the proposed dependency change should land.',
        ],
      },
    ],
    source: {
      url: 'https://github.com/lhajoosten/upkeep-bot/blob/8aba6dc045581a08ccff51ab66fa9496dbf60864/README.md',
      revision: '8aba6dc045581a08ccff51ab66fa9496dbf60864',
      reviewed: '2026-11-28',
    },
  },
  'azure-ai-workbench': {
    subtitle: 'Learn Azure AI by planning a document-processing backend.',
    sections: [
      {
        id: 'learning',
        title: 'A concrete problem for the study plan',
        paragraphs: [
          'The workbench uses document processing as a thread through its AI-200 preparation. The project brief sets the problem, the roadmap sequences the learning, and the exercises give individual topics a place to be explored before they are tied together.',
        ],
      },
      {
        id: 'scope',
        title: 'From exercises to a backend',
        paragraphs: [
          'The proposed backend gives the exercises a common destination. It provides a way to ask where document processing belongs in an application and what the surrounding backend would need to do.',
          'The public repository currently contains the brief, roadmap and exercises. The backend remains a plan, with application code and deployed infrastructure still to come.',
        ],
      },
    ],
  },
  reviewbot: {
    subtitle: 'Two interfaces for one review workflow.',
    sections: [
      {
        id: 'interfaces',
        title: 'The terminal and the dashboard',
        paragraphs: [
          'ReviewBot explores how a review workflow might feel in two places. The terminal offers a way to enter the workflow while working at the command line. The dashboard explores how the same workflow can be represented visually.',
          'The design question is what each surface should make easy. A terminal interaction can favor a direct next action, while a dashboard can give more room to the surrounding context.',
        ],
      },
      {
        id: 'scope',
        title: 'Current scope',
        paragraphs: [
          'The project is private and a public engineering overview is in preparation. The two interfaces describe the direction of the project.',
        ],
      },
    ],
  },
  'kube-lab': {
    subtitle: 'Practice working through a Kubernetes incident in a lab.',
    sections: [
      {
        id: 'incident-workflow',
        title: 'A dashboard and a bot in the same exercise',
        paragraphs: [
          'kube-lab explores how a Kubernetes dashboard and bot could support an operator during incident resolution. The lab gives that idea a setting where an incident can be worked through as an exercise.',
          'A question for that exercise is how the two surfaces complement each other. The dashboard is a place to inspect the situation, while the bot explores a conversational way to work through it.',
        ],
      },
      {
        id: 'scope',
        title: 'Current scope',
        paragraphs: [
          'The dashboard-and-bot experience describes the intended workflow for this private lab. The project is presented as an incident response exercise.',
        ],
      },
    ],
  },
  'lucjoosten-nl': {
    subtitle: 'A portfolio that renders before JavaScript runs.',
    sections: [
      {
        id: 'static-build',
        title: 'Rendering the portfolio at build time',
        paragraphs: [
          'Vite builds both the React application and a server-rendering entry point. The build uses the route metadata list to generate a standalone HTML document for each page with its own title, description and canonical URL.',
          'A direct link to a project serves readable HTML with normal navigation links. The static documents also let the host serve unknown paths with a dedicated 404 page.',
        ],
      },
      {
        id: 'browser',
        title: 'Navigation in the browser',
        paragraphs: [
          'Once React hydrates, React Router handles in-site navigation and updates the same page metadata. Route changes with no fragment move keyboard focus to the new heading, while links with fragments take readers to the named section.',
          'The homepage, project index and case studies share the curated catalog. The layout and theme controls carry across routes, so moving from the grid to a detailed project write-up preserves the reading experience.',
        ],
      },
    ],
    source: {
      url: 'https://github.com/lhajoosten/lucjoosten.nl/blob/518ac803c49ba6569c58e824e551ebd7ac13bf35/README.md',
      revision: '518ac803c49ba6569c58e824e551ebd7ac13bf35',
      reviewed: '2026-11-21',
    },
  },
} satisfies Record<Exclude<keyof typeof projectCatalog, 'release-log'>, StudyContent>;

export type ProjectCaseStudy = StudyContent & {
  project: (typeof projectCatalog)[keyof typeof studies];
};

export const projectCaseStudies: readonly ProjectCaseStudy[] = Object.entries(studies).map(
  ([slug, study]) => ({ ...study, project: projectCatalog[slug as keyof typeof studies] }),
);
