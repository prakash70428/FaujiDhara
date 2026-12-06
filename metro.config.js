// Metro is the bundler: it packs all our files into one bundle for the app.
// withNativeWind teaches Metro to read global.css and turn Tailwind classes into native styles.
const path = require('path');

const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Always load three.js from its ES module build (three.module.js).
//
// Why: on Android/iOS, @react-three/fiber loads `three` with require(), so Metro picked
// three's CommonJS build (three.cjs). That file starts with process.emitWarning(...), a
// Node.js-only function that React Native does not have. The import threw
// "TypeError: undefined is not a function", the plant screen failed to load, and the
// release app closed. The web build already used three.module.js, so it worked there.
// three.cjs is also deprecated upstream. One build for every caller also means one
// copy of three in the bundle.
// three's package "exports" hides its build files from require.resolve, so find the
// package's own entry (build/three.cjs) and take the ES build next to it.
const threeModule = path.join(path.dirname(require.resolve('three')), 'three.module.js');
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'three') {
    return { type: 'sourceFile', filePath: threeModule };
  }
  return defaultResolveRequest
    ? defaultResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: './global.css' });
