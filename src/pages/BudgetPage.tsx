import FloatingWhatsappButton from "../components/FloatingWhatsappButton";
import AmbientBackground from "../components/AmbientBackground";
import type {
  Budget,
  BudgetComparison,
  BudgetCta,
  BudgetPlan,
  BudgetSection,
  BudgetTimeline,
} from "../types/budget";

type BudgetPageProps = {
  data: Budget;
};

const InfoItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] p-4 text-sm sm:text-base">
    <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-3)]">
      {label}
    </span>
    <span className="font-semibold text-[var(--text)]">{value}</span>
  </div>
);

const Bullet = () => (
  <span
    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
    aria-hidden="true"
  />
);

const Check = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m4 10.5 4 4 8-9" />
  </svg>
);

const Dash = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-3)]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <path d="M5 10h10" />
  </svg>
);

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-4">
      <span className="font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        {eyebrow}
      </span>
      <span
        className="h-px flex-1 bg-gradient-to-r from-[var(--border-strong)] to-transparent"
        aria-hidden="true"
      />
    </div>
    <h2 className="text-2xl font-bold sm:text-[1.75rem]">{title}</h2>
    {description && <p className="max-w-[62ch] leading-relaxed">{description}</p>}
  </div>
);

/* ---------------------------------------------------------------- planes */

