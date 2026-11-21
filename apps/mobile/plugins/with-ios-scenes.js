const fs = require("node:fs");
const path = require("node:path");
const { withAppDelegate, withInfoPlist } = require("expo/config-plugins");

module.exports = function withIosScenes(config) {
  config = withInfoPlist(config, (mod) => {
    mod.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [
          {
            UISceneConfigurationName: "Default Configuration",
            UISceneDelegateClassName: "$(PRODUCT_MODULE_NAME).TraceSceneDelegate",
          },
        ],
      },
    };
    return mod;
  });

  return withAppDelegate(config, (mod) => {
    const { contents } = mod.modResults;
    if (contents.includes("final class TraceSceneDelegate:")) return mod;

    const startup = /\) -> Bool \{\n    let delegate = ReactNativeDelegate\(\)/;
    const legacyWindow = "window = UIWindow(frame: UIScreen.main.bounds)";
    if (!startup.test(contents) || !contents.includes(legacyWindow)) {
      throw new Error("The Expo AppDelegate template changed. Update the Trace scene plugin.");
    }

    mod.modResults.contents =
      contents
        .replace(
          startup,
          `) -> Bool {
    // Expo's dev launcher needs a key window before its launch subscriber runs.
    return true
  }

  fileprivate func startScene(
    _ scene: UIWindowScene,
    launchOptions: [UIApplication.LaunchOptionsKey: Any]
  ) -> UIWindow {
    let delegate = ReactNativeDelegate()`,
        )
        .replace(
          legacyWindow,
          "let sceneWindow = UIWindow(windowScene: scene)\n    window = sceneWindow",
        )
        .replace("in: window,", "in: sceneWindow,")
        .replace(
          "return super.application(application, didFinishLaunchingWithOptions: launchOptions)",
          "_ = super.application(UIApplication.shared, didFinishLaunchingWithOptions: launchOptions)\n    return sceneWindow",
        ) + fs.readFileSync(path.join(__dirname, "TraceSceneDelegate.swift"), "utf8");
    return mod;
  });
};
