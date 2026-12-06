let registered = false;

export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || registered) return;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      const missing = !token
        ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN"
        : "NEXT_PUBLIC_POSTHOG_HOST";
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return;
  }

  registered = true;
  try {
    const [sdk, otlp, resources, api] = await Promise.all([
      import("@opentelemetry/sdk-logs"),
      import("@opentelemetry/exporter-logs-otlp-http"),
      import("@opentelemetry/resources"),
      import("@opentelemetry/api-logs"),
    ]);

    const provider = new sdk.LoggerProvider({
      resource: resources.resourceFromAttributes({
        "service.name": "nextjs-crash-course",
      }),
      processors: [
        new sdk.BatchLogRecordProcessor({
          exporter: new otlp.OTLPLogExporter({
            url: new URL("/i/v1/logs", host).href,
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            timeoutMillis: 2_000,
          }),
          exportTimeoutMillis: 3_000,
        }),
      ],
    });

    if (process.env.NEXT_RUNTIME === "nodejs") {
      const { default: nodeProcess } = await import("node:process");
      nodeProcess.once("beforeExit", () => {
        void provider.shutdown().catch(() => {});
      });
    }

    provider.getLogger("posthog-app").emit({
      severityNumber: api.SeverityNumber.INFO,
      body: "Next.js Node runtime initialized",
    });
  } catch {
    if (process.env.NODE_ENV !== "production") {
      console.warn("PostHog log capture could not be initialized.");
    }
  }
}
