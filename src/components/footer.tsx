import { FooterDots } from "@/components/home/footer-dots";
import { PROFILE } from "@/content/profile";

export function Footer() {
  return (
    <footer>
      <div aria-hidden className="bg-border h-px w-full shrink-0" />
      <div className="flex flex-col items-center justify-center py-6">
        <p className="text-foreground/70 text-center text-sm">
          Designed and developed by{" "}
          <a
            href={PROFILE.x}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/90 link-underline font-semibold"
          >
            {PROFILE.name}
          </a>
          <br />© 2026. Built in the open.
        </p>
      </div>
      <div aria-hidden className="bg-border h-px w-full shrink-0" />
      <div className="screen-line-bottom relative w-full py-2">
        <FooterDots />
      </div>
    </footer>
  );
}
