import type { Request } from "express";

export const CLIENT_ROUTES = ["/", "/admin", "/diagnostics", "/demo-video"];

const SEO_LANDING_START = "<!-- SEO_LANDING_START -->";
const SEO_LANDING_END = "<!-- SEO_LANDING_END -->";

function escapeHtmlAttribute(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function configuredOrigin(): string | undefined {
  const value = process.env.PUBLIC_BASE_URL;
  if (!value) {
    return undefined;
  }

  try {
    return new URL(value).origin;
  } catch {
    return undefined;
  }
}

function requestOrigin(req: Request): string {
  const forwardedProtocol = req.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const forwardedHost = req.get("x-forwarded-host")?.split(",")[0]?.trim();
  const protocol = forwardedProtocol || req.protocol;
  const host = forwardedHost || req.get("host");

  return host ? `${protocol}://${host}` : `${protocol}://localhost`;
}

export function getCanonicalUrl(req: Request): string {
  return `${configuredOrigin() || requestOrigin(req)}/`;
}

export function renderClientDocument(template: string, req: Request, includeLandingContent: boolean): string {
  const canonicalUrl = getCanonicalUrl(req);
  const origin = new URL(canonicalUrl).origin;
  let document = template.replace(
    '<link rel="canonical" href="https://canonical.invalid/" />',
    `<link rel="canonical" href="${escapeHtmlAttribute(canonicalUrl)}" />`,
  ).replaceAll("https://canonical.invalid", escapeHtmlAttribute(origin));

  if (!includeLandingContent) {
    document = document
      .replace(new RegExp(`${SEO_LANDING_START}[\\s\\S]*?${SEO_LANDING_END}`), "")
      .replace(
        "</head>",
        '    <meta name="robots" content="noindex, nofollow, noarchive" />\n  </head>',
      );
  }

  return document;
}