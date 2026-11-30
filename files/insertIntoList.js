__d(
  "insertIntoList",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n) {
      var r = e;
      if (n === r.count())
        t.forEach(function (e) {
          r = r.push(e);
        });
      else if (n === 0)
        t.reverse().forEach(function (e) {
          r = r.unshift(e);
        });
      else {
        var o = r.slice(0, n),
          a = r.slice(n);
        r = o.concat(t, a).toList();
      }
      return r;
    }
    a.exports = e;
  },
  null,
);
