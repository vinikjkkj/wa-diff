__d(
  "AdsMediaSourcingSpecEnrollmentReplyUtils",
  ["areEqual"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n, o) {
      if (!Array.isArray(t) || !Array.isArray(n) || !Array.isArray(o)) return t;
      var a = n.filter(function (t) {
        return !o.some(function (n) {
          return (e || (e = r("areEqual")))(n, t);
        });
      });
      if (a.length === 0) return t;
      var i = t.filter(function (t) {
        return !a.some(function (n) {
          return (e || (e = r("areEqual")))(n, t);
        });
      });
      return i.length === 0 || i.length === t.length ? t : i;
    }
    l.mergeMediaSourcingSpecReply = s;
  },
  98,
);
