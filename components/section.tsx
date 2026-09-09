export function Section({
  label,
  labelNepali,
  title,
  children,
}: {
  label: string;
  labelNepali?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section-block wrap">
      <div className="section-heading">
        <p className="eyebrow">{label}</p>
        {labelNepali && (
          <p className="section-label-nepali" lang="ne">
            {labelNepali}
          </p>
        )}
        <h2>{title}</h2>
      </div>
      <div className="section-content">{children}</div>
    </section>
  );
}
