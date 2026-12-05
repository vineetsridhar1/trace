import ExpoModulesCore
import UIKit

public final class TraceFoldModule: Module {
  public func definition() -> ModuleDefinition {
    Name("TraceFold")

    Constant("isAvailable") {
      #if compiler(>=6.4)
      if #available(iOS 27.1, *) {
        return true
      }
      #endif
      return false
    }

    View(TraceFoldView.self) {
      Events("onFoldChange")
    }
  }
}

final class TraceFoldView: ExpoView {
  let onFoldChange = EventDispatcher()
  private var lastFold: CGRect?

  override func didMoveToWindow() {
    super.didMoveToWindow()
    setNeedsUpdateConstraints()
  }

  override func updateConstraints() {
    // UIKit invalidates this pass when a reserved region becomes active or inactive.
    reportFold()
    super.updateConstraints()
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    reportFold()
  }

  override func safeAreaInsetsDidChange() {
    super.safeAreaInsetsDidChange()
    setNeedsLayout()
  }

  private func reportFold() {
    #if compiler(>=6.4)
    guard #available(iOS 27.1, *), window != nil, !bounds.isEmpty else { return }
    let fold = reservedRegions(kind: .division).first?.frame
    guard fold != lastFold else { return }
    lastFold = fold

    if let fold {
      onFoldChange(["fold": [
        "x": fold.minX, "y": fold.minY, "width": fold.width, "height": fold.height,
      ]])
    } else {
      onFoldChange(["fold": NSNull()])
    }
    #endif
  }
}
