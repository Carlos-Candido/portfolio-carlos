type SectionHeadingProps = Readonly<{
  eyebrow: string;
  title: string;
  description?: string;
}>;

export const SectionHeading = ({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) => (
  <header className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {description ? <p className="section-description">{description}</p> : null}
  </header>
);
