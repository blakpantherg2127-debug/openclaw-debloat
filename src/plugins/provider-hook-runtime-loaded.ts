/**
 * Loaded-only provider hook lookups, without the plugin loader.
 *
 * Lean fork: failure classification only consults provider plugins that are already loaded
 * (`registryScope: "loaded"`, which never discovers or loads). Importing `provider-hook-runtime`
 * for that pulled the whole loader composition (`loader-runtime-load`) into every worker that
 * classifies a cron failure, about 12 MB of heap in the long-lived SQLite store worker. This
 * resolver binds the same lookup code to loader callbacks that fail loudly if anything ever asks
 * it to load.
 */
import { isPluginRegistryLoadInFlight } from "./loader-cache.js";
import { createProviderHookRuntime } from "./provider-hook-runtime-core.js";
import { createProviderRegistryResolver } from "./providers.runtime-core.js";

function refuseLoad(): never {
  throw new Error("loaded-only provider hook lookup must not load plugins");
}

const loadedOnlyProviderHooks = createProviderHookRuntime(
  createProviderRegistryResolver({
    loadOpenClawPlugins: refuseLoad,
    resolveRuntimePluginRegistry: refuseLoad,
    isPluginRegistryLoadInFlight,
  }),
);

export const { resolveLoadedProviderRuntimePlugin, resolveLoadedProviderPluginsForHooks } =
  loadedOnlyProviderHooks;
