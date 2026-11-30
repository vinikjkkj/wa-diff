__d(
  "AdsL1DefaultProductSetState",
  ["ProductSetDataProvider", "fetchProductSetHostname", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      return e;
    }
    function c() {
      return s;
    }
    function d(t) {
      e == null &&
        ((e = t),
        r("ProductSetDataProvider")().get(t),
        s == null &&
          r("promiseDone")(
            r("fetchProductSetHostname")({ productSetID: t }),
            function (e) {
              e != null && s == null && (s = e);
            },
          ));
    }
    ((l.getProductSetForAPCAL1Defaulting = u),
      (l.getProductSetHostnameForAPCAL1Defaulting = c),
      (l.setL1DefaultProductSet = d));
  },
  98,
);
