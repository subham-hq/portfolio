import type { Metadata } from "next";
import { Button, PageHeader } from "@/components/primitives";

export const metadata: Metadata = {
  title: "Page not found",
};

/** An error page says what happened and where to go next. Nothing more. */
export default function NotFound() {
  return (
    <div className="page">
      <PageHeader
        title="Page not found"
        lede="There is nothing at this address. If you followed a link here, the page has probably moved."
      />
      <div className="mt-6 flex flex-wrap gap-2">
        <Button href="/" variant="primary">
          Go to the home page
        </Button>
        <Button href="/projects">Projects</Button>
      </div>
    </div>
  );
}
