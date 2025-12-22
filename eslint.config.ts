import baseConfig from "@kcsommers/web-tooling/eslint/base";
import typescriptConfig from "@kcsommers/web-tooling/eslint/typescript";

const config = [...baseConfig(), ...typescriptConfig()];

export default config;
