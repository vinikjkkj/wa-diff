__d(
  "adsMgmtTableSpecializeLevelSpecificPropsForObjectType",
  ["AdsObjectTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        ((e = {}),
        (e[r("AdsObjectTypes").CREATIVE] = r("AdsObjectTypes").ADGROUP),
        e);
    function u(e, t) {
      if (e != null) {
        var n,
          r,
          o = s[t],
          a = o != null ? ((n = e[o]) != null ? n : {}) : {},
          i = (r = e[t]) != null ? r : {};
        return babelHelpers.extends({}, a, i);
      } else return;
    }
    l.default = u;
  },
  98,
);
