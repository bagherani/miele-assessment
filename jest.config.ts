import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  coverageProvider: "v8",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  setupFiles: ["<rootDir>/jest.polyfills.ts"],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testEnvironment: "jsdom",
  testPathIgnorePatterns: [
    "<rootDir>/node_modules/",
    "<rootDir>/.next/",
    "<rootDir>/e2e/",
  ],
  testMatch: [
    "**/__tests__/**/*.[jt]s?(x)",
    "**/?(*.)+(test|spec).[jt]s?(x)",
  ],
};

const resolvedJestConfig = createJestConfig(config);

const jestConfigs = async (): Promise<Config> => {
  const finalConfig = await resolvedJestConfig();

  return {
    ...finalConfig,
    transformIgnorePatterns: [
      "/node_modules/(?!.pnpm)(?!(geist|next/dist/client|next/dist/shared/lib|next/src/client|next/src/shared/lib|msw|@mswjs|until-async)/)",
      "/node_modules[\\\\/]\\.pnpm[\\\\/](?!(geist|next\\+dist\\+client|next\\+dist\\+shared\\+lib|next\\+src\\+client|next\\+src\\+shared\\+lib|msw|@mswjs|until-async)@)(?!.*node_modules[\\\\/](geist|next[\\\\/]dist[\\\\/]client|next[\\\\/]dist[\\\\/]shared[\\\\/]lib|next[\\\\/]src[\\\\/]client|next[\\\\/]src[\\\\/]shared[\\\\/]lib|msw|@mswjs|until-async)[\\\\/])",
      "^.+\\.module\\.(css|sass|scss)$",
    ],
  };
};

export default jestConfigs