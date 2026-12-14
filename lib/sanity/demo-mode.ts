type DemoEnvironment = {
  nodeEnv?: string;
  demoMode?: string;
  productionMode?: string;
};

export function isDemoContentEnabled({
  nodeEnv = process.env.NODE_ENV,
  demoMode = process.env.PORTFOLIO_DEMO_MODE,
  productionMode = process.env.PORTFOLIO_DEMO_CONTENT_IN_PRODUCTION,
}: DemoEnvironment = {}): boolean {
  if (demoMode !== "true") {
    return false;
  }

  return (
    nodeEnv !== "production" || productionMode === "true"
  );
}
