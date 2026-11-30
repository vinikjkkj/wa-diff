__d(
  "getSUIPopoverUniform.bui",
  [
    "cssVar",
    "BUIPrivateInfoIconSelector",
    "BUIPrivateThemeUtils",
    "BUIPrivateTypeStyles",
    "SUIGlyphIcon.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = o("BUIPrivateThemeUtils").isGeo(e),
        n = t
          ? o("BUIPrivateInfoIconSelector").geoIconSelector
          : o("BUIPrivateInfoIconSelector").classicIconSelector,
        a = o("BUIPrivateTypeStyles").createTypeStyleGetter(e);
      return {
        arrowBoxShadow: "none",
        backgroundColor: "#FFFFFF",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        borderRadius: t ? 8 : 2,
        boxShadow: t ? e.elevation.depth2 : "0 4px 8px rgba(0, 0, 0, 0.1)",
        icon: u.jsx(r("SUIGlyphIcon.react"), {
          srcDefault: n("default"),
          srcHover: n("hover"),
        }),
        footer: { borderTop: "1px solid #DADCDE" },
        showArrow: !t,
        title: {
          typeStyle: a({
            color: "#1C1D1D",
            fontSize: t ? "16px" : "14px",
            fontWeight: "bold",
          }),
        },
        typeStyle: a({
          color: "#1C1D1D",
          fontSize: t ? "14px" : "12px",
          fontWeight: "normal",
        }),
      };
    }
    l.default = c;
  },
  98,
);
