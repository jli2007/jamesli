"use client";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

// Set localStorage "va-disable" to "1" in a browser to stop it being counted.
const skipped = () => {
  try {
    return !!localStorage.getItem("va-disable");
  } catch {
    return false;
  }
};

export function Analytics() {
  return (
    <VercelAnalytics beforeSend={(event) => (skipped() ? null : event)} />
  );
}
