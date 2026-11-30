__d(
  "AdsGenericFilterOperatorConfigUtil",
  ["AdsGenericFilterOperatorConfig", "err"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = Object.keys(r("AdsGenericFilterOperatorConfig"))
        .map(function (e) {
          return r("AdsGenericFilterOperatorConfig")[e];
        })
        .find(function (t) {
          return e === t.operator;
        });
      if (t != null) return t;
      throw r("err")('Invalid operator "%s"', e);
    }
    l.getConfigByOperator = e;
  },
  98,
);
