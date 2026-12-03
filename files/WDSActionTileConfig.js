__d(
  "WDSActionTileConfig",
  ["WDSActionTileDefaultConfig.stylex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      label: {
        width: "xh8yej3",
        display: "x78zum5",
        justifyContent: "xl56j7k",
        $$css: !0,
      },
    };
    function s(e) {
      var t;
      return {
        content: [
          (t = o("WDSActionTileDefaultConfig.stylex")).sharedSizeStyles.content,
          t.WDSActionTileBorderless.content,
        ],
        item: [t.sharedSizeStyles.item, t.WDSActionTileBorderless.item],
        container: [
          t.sharedSizeStyles.container,
          t.WDSActionTileBorderless.container,
        ],
      };
    }
    function u() {
      return o("WDSActionTileDefaultConfig.stylex").WDSActionTileIconContainer
        .iconContainer;
    }
    function c() {
      return o("WDSActionTileDefaultConfig.stylex").WDSActionTileIconContainer
        .iconContainerPressed;
    }
    function d() {
      return o("WDSActionTileDefaultConfig.stylex").WDSActionTileIconContainer
        .iconHoverOverlay;
    }
    function m() {
      return o("WDSActionTileDefaultConfig.stylex").WDSActionTileIconContainer
        .iconPressedOverlay;
    }
    function p() {
      return o("WDSActionTileDefaultConfig.stylex").WDSActionTileIconContainer
        .iconStateLayer;
    }
    var _ = { icon24: { height: "xxk0z11", width: "xvy4d1p", $$css: !0 } };
    function f() {
      return [24, _.icon24];
    }
    ((l.WDSActionTileStyles = e),
      (l.getButtonSizeStyles = s),
      (l.getIconContainerStyle = u),
      (l.getIconContainerPressedStyle = c),
      (l.getIconHoverOverlayStyle = d),
      (l.getIconPressedOverlayStyle = m),
      (l.getIconStateLayerStyle = p),
      (l.WDSActionTileGlyph = o(
        "WDSActionTileDefaultConfig.stylex",
      ).WDSActionTileGlyph),
      (l.getIconSizeAndStyle = f));
  },
  98,
);
