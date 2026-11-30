__d(
  "AdsBiddingUtils",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 1,
      u = 1;
    function c() {
      return e;
    }
    function d() {
      return u;
    }
    function m(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("the minimum number", e),
        s._param("the maximum number", t),
      ]);
    }
    function p(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("the minimum number", e),
        s._param("the maximum number", t),
      ]);
    }
    ((l.getMinCPRGValue = c),
      (l.getMinBidCapValue = d),
      (l.getInvalidCPRGValueInputDescription = m),
      (l.getInvalidBidCapValueInputDescription = p));
  },
  226,
);