const PlanCard = ({ plan }: { plan: BudgetPlan }) => {
  const isHighlighted = Boolean(plan.recommended);

  return (
    <article
      className={[
        "relative flex h-full flex-col rounded-2xl border p-6",
        isHighlighted
          ? "border-[var(--accent-border)] bg-[var(--surface-hover)] shadow-[0_24px_60px_-28px_rgba(56,189,248,0.55)]"
          : "border-[var(--border)] bg-[var(--surface)]",
      ].join(" ")}
    >
      {isHighlighted && plan.recommendedLabel && (
        <span className="chip chip--accent absolute -top-3 left-6">
          {plan.recommendedLabel}
        </span>
      )}

      <p className="font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-3)]">
        {plan.tag}
      </p>
      <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-2)]">{plan.pitch}</p>

      <div className="mt-6 border-y border-[var(--border)] py-5">
        <p className="text-3xl font-bold tracking-tight text-[var(--text)]">{plan.price}</p>
        {plan.priceNote && (
          <p className="mt-1 text-xs text-[var(--text-3)]">{plan.priceNote}</p>
        )}
        {plan.recurring && (
          <div className="mt-3">
            <p className="text-base font-semibold text-[var(--accent-bright)]">
              {plan.recurring}
            </p>
            {plan.recurringNote && (
              <p className="mt-0.5 text-xs text-[var(--text-3)]">{plan.recurringNote}</p>
            )}
          </div>
        )}
      </div>

      <dl className="mt-5 flex flex-col gap-3 text-sm">
        <div>
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-3)]">
            Plazo
          </dt>
          <dd className="mt-0.5 text-[var(--text-2)]">{plan.timeline}</dd>
        </div>
        <div>
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-3)]">
            Pago
          </dt>
          <dd className="mt-0.5 text-[var(--text-2)]">{plan.payment}</dd>
        </div>
      </dl>

      <ul className="mt-6 flex flex-col gap-2.5 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-[var(--text-2)]">
            <Check />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {plan.caveats && plan.caveats.length > 0 && (
        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[rgba(148,163,184,0.05)] p-4">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-3)]">
            A tener en cuenta
          </p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {plan.caveats.map((caveat) => (
              <li key={caveat} className="flex items-start gap-2.5 text-[var(--text-3)]">
                <Dash />
                <span>{caveat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};

/* ----------------------------------------------------------- comparativa */

/** "✓" y "—" se dibujan como iconos para que la tabla se lea de un vistazo. */
const ComparisonValue = ({ value }: { value: string }) => {
  if (value === "✓" || value === "—") {
    const included = value === "✓";

    return (
      <span className="flex items-center">
        {included ? <Check /> : <Dash />}
        <span className="sr-only">{included ? "Incluido" : "No incluido"}</span>
      </span>
    );
  }

  return <>{value}</>;
};

const ComparisonBlock = ({ comparison }: { comparison: BudgetComparison }) => (
  <section className="flex flex-col gap-6">
    <SectionHeading
      eyebrow="Comparativa"
      title={comparison.title}
      description={comparison.description}
    />

    <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
        <thead>
          <tr>
            {comparison.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={[
                  "border-b border-[var(--border-strong)] px-4 py-3 align-bottom text-[0.7rem] font-semibold uppercase tracking-[0.14em]",
                  index === 0 ? "text-[var(--text-3)]" : "text-[var(--text)]",
                  index === 2 ? "bg-[var(--accent-soft)]" : "",
                ].join(" ")}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr
              key={row.label}
              className={row.emphasis ? "bg-[var(--surface-hover)]" : undefined}
            >
              <th
                scope="row"
                className={[
                  "border-b border-[var(--border)] px-4 py-3 font-medium",
                  row.emphasis ? "text-[var(--text)]" : "text-[var(--text-2)]",
                ].join(" ")}
              >
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td
                  key={`${row.label}-${index}`}
                  className={[
                    "border-b border-[var(--border)] px-4 py-3",
                    row.emphasis
                      ? "text-base font-bold text-[var(--text)]"
                      : "text-[var(--text-2)]",
                    index === 1 ? "bg-[var(--accent-soft)]" : "",
                  ].join(" ")}
                >
                  <ComparisonValue value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {comparison.note && (
      <p className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 text-sm leading-relaxed text-[var(--text-2)]">
        {comparison.note}
      </p>
    )}
  </section>
);

/* -------------------------------------------------------------- agenda */

const TimelineBlock = ({ timeline }: { timeline: BudgetTimeline }) => (
  <section className="flex flex-col gap-6">
    <SectionHeading
      eyebrow="Agenda"
      title={timeline.title}
      description={timeline.description}
    />

    <ol className="relative flex flex-col gap-0 border-l border-[var(--border)] pl-6 sm:pl-8">
      {timeline.steps.map((step) => (
        <li key={step.title} className="relative pb-8 last:pb-0">
          <span
            className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-base)] sm:-left-[2.1rem]"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip--square font-[var(--font-mono)]">{step.period}</span>
            {step.owner && <span className="chip">{step.owner}</span>}
          </div>
          <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed">{step.detail}</p>
        </li>
      ))}
    </ol>
  </section>
);

/* ------------------------------------------------------------ secciones */

const toneStyles: Record<NonNullable<BudgetSection["tone"]>, string> = {
  default: "border-[var(--border)]",
  note: "border-[var(--accent-border)] bg-[var(--accent-soft)]",
  warn: "border-[rgba(251,191,36,0.38)] bg-[rgba(251,191,36,0.07)]",
};

const SectionCard = ({ section }: { section: BudgetSection }) => (
  <article className={`rounded-xl border p-6 ${toneStyles[section.tone ?? "default"]}`}>
    <h3 className="text-lg font-semibold">{section.title}</h3>
    {section.description && <p className="mt-3 leading-relaxed">{section.description}</p>}
    {section.items && (
      <ul className="mt-4 space-y-2.5">
        {section.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[var(--text-2)]">
            <Bullet />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )}
    {section.groups && (
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {section.groups.map((group) => (
          <div
            key={group.title}
            className="rounded-lg border border-[var(--border)] bg-[rgba(148,163,184,0.04)] p-5"
          >
            <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-bright)]">
              {group.title}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[var(--text-2)]">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )}
  </article>
);

/* ------------------------------------------------------------------ cta */

const CtaBlock = ({ cta }: { cta: BudgetCta }) => (
  <section className="rounded-2xl border border-[var(--accent-border)] bg-[var(--surface-hover)] p-6 sm:p-8">
    <h2 className="text-2xl font-bold">{cta.title}</h2>
    {cta.description && (
      <p className="mt-3 max-w-[62ch] leading-relaxed">{cta.description}</p>
    )}
    {cta.steps && cta.steps.length > 0 && (
      <ol className="mt-6 flex flex-col gap-3">
        {cta.steps.map((step, index) => (
          <li key={step} className="flex items-start gap-3 text-[var(--text-2)]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent-bright)]">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    )}
    {cta.buttonLabel && cta.buttonHref && (
      <a
        className="btn btn--primary pdf-hide mt-7"
        href={cta.buttonHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        {cta.buttonLabel}
      </a>
    )}
  </section>
);

/* ----------------------------------------------------------------- page */

export default function BudgetPage({ data }: BudgetPageProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden px-5 py-12">
      <AmbientBackground />
      <FloatingWhatsappButton />
      <div className="relative z-10">
        <div className="surface-card mx-auto flex w-full max-w-5xl flex-col gap-12 p-6 sm:p-9">
          <header className="flex flex-col gap-3 text-center">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              Presupuesto digital
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl">{data.title}</h1>
            {data.intro && (
              <p className="mx-auto mt-2 max-w-[66ch] leading-relaxed">{data.intro}</p>
            )}
          </header>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoItem label="Cliente" value={data.client} />
            <InfoItem label="Desarrollador" value={data.developer} />
            <InfoItem label="Fecha" value={data.date} />
            <InfoItem label="Validez" value={data.validity} />
          </section>

          <section className="rounded-xl border border-[var(--border)] p-6">
            <h2 className="mb-5 text-lg font-semibold">Resumen del Proyecto</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoItem label="Tipo de proyecto" value={data.summary.projectType} />
              {data.summary.totalValue && (
                <InfoItem label="Valor total" value={data.summary.totalValue} />
              )}
              <InfoItem label="Plazo estimado" value={data.summary.estimatedTimeline} />
              {data.summary.paymentSchedule && (
                <InfoItem label="Pago" value={data.summary.paymentSchedule} />
              )}
            </div>
          </section>

          {data.sections.length > 0 && (
            <section className="flex flex-col gap-6">
              {data.sectionsTitle && (
                <SectionHeading eyebrow="Alcance" title={data.sectionsTitle} />
              )}
              <div className="flex flex-col gap-6">
                {data.sections.map((section) => (
                  <SectionCard key={section.title} section={section} />
                ))}
              </div>
            </section>
          )}

          {data.plans && data.plans.length > 0 && (
            <section className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="Opciones"
                title={data.plansTitle ?? "Opciones de contratación"}
                description={data.plansDescription}
              />
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {data.plans.map((plan) => (
                  <PlanCard key={plan.tag} plan={plan} />
                ))}
              </div>
            </section>
          )}

          {data.comparison && <ComparisonBlock comparison={data.comparison} />}

          {data.timeline && <TimelineBlock timeline={data.timeline} />}

          {data.closingSections && data.closingSections.length > 0 && (
            <section className="flex flex-col gap-6">
              {data.closingSectionsTitle && (
                <SectionHeading eyebrow="Condiciones" title={data.closingSectionsTitle} />
              )}
              <div className="flex flex-col gap-6">
                {data.closingSections.map((section) => (
                  <SectionCard key={section.title} section={section} />
                ))}
              </div>
            </section>
          )}

          {data.cta && <CtaBlock cta={data.cta} />}

          <footer className="rounded-xl border border-[var(--border)] bg-[var(--surface-hover)] p-6 text-center text-[var(--text-2)]">
            <p>
              Gaspar Maximiliano Rambo <span className="font-semibold">| Apps & Web Developer</span>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
