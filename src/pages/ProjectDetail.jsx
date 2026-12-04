import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CaseStudyNav from "../components/CaseStudyNav";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { getNextProject, getProjectBySlug } from "../data/projects";
import { profile } from "../data/profile";
import { usePageMeta } from "../hooks/usePageMeta";
function CaseBlock({ index, title, children }) {
  return (
    <Reveal>
      <section className="border-t border-line pt-6">
        <div className="grid gap-5 sm:grid-cols-12 sm:gap-6">
          <div className="sm:col-span-4">
            <h2 className="eyebrow">
              <span className="text-ink">{index}</span>
              <span className="mx-2 text-line">/</span>
              {title}
            </h2>
          </div>
          <div className="text-[15px] leading-[1.75] text-secondary sm:col-span-8">
            {children}
          </div>
        </div>
      </section>
    </Reveal>
  );
}

/** Same header rhythm, but the content gets the full article width. */
function CaseBlockWide({ index, title, children }) {
  return (
    <Reveal>
      <section className="border-t border-line pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">
            <span className="text-ink">{index}</span>
            <span className="mx-2 text-line">/</span>
            {title}
          </h2>
        </div>
        <div className="mt-5 text-[15px] leading-[1.75] text-secondary">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

/** Fallback tiles for projects without real screens. */
function WireframeFrame({ label }) {
  return (
    <figure className="border border-line bg-surface p-2">
      <div className="aspect-[3/4] overflow-hidden bg-[#f6f6f6] p-3">
        <div className="flex items-center justify-between">
          <div className="h-1.5 w-7 bg-[#d9d9d9]" />
          <div className="h-1.5 w-3 bg-[#e6e6e6]" />
        </div>
        <div className="mt-4 h-32 bg-[#e9e9e9]" />
        <div className="mt-3 space-y-2">
          <div className="h-1.5 w-4/5 bg-[#dedede]" />
          <div className="h-1.5 w-3/5 bg-[#e8e8e8]" />
        </div>
      </div>
      <figcaption className="mt-2 px-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
        {label}
      </figcaption>
    </figure>
  );
}

/** Gallery items can carry a `group`; consecutive items form one block. */
function groupGallery(items) {
  return items.reduce((groups, item) => {
    const name = item.group ?? null;
    const last = groups[groups.length - 1];
    if (!last || last.name !== name) {
      groups.push({ name, items: [item] });
    } else {
      last.items.push(item);
    }
    return groups;
  }, []);
}

const RATIO_CLASS = {
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-[16/9]",
  "16/10": "aspect-[16/10]",
  "16/6": "aspect-[16/6]",
  "9/16": "aspect-[9/16]",
  "9/19": "aspect-[9/19]",
};

/** Portrait app screens sit straight on the page instead of inside a card. */
const SCREEN_RATIOS = new Set(["9/19", "9/16"]);

function isScreen(item) {
  return SCREEN_RATIOS.has(item.ratio ?? "");
}

const TYPE_STACKS = {
  Manrope: { fontFamily: "Manrope, 'Segoe UI', sans-serif", fontWeight: 600 },
  Inter: { fontFamily: "Inter, ui-sans-serif, sans-serif", fontWeight: 400 },
  Newsreader: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontStyle: "italic",
  },
};

/** A brand system drawn in the page, not screenshotted from a board. */
function BrandPanel({ item, span }) {
  return (
    <figure className={span}>
      <div className="relative overflow-hidden rounded-[20px] bg-[#0E3934] px-6 py-8 text-[#F8F8F4] shadow-[0_18px_44px_-26px_rgba(23,23,23,0.55)] ring-1 ring-black/[0.06] sm:px-9 sm:py-10">
        <img
          src={item.crest ?? "/images/projects/drplawfirm/crest.png"}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-8 w-52 opacity-[0.07] sm:w-64"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={item.crest ?? "/images/projects/drplawfirm/crest.png"}
                alt="DRP Law Firm crest"
                className="h-8 w-auto"
              />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                DRP Law Firm
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#B68E41]">
              Brand &amp; tokens · 2026
            </span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-[#B68E41]">
                Identity
              </p>
              <p className="mt-2 text-2xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[1.9rem]">
                Clear counsel.
              </p>
              <p
                className="text-2xl leading-[1.15] text-[#B68E41] sm:text-[1.9rem]"
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontStyle: "italic",
                }}
              >
                Confident decisions.
              </p>
              <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-[#F8F8F4]/65">
                {item.note}
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-[#B68E41]">
                Palette
              </p>
              <div className="mt-3 grid grid-cols-3 gap-x-2 gap-y-3">
                {item.palette.map((colour) => (
                  <div key={colour.hex}>
                    <div
                      className="h-10 rounded-[2px] border border-white/15"
                      style={{ backgroundColor: colour.hex }}
                    />
                    <p className="mt-1.5 text-[9px] font-medium leading-tight">
                      {colour.name}
                    </p>
                    <p className="text-[8px] uppercase tracking-[0.08em] text-[#F8F8F4]/50">
                      {colour.hex}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 border-t border-white/10 pt-6 lg:grid-cols-2 lg:gap-10">
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-[#B68E41]">
                Typography
              </p>
              <div className="mt-3 space-y-3">
                {item.type.map((face) => (
                  <div
                    key={face.family}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5"
                  >
                    <div>
                      <p className="text-[13px] font-medium">{face.family}</p>
                      <p className="text-[9px] uppercase tracking-[0.12em] text-[#F8F8F4]/45">
                        {face.role}
                      </p>
                    </div>
                    <span
                      className="text-xl leading-none text-[#F8F8F4]/80"
                      style={TYPE_STACKS[face.family]}
                    >
                      Aa
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-[#B68E41]">
                Components
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-[2px] bg-[#B68E41] px-3 py-1.5 text-[10px] font-medium text-[#0E3934]">
                  Request a consultation →
                </span>
                <span className="rounded-[2px] border border-white/25 px-3 py-1.5 text-[10px]">
                  Send enquiry →
                </span>
                <span className="text-[10px] underline underline-offset-4 text-[#F8F8F4]/80">
                  Read more
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["Confirmed", "Editable placeholder", "Pending approval"].map(
                  (label) => (
                    <span
                      key={label}
                      className="rounded-full border border-white/20 px-2.5 py-1 text-[8px] uppercase tracking-[0.12em] text-[#F8F8F4]/70"
                    >
                      {label}
                    </span>
                  ),
                )}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <span className="rounded-[2px] border border-[#B68E41] bg-white px-2 py-1.5 text-[9px] text-[#0E3934]">
                  Your full name
                </span>
                <span className="rounded-[2px] border border-[#648B85] bg-white px-2 py-1.5 text-[9px] text-[#0E3934]">
                  Your full name
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {item.caption ? (
        <figcaption className="mt-3 px-0.5 text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-muted">
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** The identity guideline, drawn on the brand's own ground. */
function BrandShell({ theme, children }) {
  return (
    <div
      className="relative overflow-hidden rounded-[20px] px-5 py-7 shadow-[0_18px_44px_-26px_rgba(23,23,23,0.55)] ring-1 ring-black/[0.06] sm:px-9 sm:py-10"
      style={{ backgroundColor: theme.ground, color: theme.ink }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.grid} 1px, transparent 1px), linear-gradient(to bottom, ${theme.grid} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(70% 55% at 88% 8%, ${theme.glow}, transparent 62%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function BrandHeader({ project }) {
  const { theme, label, year, lockup, lockupAlt } = project.guideline;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <img src={lockup} alt={lockupAlt} className="h-6 w-auto sm:h-7" />
      <span
        className="text-[9px] uppercase tracking-[0.18em]"
        style={{ color: theme.accent, fontFamily: theme.mono }}
      >
        {label} · {year}
      </span>
    </div>
  );
}

function BrandGuideline({ project }) {
  const g = project.guideline;
  const t = g.theme;

  return (
    <BrandShell theme={t}>
      <BrandHeader project={project} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div>
          <p
            className="text-[9px] uppercase tracking-[0.18em]"
            style={{ color: t.accent }}
          >
            Meaning
          </p>
          <p className="mt-2 max-w-md text-2xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[1.85rem]">
            {g.headline}
          </p>
          <p
            className="mt-3 max-w-md text-[12px] leading-relaxed"
            style={{ color: t.body }}
          >
            {g.intro}
          </p>

          <blockquote
            className="mt-6 border-l-2 pl-4"
            style={{ borderColor: t.accent }}
          >
            <p className="text-[15px] font-medium leading-snug tracking-[-0.01em]">
              “{g.quote}”
            </p>
          </blockquote>

          <p
            className="mt-5 max-w-md text-[11px] leading-relaxed"
            style={{ color: t.muted }}
          >
            {g.rules}
          </p>
        </div>

        <div
          className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-[14px] border p-6"
          style={{ backgroundColor: t.stage, borderColor: t.line }}
        >
          <div
            className="absolute inset-x-5 bottom-9 top-5 border border-dashed"
            style={{ borderColor: t.stageLine }}
          />
          {[
            "left-[24px] top-[24px]",
            "right-[24px] top-[24px]",
            "left-[24px] bottom-[40px]",
            "right-[24px] bottom-[40px]",
          ].map((position) => (
            <span
              key={position}
              className={`absolute ${position} text-[8px] uppercase`}
              style={{ color: t.stageMuted, fontFamily: t.mono }}
              aria-hidden="true"
            >
              x
            </span>
          ))}
          <img
            src={g.mark}
            alt={g.markAlt}
            className="relative h-24 w-auto sm:h-28"
          />
          <span
            className="absolute bottom-2.5 left-3.5 hidden text-[8px] uppercase tracking-[0.14em] sm:inline"
            style={{ color: t.stageMuted, fontFamily: t.mono }}
          >
            {g.markCaption}
          </span>
          <span
            className="absolute bottom-2.5 right-3.5 text-[8px] uppercase tracking-[0.14em]"
            style={{ color: t.accent, fontFamily: t.mono }}
          >
            {g.clearSpace}
          </span>
        </div>
      </div>

      <div
        className="mt-8 grid gap-5 border-t pt-6 sm:grid-cols-3"
        style={{ borderColor: t.line }}
      >
        {g.notes.map((note, index) => (
          <div key={note.title}>
            <span
              className="text-[9px] tracking-[0.16em]"
              style={{ color: t.accent, fontFamily: t.mono }}
            >
              0{index + 1}
            </span>
            <p className="mt-1.5 text-[13px] font-medium">{note.title}</p>
            <p
              className="mt-1 text-[11px] leading-relaxed"
              style={{ color: t.body, opacity: 0.72 }}
            >
              {note.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-6" style={{ borderColor: t.line }}>
        <div className="flex items-baseline justify-between gap-3">
          <p
            className="text-[9px] uppercase tracking-[0.18em]"
            style={{ color: t.accent }}
          >
            Approved forms
          </p>
          <p
            className="hidden text-[8px] uppercase tracking-[0.16em] sm:block"
            style={{ color: t.muted, fontFamily: t.mono }}
          >
            {g.formsNote}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {g.forms.map((form) => (
            <div
              key={form.label}
              className="relative overflow-hidden rounded-[10px] px-3 pb-2.5 pt-2"
              style={{ backgroundColor: form.bg, color: form.ink }}
            >
              <div
                className="flex items-baseline justify-between gap-2 text-[7.5px] uppercase tracking-[0.12em]"
                style={{ fontFamily: t.mono }}
              >
                <span>{form.label}</span>
                <span className="hidden opacity-60 sm:inline">{form.min}</span>
              </div>

              <div className="flex h-[78px] items-center justify-center">
                {form.tile ? (
                  <span
                    className="grid h-[60px] w-[60px] place-items-center rounded-[15px]"
                    style={{ backgroundColor: form.tile }}
                  >
                    <img
                      src={form.src}
                      alt=""
                      className={form.imgClass}
                      style={form.filter ? { filter: form.filter } : undefined}
                    />
                  </span>
                ) : (
                  <img
                    src={form.src}
                    alt=""
                    className={form.imgClass}
                    style={form.filter ? { filter: form.filter } : undefined}
                  />
                )}
              </div>

              <div
                className="flex items-baseline justify-between gap-2 text-[7.5px] uppercase tracking-[0.12em]"
                style={{ fontFamily: t.mono }}
              >
                <span>{form.name}</span>
                <span className="hidden opacity-60 sm:inline">{form.use}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrandShell>
  );
}

function ColourTypePanel({ project }) {
  const g = project.guideline;
  const t = g.theme;
  const families = {
    display: t.display,
    body: t.bodyFont,
    mono: t.mono,
  };

  return (
    <BrandShell theme={t}>
      <BrandHeader project={project} />

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p
              className="text-[9px] uppercase tracking-[0.18em]"
              style={{ color: t.accent }}
            >
              Colour
            </p>
            <p
              className="text-[8px] uppercase tracking-[0.16em]"
              style={{ color: t.muted, fontFamily: t.mono }}
            >
              {g.colourTitle}
            </p>
          </div>

          <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full ring-1 ring-white/10">
            {project.palette.map((colour) => (
              <span
                key={colour.hex}
                className="block h-full"
                style={{
                  backgroundColor: colour.hex,
                  width: `${colour.share ?? 25}%`,
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.16)",
                }}
              />
            ))}
          </div>

          <ul className="mt-4">
            {project.palette.map((colour) => (
              <li
                key={colour.hex}
                className="flex items-center gap-3 border-b py-2.5 last:border-b-0"
                style={{ borderColor: t.line }}
              >
                <span
                  className="h-7 w-7 shrink-0 rounded-[6px] ring-1 ring-white/30"
                  style={{ backgroundColor: colour.hex }}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-[11px] font-medium">
                      {colour.name}
                    </span>
                    <span
                      className="text-[8px] uppercase tracking-[0.12em]"
                      style={{ color: t.muted, fontFamily: t.mono }}
                    >
                      {colour.hex} · {colour.share ?? 25}%
                    </span>
                  </span>
                  <span
                    className="mt-0.5 block text-[10px] leading-relaxed"
                    style={{ color: t.body, opacity: 0.65 }}
                  >
                    {colour.role}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <p
            className="mt-4 text-[10.5px] leading-relaxed"
            style={{ color: t.muted }}
          >
            {g.colourRules}
          </p>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p
              className="text-[9px] uppercase tracking-[0.18em]"
              style={{ color: t.accent }}
            >
              Typography
            </p>
            <p
              className="text-[8px] uppercase tracking-[0.16em]"
              style={{ color: t.muted, fontFamily: t.mono }}
            >
              {g.typeTitle}
            </p>
          </div>

          <div className="mt-3 space-y-4">
            {g.type.map((row) => (
              <div
                key={row.label}
                className="border-b pb-3 last:border-b-0 last:pb-0"
                style={{ borderColor: t.line }}
              >
                <div
                  className="flex items-baseline justify-between gap-3 text-[8px] uppercase tracking-[0.14em]"
                  style={{ color: t.muted, fontFamily: t.mono }}
                >
                  <span>{row.label}</span>
                  <span>{row.spec}</span>
                </div>
                <p
                  className="mt-1.5 leading-snug"
                  style={{
                    fontFamily: families[row.family],
                    fontSize: row.size,
                    fontWeight: row.weight,
                    letterSpacing: row.family === "mono" ? "0.02em" : "-0.01em",
                    color: t.ink,
                  }}
                >
                  {row.sample}
                </p>
              </div>
            ))}
          </div>

          <p
            className="mt-4 text-[10.5px] leading-relaxed"
            style={{ color: t.muted }}
          >
            {g.typeNote}
          </p>
        </div>
      </div>

      <p
        className="mt-6 border-t pt-3 text-[8px] uppercase tracking-[0.16em]"
        style={{
          borderColor: t.line,
          color: t.muted,
          fontFamily: t.mono,
        }}
      >
        {g.spacing}
      </p>
    </BrandShell>
  );
}

function GalleryTile({ item, defaultGround, span }) {
  const wide = item.span === "wide";
  const ground = item.ground ?? defaultGround;
  const groundClass = item.tint
    ? ""
    : ground === "paper"
      ? "bg-[#f6f6f6]"
      : "bg-[#0f0f10]";
  const ratioClass = RATIO_CLASS[item.ratio ?? (wide ? "16/10" : "3/4")];
  const padding = wide ? "p-6" : "p-4";

  if (item.kind === "brand") {
    return <BrandPanel item={item} span={span} />;
  }

  if (isScreen(item) || item.bare) {
    return (
      <figure className={wide ? span : ""}>
        <div className="overflow-hidden rounded-[20px] bg-[#0f0f10] shadow-[0_18px_44px_-26px_rgba(23,23,23,0.55)] ring-1 ring-black/[0.06] transition-shadow duration-500 hover:shadow-[0_26px_60px_-28px_rgba(23,23,23,0.5)]">
          <img
            src={item.src}
            alt={item.alt}
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
        {item.caption ? (
          <figcaption className="mt-3 px-0.5 text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-muted">
            {item.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className={`border border-line bg-surface p-2 ${wide ? span : ""}`}>
      <div
        className={`flex items-center justify-center overflow-hidden ${padding} ${
          item.aspect ? "" : ratioClass
        } ${groundClass}`}
        style={{
          ...(item.aspect ? { aspectRatio: item.aspect } : {}),
          ...(item.tint ? { backgroundColor: item.tint } : {}),
        }}
      >
        <img
          src={item.src}
          alt={item.alt}
          className={`h-full w-full object-contain ${
            item.inset ? "max-h-[70%] max-w-[70%]" : ""
          }`}
          loading="lazy"
          decoding="async"
        />
      </div>
      {item.caption ? (
        <figcaption className="mt-2 px-1 text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-muted">
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  usePageMeta(
    project
      ? `${project.title} - Salman Alfarizi`
      : "Project not found - Salman Alfarizi",
    project
      ? `${project.title}: ${project.description}`
      : "The requested project could not be found.",
  );

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col">
        <CaseStudyNav />
        <main className="section-shell flex flex-1 flex-col items-start justify-center py-20">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-[clamp(2.75rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Project not found.
          </h1>
          <Link to="/" className="btn-dark mt-8">
            Back home
            <ArrowUpRight size={13} strokeWidth={1.75} />
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const nextProject = getNextProject(project.slug);
  const { caseStudy } = project;
  const accent = project.accent;

  const galleryContent = project.gallery?.length ? (
    <div className="space-y-10">
      {groupGallery(project.gallery).map((group) => {
        const screens = group.items.filter(isScreen).length;
        return (
          <div key={group.name ?? "all"}>
            {group.name ? (
              <p className="mb-4 flex items-baseline gap-3 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                <span className="text-ink">{group.name}</span>
                <span className="h-px flex-1 bg-line" />
                <span>{String(group.items.length).padStart(2, "0")}</span>
              </p>
            ) : null}
            <div
              className={`grid ${screens ? "gap-x-4 gap-y-9" : "gap-3"} ${
                project.galleryCols === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : project.galleryMobileCols === 2
                    ? "grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1 sm:grid-cols-3"
              }`}
            >
              {group.items.map((item) => (
                <GalleryTile
                  key={item.src ?? item.kind}
                  item={item}
                  defaultGround={project.kind === "logo" ? "paper" : "ink"}
                  span={
                    project.galleryCols === 2
                      ? "sm:col-span-2"
                      : project.galleryMobileCols === 2
                        ? "col-span-2 xl:col-span-3"
                        : "sm:col-span-3"
                  }
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  ) : (
    <div className="grid gap-3 sm:grid-cols-3">
      {caseStudy.wireframes.map((label) => (
        <WireframeFrame key={label} label={label} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen">
      <CaseStudyNav />

      <main>
        <div className="section-shell pb-20 pt-10 lg:pb-28 lg:pt-16">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-secondary transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              size={13}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back to home
          </Link>

          <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p className="eyebrow">
                {project.category}
                {project.year ? ` - ${project.year}` : ""}
              </p>
              <h1 className="mt-4 text-[clamp(2.75rem,8.5vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
                {project.title}
              </h1>
              {project.tagline ? (
                <p className="mt-4 flex items-baseline gap-3 text-[clamp(1.05rem,1.6vw,1.35rem)] leading-snug tracking-[-0.02em] text-secondary">
                  {accent ? (
                    <span
                      className="h-1.5 w-1.5 shrink-0 translate-y-[-0.15em] rounded-full"
                      style={{ backgroundColor: accent }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {project.tagline}
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-secondary">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                {project.tags.map((tag, index) => (
                  <span key={tag} className="inline-flex items-center gap-3">
                    {index > 0 ? (
                      <span className="h-2.5 w-px bg-line" aria-hidden="true" />
                    ) : null}
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          <div className="mt-10 border border-line bg-surface p-2 sm:p-3">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-auto w-full"
              width={project.imageWidth ?? 1920}
              height={project.imageHeight ?? 1080}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          {project.metrics?.length ? (
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <li key={metric.label}>
                  {accent ? (
                    <span
                      className="mb-3 block h-1 w-8"
                      style={{ backgroundColor: accent }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="block text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                    {metric.value}
                  </span>
                  <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                    {metric.label}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-14 grid gap-12 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
            <aside className="self-start lg:sticky lg:top-24 lg:col-span-3">
              <dl className="space-y-7">
                <div>
                  <dt className="eyebrow">Role</dt>
                  <dd className="mt-2 text-sm text-ink">{project.role}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Timeline</dt>
                  <dd className="mt-2 text-sm text-ink">{project.timeline}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Scope</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-secondary">
                    {project.tags.join(", ")}
                  </dd>
                </div>
                {project.type ? (
                  <div>
                    <dt className="eyebrow">Typography</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink">
                      {project.type.family}
                    </dd>
                    <dd className="mt-1 text-xs leading-relaxed text-secondary">
                      {project.type.scale}
                    </dd>
                  </div>
                ) : null}
              </dl>

              {project.palette?.length ? (
                <div className="mt-8 border-t border-line pt-6">
                  <p className="eyebrow">Palette</p>
                  <ul className="mt-3 space-y-2.5">
                    {project.palette.map((token) => (
                      <li key={token.hex} className="flex items-center gap-3">
                        <span
                          className="h-6 w-6 shrink-0 rounded-full border border-line"
                          style={{ backgroundColor: token.hex }}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs text-ink">
                            {token.name}
                          </span>
                          <span className="block text-[10px] uppercase tracking-[0.12em] text-muted">
                            {token.hex}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>

            <div className="space-y-14 lg:col-span-8 lg:col-start-5 lg:space-y-20">
              <CaseBlock index="01" title="Overview">
                <p className="text-[clamp(1.05rem,1.6vw,1.35rem)] leading-[1.65] text-ink">
                  {caseStudy.overview}
                </p>
              </CaseBlock>

              <CaseBlock index="02" title="Background">
                <p>{caseStudy.background}</p>
              </CaseBlock>

              <CaseBlock index="03" title="Problem Statement">
                <p>{caseStudy.problem}</p>
              </CaseBlock>

              <CaseBlock index="04" title="Goals">
                <ul className="space-y-3">
                  {caseStudy.goals.map((goal) => (
                    <li key={goal} className="flex gap-3">
                      <span
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink"
                        aria-hidden="true"
                      />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </CaseBlock>

              <CaseBlock index="05" title="Design Process">
                <ol className="space-y-6">
                  {caseStudy.process.map((step, index) => (
                    <li
                      key={step.title}
                      className="grid gap-2 sm:grid-cols-[2rem_1fr] sm:gap-4"
                    >
                      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted sm:pt-1">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-medium text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CaseBlock>

              {project.guideline ? (
                <CaseBlockWide
                  index="06"
                  title={caseStudy.explorationTitle ?? "The Mark"}
                >
                  <BrandGuideline project={project} />
                </CaseBlockWide>
              ) : project.galleryWide ? (
                <CaseBlockWide
                  index="06"
                  title={caseStudy.explorationTitle ?? "Wireframes"}
                >
                  {galleryContent}
                </CaseBlockWide>
              ) : (
                <CaseBlock
                  index="06"
                  title={caseStudy.explorationTitle ?? "Wireframes"}
                >
                  {galleryContent}
                </CaseBlock>
              )}

              {project.guideline ? (
                <CaseBlockWide
                  index="07"
                  title={caseStudy.finalTitle ?? "Colour & Type"}
                >
                  <ColourTypePanel project={project} />
                </CaseBlockWide>
              ) : (
                <CaseBlockWide
                  index="07"
                  title={caseStudy.finalTitle ?? "Final UI"}
                >
                  <figure>
                    {project.finalBare ? (
                      <img
                        src={project.finalImage ?? project.image}
                        alt={`${project.title} ${
                          project.kind === "logo"
                            ? "final logo artwork"
                            : "final interface artwork"
                        }`}
                        className="h-auto w-full rounded-[20px]"
                        width={
                          project.finalImageWidth ?? project.imageWidth ?? 1920
                        }
                        height={
                          project.finalImageHeight ??
                          project.imageHeight ??
                          1080
                        }
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="overflow-hidden rounded-[2px] border border-line bg-surface p-2">
                        <img
                          src={project.finalImage ?? project.image}
                          alt={`${project.title} ${
                            project.kind === "logo"
                              ? "final logo artwork"
                              : "final interface artwork"
                          }`}
                          className="h-auto w-full"
                          width={
                            project.finalImageWidth ??
                            project.imageWidth ??
                            1920
                          }
                          height={
                            project.finalImageHeight ??
                            project.imageHeight ??
                            1080
                          }
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                    <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                      {caseStudy.finalUiCaption}
                    </figcaption>
                  </figure>
                </CaseBlockWide>
              )}

              <CaseBlock index="08" title="Outcome">
                <p>{caseStudy.outcome}</p>
              </CaseBlock>
            </div>
          </div>

          <section className="mt-20 border-t border-line pt-8">
            <p className="eyebrow">Next project</p>
            <Link
              to={`/work/${nextProject.slug}`}
              className="group mt-4 flex items-end justify-between gap-6"
            >
              <div>
                <h2 className="text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-none tracking-[-0.05em]">
                  {nextProject.title}
                </h2>
                <p className="mt-3 text-sm text-secondary">
                  {nextProject.category}
                  {nextProject.year ? ` - ${nextProject.year}` : ""}
                </p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </span>
            </Link>
          </section>

          <p className="mt-16 text-[10px] uppercase tracking-[0.16em] text-muted">
            {profile.name} - {profile.location}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
