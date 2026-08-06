import type { ReactNode } from "react";
import { BrainCircuit, FileText, GitBranch } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-svh bg-base lg:grid-cols-2">
      <section className="hidden min-h-svh flex-col border-r border-surface-border bg-surface p-8 lg:flex lg:p-12 xl:p-16">
        <div className="flex items-center gap-3 text-copy-primary">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-base font-bold text-base">
            G
          </span>
          <span className="text-lg font-semibold tracking-tight">Ghost AI</span>
        </div>

        <div className="my-auto max-w-xl space-y-10">
          <div className="space-y-5">
            <h1 className="max-w-lg text-4xl font-semibold tracking-tight text-copy-primary xl:text-5xl">
              Design systems at the speed of thought.
            </h1>
            <p className="max-w-md text-base leading-7 text-copy-secondary xl:text-lg">
              Describe your architecture in plain English. Ghost AI maps it to a shared canvas your whole team can refine in real time.
            </p>
          </div>

          <ul className="space-y-6">
            <Feature icon={BrainCircuit} title="AI architecture generation">
              Describe your system, and AI maps it to nodes and edges on a live canvas.
            </Feature>
            <Feature icon={GitBranch} title="Real-time collaboration">
              Live cursors, presence indicators, and shared node editing across your team.
            </Feature>
            <Feature icon={FileText} title="Instant spec generation">
              Export a complete Markdown technical specification directly from the canvas graph.
            </Feature>
          </ul>
        </div>

        <p className="text-sm text-copy-faint">© 2026 Ghost AI. All rights reserved.</p>
      </section>
      <section className="flex min-h-svh items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
        <div className="relative w-full max-w-md rounded-3xl border border-surface-border bg-surface p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="absolute -left-px -top-px h-8 w-8 rounded-tl-3xl border-l-2 border-t-2 border-ai"
          />
          <span
            aria-hidden="true"
            className="absolute -right-px -top-px h-8 w-8 rounded-tr-3xl border-r-2 border-t-2 border-ai"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-px -left-px h-8 w-8 rounded-bl-3xl border-b-2 border-l-2 border-ai"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-px -right-px h-8 w-8 rounded-br-3xl border-b-2 border-r-2 border-ai"
          />
          {children}
        </div>
      </section>
    </main>
  );
}

interface FeatureProps {
  children: ReactNode;
  icon: typeof BrainCircuit;
  title: string;
}

function Feature({ children, icon: Icon, title }: FeatureProps) {
  return (
    <li className="flex gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-dim text-brand">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-copy-primary">{title}</h2>
        <p className="text-sm leading-6 text-copy-muted">{children}</p>
      </div>
    </li>
  );
}
