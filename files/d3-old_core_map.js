__d(
  "d3-old/core/map",
  ["d3-old/core/class"],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/class")._class,
      l = function (t) {
        var e = new s();
        for (var n in t) e.set(n, t[n]);
        return e;
      };
    function s() {}
    e(s, {
      has: function (t) {
        return u + t in this;
      },
      get: function (t) {
        return this[u + t];
      },
      set: function (t, n) {
        return (this[u + t] = n);
      },
      remove: function (t) {
        return ((t = u + t), t in this && delete this[t]);
      },
      keys: function () {
        var e = [];
        return (
          this.forEach(function (t) {
            e.push(t);
          }),
          e
        );
      },
      values: function () {
        var e = [];
        return (
          this.forEach(function (t, n) {
            e.push(n);
          }),
          e
        );
      },
      entries: function () {
        var e = [];
        return (
          this.forEach(function (t, n) {
            e.push({ key: t, value: n });
          }),
          e
        );
      },
      forEach: function (t) {
        for (var e in this)
          e.charCodeAt(0) === c && t.call(this, e.substring(1), this[e]);
      },
    });
    var u = "\0",
      c = u.charCodeAt(0);
    ((l._Map = s), (a.exports = l));
  },
  null,
);
