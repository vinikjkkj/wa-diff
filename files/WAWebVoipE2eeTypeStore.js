__d(
  "WAWebVoipE2eeTypeStore",
  ["WAWebWamEnumE2eeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 8,
      s = new Map(),
      u = null;
    function c(e, t) {
      e !== "" &&
        f(
          e,
          t
            ? o("WAWebWamEnumE2eeType").E2EE_TYPE.PQ
            : o("WAWebWamEnumE2eeType").E2EE_TYPE.DEFAULT,
        );
    }
    function d(e) {
      var t;
      return e == null ? null : (t = s.get(e)) != null ? t : null;
    }
    function m(e) {
      if (!(e == null || e === "" || e === u)) {
        var t = d(u);
        ((u = e), t != null && !s.has(e) && f(e, t));
      }
    }
    function p() {
      return d(u);
    }
    function _() {
      u = null;
    }
    function f(t, n) {
      if ((s.delete(t), s.set(t, n), s.size > e)) {
        var r = s.keys().next().value;
        r != null && s.delete(r);
      }
    }
    function g(e, t) {
      h(e, d(t));
    }
    function h(e, t) {
      t != null && e.groupCallSegmentIdx == null && (e.e2eeType = t);
    }
    function y() {
      (s.clear(), (u = null));
    }
    ((l.recordCallE2eeSessionType = c),
      (l.getCallE2eeType = d),
      (l.noteInProgressCall = m),
      (l.getInProgressCallE2eeType = p),
      (l.resetInProgressCall = _),
      (l.stampCallE2eeType = g),
      (l.stampE2eeType = h),
      (l.resetCallE2eeTypesForTesting = y));
  },
  98,
);
