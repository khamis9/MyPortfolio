import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import CommandMenu from "../../components/CommandMenu";
import Icon, { linkIconName } from "../../components/Icon";
import Section from "../../components/Section";
import Tag from "../../components/Tag";
import { work, workPage } from "@/lib/content";

const SITE_URL = "https://khamiso.dev";

const find = (id) => work.featured.find((p) => p.id === id);

export function generateStaticParams() {
  return work.featured.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = find(id);
  if (!p) return {};
  const title = `${p.title} · Hussein Khamis`;
  const url = `${SITE_URL}/work/${p.id}`;
  return {
    title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: p.description },
  };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const p = find(id);
  if (!p) notFound();

  return (
    <div className="kh-root">
      <Nav base="/" />
      <main>
        <Section id="project" className="pb-24">
          <Link
            href="/#work"
            className="kh-link mb-10 inline-flex items-center gap-2 font-mono text-[14px] text-muted-2"
          >
            <span className="text-accent">&lt;</span> {workPage.back}
          </Link>

          <div className="flex max-w-[820px] flex-col gap-6">
            <p className="kh-t13 flex gap-2.5 font-mono text-[13px] text-muted">
              <span className="text-accent">{p.n}</span>
              <span>{p.meta}</span>
            </p>
            <h1 className="font-mono text-[clamp(36px,5vw,60px)] leading-[1.02] font-bold tracking-[-0.04em] text-ink">
              {p.title}
            </h1>
            <p className="max-w-fit rounded-[10px] border border-accent/18 bg-accent/7 px-3.5 py-2.5 font-medium text-[#dff5e6]">
              {p.highlight}
            </p>
            <p className="text-[20px] leading-[1.55] text-body text-pretty">{p.description}</p>
            <ul className="flex flex-col gap-2.5 text-[17px] text-soft">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-accent">+</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="kh-t12 flex flex-wrap gap-1.5 font-mono text-[12px] text-body">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {p.href && (
              <a
                href={p.href}
                className="flex min-h-12 w-fit items-center gap-2.5 rounded-[10px] border border-white/14 px-[22px] font-medium text-text"
              >
                <Icon name={linkIconName(p.href)} />
                {workPage.linkLabel}
              </a>
            )}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[14px] border border-white/8 bg-card-2 p-7">
            <p className="font-mono text-[24px] leading-[1.2] font-bold tracking-[-0.02em] text-ink">
              {workPage.ctaTitle}
            </p>
            <Link
              href="/#contact"
              className="flex min-h-12 items-center rounded-[10px] bg-accent px-[22px] font-semibold text-on-accent"
            >
              {workPage.ctaLabel}
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
      <CommandMenu base="/" />
    </div>
  );
}
