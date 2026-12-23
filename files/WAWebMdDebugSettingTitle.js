__d(
  "WAWebMdDebugSettingTitle",
  ["WAWebText.react", "WDSVars.stylex", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.title;
      return s.jsx("div", {
        style: { marginBottom: o("WDSVars.stylex").WDSVars.spacingHalfPlus },
        children: s.jsx(o("WAWebText.react").WAWebTextSectionTitle, {
          marginBottom: 8,
          children: t,
        }),
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
