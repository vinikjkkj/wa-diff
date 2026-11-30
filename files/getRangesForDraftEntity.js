__d(
  "getRangesForDraftEntity",
  ["invariant"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = [];
      return (
        e.findEntityRanges(
          function (e) {
            return e.getEntity() === t;
          },
          function (e, t) {
            n.push({ start: e, end: t });
          },
        ),
        n.length || l(0, 1817),
        n
      );
    }
    a.exports = e;
  },
  null,
);
