/**
 * Metro configuration for the Kyro mobile app.
 *
 * Two concerns live here, and both are load-bearing:
 *
 * 1. Workspace resolution. The app lives in a pnpm workspace and the
 *    shared packages (`@kyro/design-tokens`, `@kyro/types`, …) live in
 *    `packages/`, linked into the app by workspace symlinks. Metro only
 *    watches the project root by default, so without `watchFolders` it
 *    cannot resolve those symlinks and hot-reloads would miss changes to
 *    shared code. `nodeModulesPaths` is the matching half: pnpm installs
 *    dependencies in a non-hoisted layout, so Metro must look at the
 *    workspace-root `node_modules` when resolving imports from the linked
 *    packages. The app is at the repository root, so the workspace root
 *    is the project root itself; the entries are kept explicit rather
 *    than dropped, so a future move of the app back into a subdirectory
 *    fails loudly here instead of silently losing shared-package
 *    resolution.
 *
 * 2. NativeWind. The `withNativewind` wrapper (from the founder-pushed
 *    scaffold, D-13 revised 8 Dec 2026: NativeWind is the styling
 *    standard from M0) wires the Tailwind v4 stylesheet (`global.css`,
 *    project root) into Metro's transformer. The v2 design tokens are
 *    wired into the Tailwind theme via `@theme` in that file.
 */
const { getDefaultConfig } = require('expo/metro-config');
const { withNativewind } = require('nativewind/metro');
const path = require('path');

const projectRoot = __dirname;
// The app is the workspace root in this repository (see point 1 above).
const workspaceRoot = projectRoot;

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [path.resolve(workspaceRoot, 'node_modules')];

module.exports = withNativewind(config);
