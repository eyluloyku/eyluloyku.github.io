import { profile } from "@/content/profile";
import { cn, withBasePath } from "@/lib/utils";

interface Props {
  className?: string;
  children?: React.ReactNode;
}

/** Downloads the CV PDF from `public/`. */
export function CvLink({ className, children = "CV" }: Props) {
  return (
    <a
      href={withBasePath(profile.cv.href)}
      download={profile.cv.downloadName}
      type="application/pdf"
      className={cn(className)}
    >
      {children}
      <span className="sr-only"> (PDF)</span>
    </a>
  );
}
