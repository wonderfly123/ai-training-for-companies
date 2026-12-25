import { about } from "@/content/about";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Figure } from "@/components/ui/figure";
import { KvTable } from "@/components/ui/kv-table";
import { Button } from "@/components/ui/button";

export function AboutBlock() {
  return (
    <section className="border-b border-rule">
      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Figure
          label="Content engine dashboard for Wonderfly Arena: start a reel or story, the review queue, and the week's schedule"
          src="/images/nekter-dashboard.png"
          caption="Wonderfly content engine, in production"
          aspect="aspect-[3/2]"
          className="self-start"
        />
        <div>
          <SectionHeading
            eyebrow="Who runs it"
            title="A consultant who builds, then teaches"
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
            {about.shortBio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <KvTable rows={about.careerShort} className="mt-8" />
          <div className="mt-8">
            <Button href="/people" variant="ghost">
              About Jordan
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
