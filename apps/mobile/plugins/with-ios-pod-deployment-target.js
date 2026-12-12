const { withPodfile } = require("expo/config-plugins");

const deploymentTarget = "15.1";

module.exports = function withIosPodDeploymentTarget(config) {
  return withPodfile(config, (mod) => {
    const hook = `    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_configuration|
        build_configuration.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${deploymentTarget}'
      end
    end`;
    const postInstallEnd = /(\n  end\n)end\s*$/;

    if (mod.modResults.contents.includes(hook)) return mod;
    if (!postInstallEnd.test(mod.modResults.contents)) {
      throw new Error("The Expo Podfile template changed. Update the iOS deployment target plugin.");
    }

    mod.modResults.contents = mod.modResults.contents.replace(postInstallEnd, `\n${hook}$1end`);
    return mod;
  });
};
