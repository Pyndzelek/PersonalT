// Remember to add the path to this plugin in app.json under the "plugins" array:
// "plugins": [
//   "./plugins/withMonorepoPodfile"
// ]

const { withDangerousMod } = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

module.exports = function withMonorepoPodfile(config) {
  return withDangerousMod(config, [
    "ios",
    async (config) => {
      const podfilePath = path.join(
        config.modRequest.platformProjectRoot,
        "Podfile",
      );

      const monorepoRoot = path.resolve(config.modRequest.projectRoot, "../..");

      // Absolute path to the node binary running prebuild right now
      const nodeBinary = process.execPath;
      // Directory containing node (e.g. /Users/admin/.nvm/versions/node/v22.17.0/bin)
      const nodeBinDir = path.dirname(nodeBinary);

      let contents = fs.readFileSync(podfilePath, "utf-8");

      // 1. Inject PATH fix at the very top of the Podfile so ALL subsequent
      //    shell backtick calls inside autolinking scripts can find `node`
      const pathPatch = `
# --- monorepo patch: ensure node is on PATH for all scripts ---
ENV['PATH'] = "#{ENV['PATH']}:${nodeBinDir}"
# --------------------------------------------------------------

`;
      contents = pathPatch + contents;

      // 2. Patch the top-level require.resolve calls to cd to monorepo root
      //    so packages are resolved from hoisted node_modules
      contents = contents.replace(
        /`node --print "require\.resolve\('expo\/package\.json'\)"`/g,
        `\`cd "${monorepoRoot}" && "${nodeBinary}" --print "require.resolve('expo/package.json')"\``,
      );
      contents = contents.replace(
        /`node --print "require\.resolve\('react-native\/package\.json'\)"`/g,
        `\`cd "${monorepoRoot}" && "${nodeBinary}" --print "require.resolve('react-native/package.json')"\``,
      );

      fs.writeFileSync(podfilePath, contents);
      return config;
    },
  ]);
};
