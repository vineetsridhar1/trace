const { withPodfile } = require("expo/config-plugins");

const POST_INSTALL = `    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_config|
        build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.1'
      end
    end`;

module.exports = function withIosPodDeploymentTarget(config) {
  return withPodfile(config, (mod) => {
    const postInstallEnd = "    )\n  end\nend";
    if (!mod.modResults.contents.includes(postInstallEnd)) {
      throw new Error("The Expo Podfile template changed. Update the deployment-target plugin.");
    }

    mod.modResults.contents = mod.modResults.contents.replace(
      postInstallEnd,
      `    )\n${POST_INSTALL}\n  end\nend`,
    );
    return mod;
  });
};
