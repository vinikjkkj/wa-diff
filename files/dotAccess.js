__d(
  "dotAccess",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n) {
      var r = t.split("."),
        o = e;
      do {
        var a = r.shift();
        o = o[a] || (n && (o[a] = {}));
      } while (r.length && o);
      return o;
    }
    i.default = e;
  },
  66,
);
