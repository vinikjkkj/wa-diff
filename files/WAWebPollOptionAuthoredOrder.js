__d(
  "WAWebPollOptionAuthoredOrder",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = new Set();
      for (var n of e) {
        var r = n.authoredIndex;
        if (r == null || t.has(r)) return e;
        t.add(r);
      }
      return [].concat(e).sort(function (e, t) {
        var n, r;
        return (
          ((n = e.authoredIndex) != null ? n : 0) -
          ((r = t.authoredIndex) != null ? r : 0)
        );
      });
    }
    i.inAuthoredOrder = e;
  },
  66,
);
