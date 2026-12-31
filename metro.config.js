// Learn more https://docs.expo.dev/guides/customizing-metro
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Support bundled 3D glTF/GLB models and devotional audio assets
config.resolver.assetExts.push('glb', 'gltf', 'wav');

// Redirect bare `three` imports/requires (including inside @react-three/fiber/native)
// to Three.js's ESM bundle (`three.module.js`) instead of `three.cjs`, which calls
// Node's `process.emitWarning()` and crashes on React Native / Hermes where
// `process.emitWarning` is undefined. This also guarantees a single Three.js instance.
const threeEsmPath = path.resolve(
  __dirname,
  'node_modules/three/build/three.module.js'
);
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'three') {
    return {
      filePath: threeEsmPath,
      type: 'sourceFile',
    };
  }
  if (defaultResolveRequest) {
    return defaultResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
