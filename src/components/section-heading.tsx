interface SectionHeadingProps {
  title: string;
  alwaysVisible?: boolean;
}

export function SectionHeading({
  title,
  alwaysVisible = false,
}: SectionHeadingProps) {
  return (
    <div
      className={
        alwaysVisible
          ? "sticky top-0 z-20 -mx-6 mb-4 bg-slate-900/75 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-6 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none"
          : "sticky top-0 z-20 -mx-6 mb-4 bg-slate-900/75 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0"
      }
    >
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:text-xs">
        {title}
      </h2>
    </div>
  );
}
