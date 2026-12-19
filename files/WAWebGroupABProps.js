__d(
  "WAWebGroupABProps",
  ["WALogger", "WAWebGroupABPropsCache", "WAWebGroupABPropsConfigs", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t, n) {
      var a,
        i = o("WAWebGroupABPropsConfigs").ABPropConfigs[n];
      i == null &&
        o("WALogger").ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-abprops] config not defined, config name: ",
              ".",
            ])),
          n,
        );
      var l = i[1],
        u = i[2],
        c = i[3],
        d = u,
        m = o("WAWebGroupABPropsCache").getGetGroupABPropConfigValueImpl();
      if (m == null)
        return (
          r("gkx")("16539") &&
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-abprops] impl must be set before access: ",
                  "",
                ])),
              n,
            ),
          d
        );
      var p = (a = m(t, n)) != null ? a : d;
      return p;
    }
    function c(e, t) {
      if (
        o("WAWebGroupABPropsCache").getGetGroupABPropConfigValueImpl() != null
      )
        return o("WAWebGroupABPropsCache").peekGroupABPropConfig(
          e,
          o("WAWebGroupABPropsConfigs").ABPropConfigs[t][0],
        );
    }
    ((l.getGroupABPropConfigValue = u), (l.peekGroupABPropConfigValue = c));
  },
  98,
);
