import next from "eslint-config-next";
import { globalIgnores } from "eslint/config";
const config = [...next, globalIgnores(["legacy-src/**", ".next/**", ".next-analytics/**"])];
export default config;
