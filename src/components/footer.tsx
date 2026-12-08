import type { PortfolioData } from "@/types/portfolio";

interface FooterProps {
  footer: PortfolioData["footer"];
}

export function Footer({ footer }: FooterProps) {
  return (
    <footer
      id="site-footer"
      className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0"
    >
      <p>
        {footer.attributionPrefix}
        <a
          href={footer.inspiredByUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium text-slate-400 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-sm"
        >
          {footer.inspiredByName}
        </a>
        .
      </p>
    </footer>
  );
}
