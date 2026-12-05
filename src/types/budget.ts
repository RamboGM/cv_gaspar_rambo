export type BudgetSummary = {
  projectType: string;
  totalValue?: string;
  estimatedTimeline: string;
  paymentSchedule?: string;
};

export type BudgetSection = {
  title: string;
  description?: string;
  items?: string[];
  /** Subgrupos con título propio, para desgloses largos. */
  groups?: { title: string; items: string[] }[];
  /** "note" resalta el bloque con el acento; "warn" lo marca como advertencia. */
  tone?: "default" | "note" | "warn";
};

/** Una de las alternativas contratables que se muestran como columnas. */
export type BudgetPlan = {
  /** Etiqueta corta: "Opción A", "Opción B"... */
  tag: string;
  name: string;
  /** Una línea que explica para quién es esta opción. */
  pitch: string;
  price: string;
  priceNote?: string;
  /** Costo recurrente asociado al plan. */
  recurring?: string;
  recurringNote?: string;
  timeline: string;
  payment: string;
  features: string[];
  /** Lo que esta opción deja afuera o condiciona. */
  caveats?: string[];
  /** Marca la opción recomendada. */
  recommended?: boolean;
  recommendedLabel?: string;
};

export type BudgetComparisonRow = {
  label: string;
  values: string[];
  /** Resalta la fila (por ejemplo, la del total). */
  emphasis?: boolean;
};

export type BudgetComparison = {
  title: string;
  description?: string;
  columns: string[];
  rows: BudgetComparisonRow[];
  note?: string;
};

export type BudgetTimelineStep = {
  period: string;
  title: string;
  detail: string;
  /** Quién es responsable de ese tramo. */
  owner?: string;
};

export type BudgetTimeline = {
  title: string;
  description?: string;
  steps: BudgetTimelineStep[];
};

export type BudgetCta = {
  title: string;
  description?: string;
  steps?: string[];
  buttonLabel?: string;
  buttonHref?: string;
};

export type Budget = {
  title: string;
  client: string;
  developer: string;
  date: string;
  validity: string;
  /** Bajada opcional que se muestra bajo el título. */
  intro?: string;
  summary: BudgetSummary;
  plans?: BudgetPlan[];
  plansTitle?: string;
  plansDescription?: string;
  comparison?: BudgetComparison;
  timeline?: BudgetTimeline;
  /** Se muestran ANTES de los planes y precios (alcance, requisitos, exclusiones). */
  sections: BudgetSection[];
  /** Título opcional que encabeza el bloque de `sections`. */
  sectionsTitle?: string;
  /** Se muestran DESPUÉS de los planes y precios (condiciones, garantía). */
  closingSections?: BudgetSection[];
  closingSectionsTitle?: string;
  cta?: BudgetCta;
};
