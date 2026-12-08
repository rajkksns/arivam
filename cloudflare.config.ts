import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    "name": "arivam",
    "compatibilityDate": "2026-12-07",
    "observability": {
      "enabled": true,
      "traces": {
        "enabled": true
      }
    },
    "assets": {
      "notFoundHandling": "single-page-application"
    }
  }
} satisfies CloudflareConfig;
