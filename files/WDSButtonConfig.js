__d(
  "WDSButtonConfig",
  [
    "WDSButtonColorCommonConfig.stylex",
    "WDSExtraLargeButtonConfig",
    "WDSHoverStateStyles",
    "cr:3448",
    "cr:3453",
    "cr:3488",
    "cr:3492",
    "cr:3674",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        content: {
          display: "x1lliihq",
          minWidth: "xk8lq53",
          boxSizing: "x9f619",
          borderStartStartRadius: "xt8t1vi",
          borderStartEndRadius: "x1xc408v",
          borderEndEndRadius: "x129tdwq",
          borderEndStartRadius: "x15urzxu",
          $$css: !0,
        },
        item: {
          alignItems: "x6s0dn4",
          display: "x78zum5",
          zIndex: "x1vjfegm",
          $$css: !0,
        },
      },
      s = {
        content: {
          borderTopStyle: "x1ejq31n",
          borderInlineEndStyle: "x18oe1m7",
          borderBottomStyle: "x1sy0etr",
          borderInlineStartStyle: "xstzfhl",
          willChange: "x1so62im",
          transition: "x1syfmzz",
          zIndex: "x1ja2u2z",
          cursor: "x1ypdohk",
          $$css: !0,
        },
        hovered: {
          "::after_borderStartStartRadius": "xfijbtm",
          "::after_borderStartEndRadius": "xfenqrj",
          "::after_borderEndEndRadius": "xgy0gl7",
          "::after_borderEndStartRadius": "x19igvu",
          $$css: !0,
        },
      };
    function u(t, r, a, i, l, s) {
      var u = {};
      switch (t) {
        case "extraLarge": {
          u = o("WDSExtraLargeButtonConfig").getExtraLargeButtonSizeStyles(
            r,
            a,
            i,
            l === "borderless",
          );
          break;
        }
        case "large": {
          switch (l) {
            case "filled":
            case "gray": {
              r && i
                ? (u = n("cr:3488").WDSButtonLargeIconAndLabelFilledStyles)
                : i
                  ? (u = n("cr:3488").WDSButtonLargeLabelOnlyFilledStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3488",
                        ).WDSButtonLargeIconAndDropdownOnlyFilledStyles)
                    : r &&
                      (u = n("cr:3488").WDSButtonLargeIconOnlyFilledStyles);
              break;
            }
            case "tonal": {
              r && i
                ? (u = n("cr:3488").WDSButtonLargeIconAndLabelTonalStyles)
                : i
                  ? (u = n("cr:3488").WDSButtonLargeLabelOnlyTonalStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3488",
                        ).WDSButtonLargeIconAndDropdownOnlyTonalStyles)
                    : r && (u = n("cr:3488").WDSButtonLargeIconOnlyTonalStyles);
              break;
            }
            case "outline": {
              r && i
                ? (u = n("cr:3488").WDSButtonLargeIconAndLabelOutlineStyles)
                : i
                  ? (u = n("cr:3488").WDSButtonLargeLabelOnlyOutlineStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3488",
                        ).WDSButtonLargeIconAndDropdownOnlyOutlineStyles)
                    : r &&
                      (u = n("cr:3488").WDSButtonLargeIconOnlyOutlineStyles);
              break;
            }
            case "borderless": {
              r && i
                ? (u = n("cr:3488").WDSButtonLargeIconAndLabelBorderlessStyles)
                : i
                  ? (u = n("cr:3488").WDSButtonLargeLabelOnlyBorderlessStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3488",
                        ).WDSButtonLargeIconAndDropdownOnlyBorderlessStyles)
                    : r &&
                      (u = n("cr:3488").WDSButtonLargeIconOnlyBorderlessStyles);
              break;
            }
          }
          break;
        }
        case "medium": {
          switch (l) {
            case "filled":
            case "gray": {
              r && i
                ? (u = n("cr:3492").WDSButtonMediumIconAndLabelFilledStyles)
                : i
                  ? (u = n("cr:3492").WDSButtonMediumLabelOnlyFilledStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3492",
                        ).WDSButtonMediumIconAndDropdownOnlyFilledStyles)
                    : r &&
                      (u = n("cr:3492").WDSButtonMediumIconOnlyFilledStyles);
              break;
            }
            case "tonal": {
              r && i
                ? (u = n("cr:3492").WDSButtonMediumIconAndLabelTonalStyles)
                : i
                  ? (u = n("cr:3492").WDSButtonMediumLabelOnlyTonalStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3492",
                        ).WDSButtonMediumIconAndDropdownOnlyTonalStyles)
                    : r &&
                      (u = n("cr:3492").WDSButtonMediumIconOnlyTonalStyles);
              break;
            }
            case "outline": {
              r && i
                ? (u = n("cr:3492").WDSButtonMediumIconAndLabelOutlineStyles)
                : i
                  ? (u = n("cr:3492").WDSButtonMediumLabelOnlyOutlineStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3492",
                        ).WDSButtonMediumIconAndDropdownOnlyOutlineStyles)
                    : r &&
                      (u = n("cr:3492").WDSButtonMediumIconOnlyOutlineStyles);
              break;
            }
            case "borderless": {
              r && i
                ? (u = n("cr:3492").WDSButtonMediumIconAndLabelBorderlessStyles)
                : i
                  ? (u = n("cr:3492").WDSButtonMediumLabelOnlyBorderlessStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3492",
                        ).WDSButtonMediumIconAndDropdownOnlyBorderlessStyles)
                    : r &&
                      (u =
                        n("cr:3492").WDSButtonMediumIconOnlyBorderlessStyles);
              break;
            }
          }
          break;
        }
        case "small": {
          switch (l) {
            case "filled":
            case "gray": {
              r && i
                ? (u = n("cr:3674").WDSButtonSmallIconAndLabelFilledStyles)
                : i
                  ? (u = n("cr:3674").WDSButtonSmallLabelOnlyFilledStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3674",
                        ).WDSButtonSmallIconAndDropdownOnlyFilledStyles)
                    : r &&
                      (u = n("cr:3674").WDSButtonSmallIconOnlyFilledStyles);
              break;
            }
            case "tonal": {
              r && i
                ? (u = n("cr:3674").WDSButtonSmallIconAndLabelTonalStyles)
                : i
                  ? (u = n("cr:3674").WDSButtonSmallLabelOnlyTonalStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3674",
                        ).WDSButtonSmallIconAndDropdownOnlyTonalStyles)
                    : r && (u = n("cr:3674").WDSButtonSmallIconOnlyTonalStyles);
              break;
            }
            case "outline": {
              r && i
                ? (u = n("cr:3674").WDSButtonSmallIconAndLabelOutlineStyles)
                : i
                  ? (u = n("cr:3674").WDSButtonSmallLabelOnlyOutlineStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3674",
                        ).WDSButtonSmallIconAndDropdownOnlyOutlineStyles)
                    : r &&
                      (u = n("cr:3674").WDSButtonSmallIconOnlyOutlineStyles);
              break;
            }
            case "borderless": {
              r && i
                ? (u = n("cr:3674").WDSButtonSmallIconAndLabelBorderlessStyles)
                : i
                  ? (u = n("cr:3674").WDSButtonSmallLabelOnlyBorderlessStyles)
                  : r && a
                    ? (u =
                        n(
                          "cr:3674",
                        ).WDSButtonSmallIconAndDropdownOnlyBorderlessStyles)
                    : r &&
                      (u = n("cr:3674").WDSButtonSmallIconOnlyBorderlessStyles);
              break;
            }
          }
          break;
        }
      }
      return {
        content: [e.content, u.content],
        item: [e.item, u.item],
        pressed: [u.pressed],
        addOnEnd: [u.addOnEnd],
        addOnStart: [u.addOnStart],
        horizontalContainer: u.horizontalContainer,
        children: u.children,
      };
    }
    function c(e, t, r, a, i, l, u) {
      var c = {};
      switch (e) {
        case "filled": {
          switch (t) {
            case "default": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonFilledDefaultColorStyles;
              break;
            }
            case "destructive": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonFilledDestructiveColorStyles;
              break;
            }
            case "media": {
              c = n("cr:3448").WDSButtonFilledMediaColorStyles;
              break;
            }
          }
          break;
        }
        case "tonal": {
          switch (t) {
            case "default": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonTonalDefaultColorStyles;
              break;
            }
            case "destructive": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonTonalDestructiveColorStyles;
              break;
            }
            case "media": {
              c = n("cr:3448").WDSButtonTonalMediaColorStyles;
              break;
            }
          }
          break;
        }
        case "gray": {
          switch (t) {
            case "default": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonGrayDefaultColorStyles;
              break;
            }
            case "destructive": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonGrayDestructiveColorStyles;
              break;
            }
            case "media": {
              c = n("cr:3448").WDSButtonTonalMediaColorStyles;
              break;
            }
          }
          break;
        }
        case "outline": {
          switch (t) {
            case "default": {
              c = n("cr:3448").WDSButtonOutlineDefaultColorStyles;
              break;
            }
            case "destructive": {
              c = n("cr:3448").WDSButtonOutlineDestructiveColorStyles;
              break;
            }
            case "media": {
              c = n("cr:3448").WDSButtonOutlineMediaColorStyles;
              break;
            }
          }
          break;
        }
        case "borderless": {
          switch (t) {
            case "default": {
              r === !0 && a === !1
                ? (c = o(
                    "WDSButtonColorCommonConfig.stylex",
                  ).WDSButtonBorderlessDefaultIconOnlyColorStyles)
                : (c = o(
                    "WDSButtonColorCommonConfig.stylex",
                  ).WDSButtonBorderlessDefaultColorStyles);
              break;
            }
            case "destructive": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonBorderlessDestructiveColorStyles;
              break;
            }
            case "media": {
              c = o(
                "WDSButtonColorCommonConfig.stylex",
              ).WDSButtonBorderlessMediaColorStyles;
              break;
            }
          }
          break;
        }
      }
      var d = !i && !l;
      return {
        xstyleConfig: {
          pressable: [
            s.content,
            d &&
              o("WDSHoverStateStyles").WDSComponentHoverStateStyles.WDSButton,
            c.pressable,
            c.pressableOverlay,
          ],
          pressableDisabled: [c.pressableDisabled],
          pressableHovered: [s.hovered, c.pressableHovered],
          pressablePressed: [c.pressablePressed, s.hovered, c.pressableHovered],
        },
      };
    }
    function d(e, t, r, o) {
      return n("cr:3453").getButtonFontColorStyles(e, t, r);
    }
    var m = {
      icon28: { height: "x1fgtraw", width: "xgd8bvy", $$css: !0 },
      icon24: { height: "xxk0z11", width: "xvy4d1p", $$css: !0 },
      icon20: { height: "x1qx5ct2", width: "xw4jnvo", $$css: !0 },
    };
    function p(e, t) {
      switch (e) {
        case "large":
          return t ? [24, m.icon24] : [20, m.icon20];
        case "medium":
          return t ? [24, m.icon24] : [20, m.icon20];
        case "small":
          return [20, m.icon20];
        case "extraLarge":
          return [28, m.icon28];
      }
    }
    ((l.getButtonSizeStyles = u),
      (l.getButtonColorStyles = c),
      (l.getButtonFontColor = d),
      (l.getButtonIconSizeAndStyle = p));
  },
  98,
);
