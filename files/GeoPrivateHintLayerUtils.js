__d(
  "GeoPrivateHintLayerUtils",
  [
    "GeoIcon.react",
    "GeoStatusIcon.react",
    "geoIPMGatingUtils",
    "meta-brand-block-circle-filled-12",
    "meta-brand-diagonal-line-padlock-filled-12",
    "meta-brand-exclamation-triangle-filled-12",
    "meta-brand-vertical-line-padlock-filled-12",
    "react",
    "useGeoTheme",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = {
        root: {
          boxSizing: "x9f619",
          maxWidth: "x8psv46",
          overflowWrap: "xj0a0fe",
          $$css: !0,
        },
        nuxMaxWidth: { maxWidth: "x147nn3l", $$css: !0 },
        icon: {
          display: "x78zum5",
          verticalAlign: "x1uuroth",
          pointerEvents: "x67bb7w",
          $$css: !0,
        },
        infoTooltipContainer: { flexShrink: "x2lah0s", $$css: !0 },
        relativePosition: { position: "x1n2onr6", $$css: !0 },
      },
      c = o("geoIPMGatingUtils").shouldShowNewBrandingStatusIcon();
    function d(e) {
      switch (e) {
        case "policy-restriction":
          return "error";
        case "disabled-restriction":
        case "normal":
          return "info";
        default:
          return e;
      }
    }
    function m(e) {
      if (e == null || e === "normal") return null;
      switch (e) {
        case "error":
          return c
            ? s.jsx(r("GeoStatusIcon.react"), { size: 12, status: "error" })
            : s.jsx(r("GeoIcon.react"), {
                color: "warning",
                icon: o("meta-brand-block-circle-filled-12")
                  .metaBrandBlockCircleStopFilled12,
              });
        case "warning":
          return c
            ? s.jsx(r("GeoStatusIcon.react"), { size: 12, status: "warning" })
            : s.jsx(r("GeoIcon.react"), {
                color: "warning",
                icon: o("meta-brand-exclamation-triangle-filled-12")
                  .metaBrandExclamationTriangleCautionTriangleFilled12,
              });
        case "policy-restriction":
          return s.jsx(r("GeoIcon.react"), {
            color: "warning",
            icon: o("meta-brand-diagonal-line-padlock-filled-12")
              .metaBrandDiagonalLinePadlockFilled12,
          });
        case "disabled-restriction":
          return s.jsx(r("GeoIcon.react"), {
            color: "warning",
            icon: o("meta-brand-vertical-line-padlock-filled-12")
              .metaBrandVerticalLinePadlockDisabledRestrictionFilled12,
          });
        default:
          return null;
      }
    }
    var p = {
      borderWidth: {
        borderTopStyle: "x13fuv20",
        borderInlineEndStyle: "x18b5jzi",
        borderBottomStyle: "x1q0q8m5",
        borderInlineStartStyle: "x1t7ytsu",
        borderTopWidth: "xamhcws",
        borderInlineEndWidth: "x1alpsbp",
        borderBottomWidth: "xlxy82",
        borderInlineStartWidth: "xyumdvf",
        $$css: !0,
      },
    };
    function _(e) {
      var t = r("useGeoTheme")(),
        n = t.selectBorderColor,
        o = t.selectBorderRadius,
        a = t.selectElevation,
        i = t.selectFont,
        l = t.selectStaticBackgroundColor,
        s = t.selectTextColor,
        c = e === "nux" || e === "mediaNux";
      return [
        u.root,
        o({ context: "content" }),
        a({ level: 3 }),
        i({ size: "value" }),
        l({ surface: "content" }),
        s({ color: "value" }),
        c && n({ color: "onboarding", isMuted: !0 }),
        c && p.borderWidth,
        c && u.relativePosition,
        c && a({ level: 4 }),
        c && u.nuxMaxWidth,
      ];
    }
    function f(e) {
      var t = e.isPositionVertical,
        n = e.popoverType,
        o = r("useGeoTheme")(),
        a = o.selectSpacing,
        i = n === "nux" || n === "mediaNux";
      return [
        t &&
          a({
            context: "control",
            bounds: "internal",
            target: "fine",
            positions: ["vertical"],
          }),
        !t &&
          a({
            context: "control",
            bounds: "internal",
            target: "normal",
            positions: ["horizontal"],
          }),
        t &&
          i &&
          a({
            context: "container",
            bounds: "internal",
            relation: "component",
            positions: ["vertical"],
          }),
        !t &&
          i &&
          a({
            context: "control",
            bounds: "internal",
            target: "coarse",
            positions: ["horizontal"],
          }),
      ];
    }
    function g() {
      var e = r("useGeoTheme")(),
        t = e.selectSpacing;
      return [
        t({
          context: "component",
          bounds: "external",
          relation: "unrelated",
          positions: ["start"],
        }),
      ];
    }
    function h() {
      var e = r("useGeoTheme")(),
        t = e.selectSpacing;
      return [
        u.icon,
        t({
          context: "component",
          bounds: "external",
          relation: "related",
          positions: ["horizontal"],
        }),
      ];
    }
    function y(e) {
      var t = e.type,
        n = r("useGeoTheme")(),
        o = n.selectSpacing,
        a = [
          o({
            context: "control",
            bounds: "internal",
            target: "fine",
            positions: ["vertical"],
          }),
          o({
            context: "control",
            bounds: "internal",
            target: "normal",
            positions: ["horizontal"],
          }),
        ],
        i = [
          u.infoTooltipContainer,
          o({
            context: "container",
            bounds: "internal",
            relation: "component",
          }),
        ];
      return t === "simpleTooltip" ? a : i;
    }
    ((l.getStatus = d),
      (l.getStatusIcon = m),
      (l.useLayerContentStyle = _),
      (l.useLayerContentContainerStyle = f),
      (l.useCloseButtonStyle = g),
      (l.useIconStyle = h),
      (l.useTooltipContainerStyle = y));
  },
  98,
);
