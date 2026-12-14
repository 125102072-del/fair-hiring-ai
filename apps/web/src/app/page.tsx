import type { ReactNode } from 'react';
import { Check, Search } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

/*
 * TEMPORARY design-system specimen. It verifies tokens and base components only
 * and will be replaced by the real landing page. All content is synthetic.
 */

const swatches = [
  { name: 'ink', className: 'bg-ink' },
  { name: 'ink-2', className: 'bg-ink-2' },
  { name: 'stone', className: 'bg-stone' },
  { name: 'stone-2', className: 'bg-stone-2' },
  { name: 'line', className: 'bg-line' },
  { name: 'line-2', className: 'bg-line-2' },
  { name: 'parch', className: 'bg-parch' },
  { name: 'parch-2', className: 'bg-parch-2' },
  { name: 'paper', className: 'bg-paper' },
  { name: 'forest', className: 'bg-forest' },
  { name: 'forest-ink', className: 'bg-forest-ink' },
  { name: 'forest-tint', className: 'bg-forest-tint' },
  { name: 'copper', className: 'bg-copper' },
  { name: 'copper-ink', className: 'bg-copper-ink' },
  { name: 'copper-tint', className: 'bg-copper-tint' },
  { name: 'brick', className: 'bg-brick' },
  { name: 'brick-tint', className: 'bg-brick-tint' },
] as const;

function SpecimenSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="eyebrow">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-10 md:px-7">
      <header className="flex flex-col gap-2">
        <p className="eyebrow">Design system · temporary specimen</p>
        <h1 className="font-serif text-display">Fair Hiring AI</h1>
        <p className="max-w-2xl font-serif text-lede text-ink-2">
          AI-assisted recruitment. Human-led decisions.
        </p>
      </header>

      <SpecimenSection title="Typography">
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          <p className="font-serif text-page-title">Page title — Candidates</p>
          <p className="font-serif text-section">Section title — Evidence against requirements</p>
          <p className="font-serif text-lede">
            Lede — Four candidates have evidence for every essential requirement.
          </p>
          <p className="text-body">
            Body — Recruiter interface text in Instrument Sans at 14px for tables and forms.
          </p>
          <p className="text-small text-muted-foreground">
            Hint — Muted helper text, the minimum size for sentences.
          </p>
          <p className="font-mono text-meta text-muted-foreground">
            Metadata — CAND-0042 · page 2 · 5 Dec 14:32
          </p>
          <p className="font-serif text-numeral tabular-nums">180</p>
        </div>
      </SpecimenSection>

      <SpecimenSection title="Colour palette">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
          {swatches.map((swatch) => (
            <li key={swatch.name} className="flex flex-col gap-1.5">
              <span className={`h-12 rounded-md border ${swatch.className}`} aria-hidden="true" />
              <span className="font-mono text-meta text-muted-foreground">{swatch.name}</span>
            </li>
          ))}
        </ul>
      </SpecimenSection>

      <SpecimenSection title="Buttons">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Add candidate</Button>
          <Button variant="forest">
            <Check aria-hidden="true" />
            Confirm evidence
          </Button>
          <Button variant="outline">
            <Search aria-hidden="true" />
            Search by evidence
          </Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="destructive">Withdraw application</Button>
          <Button variant="link">View audit record</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline">
            Small
          </Button>
          <Button variant="outline">Default</Button>
          <Button size="lg" variant="outline">
            Large
          </Button>
          <Button size="icon" variant="outline" aria-label="Search">
            <Search aria-hidden="true" />
          </Button>
          <Button disabled>Disabled</Button>
          <Button disabled variant="outline">
            Disabled
          </Button>
        </div>
      </SpecimenSection>

      <SpecimenSection title="Tags and AI label">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Applied</Badge>
          <Badge variant="forest">Evidence found</Badge>
          <Badge variant="copper">Needs clarification</Badge>
          <Badge variant="brick">Extraction failed</Badge>
          <Badge variant="ink">Shortlisted</Badge>
          <Badge variant="ai">AI suggestion</Badge>
        </div>
      </SpecimenSection>

      <SpecimenSection title="Form fields">
        <div className="grid max-w-md gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="specimen-name">Candidate name</Label>
            <Input
              id="specimen-name"
              placeholder="Filter by name or employer"
              aria-describedby="specimen-name-hint"
            />
            <p id="specimen-name-hint" className="text-small text-muted-foreground">
              Synthetic data only.
            </p>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="specimen-email">Email</Label>
            <Input
              id="specimen-email"
              type="email"
              defaultValue="not-an-email"
              aria-invalid="true"
              aria-describedby="specimen-email-error"
            />
            <p id="specimen-email-error" className="text-small text-destructive">
              Enter a valid email address.
            </p>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="specimen-disabled">Workspace</Label>
            <Input id="specimen-disabled" defaultValue="Northstar Talent" disabled />
          </div>
        </div>
      </SpecimenSection>

      <SpecimenSection title="Panel">
        <Card className="max-w-xl">
          <CardHeader>
            <CardTitle>Evidence summary</CardTitle>
            <CardDescription>Backend Engineer · J-098</CardDescription>
            <CardAction>
              <Badge variant="ai">AI draft</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <p>6 requirements found · 2 need clarification · 0 not evidenced.</p>
            <p className="text-small text-muted-foreground">
              Not evidenced is not a no. A recruiter reviews every suggestion before any decision.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm">Review evidence</Button>
            <Button size="sm" variant="ghost">
              Dismiss
            </Button>
          </CardFooter>
        </Card>
      </SpecimenSection>
    </main>
  );
}
