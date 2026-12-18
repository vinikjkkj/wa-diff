__d(
  "WAWebVoipE2eeTypeStore",
  ["WAWebWamEnumE2eeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 8,
      s = new Map();
    function u(t, n) {
      if (
        t !== "" &&
        (s.delete(t),
        s.set(
          t,
          n
            ? o("WAWebWamEnumE2eeType").E2EE_TYPE.PQ
            : o("WAWebWamEnumE2eeType").E2EE_TYPE.DEFAULT,
        ),
        s.size > e)
      ) {
        var r = s.keys().next().value;
        r != null && s.delete(r);
      }
    }
    function c(e) {
      var t;
      return e == null ? null : (t = s.get(e)) != null ? t : null;
    }
    function d(e, t) {
      var n = c(t);
      n != null && e.groupCallSegmentIdx == null && (e.e2eeType = n);
    }
    function m() {
      s.clear();
    }
    ((l.recordCallE2eeSessionType = u),
      (l.getCallE2eeType = c),
      (l.stampCallE2eeType = d),
      (l.resetCallE2eeTypesForTesting = m));
  },
  98,
);
