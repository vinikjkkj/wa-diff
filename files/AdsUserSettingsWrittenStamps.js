__d(
  "AdsUserSettingsWrittenStamps",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e() {
        ((this.$1 = 0), (this.$2 = new Map()));
      }
      var t = e.prototype;
      return (
        (t.$3 = function (t) {
          var e = this.$2.get(t);
          return (
            e == null &&
              ((e = { read: new Map(), writes: new Map() }), this.$2.set(t, e)),
            e
          );
        }),
        (t.withWrites = function (t, n, r) {
          var e = this.$3(t),
            o = new Map(n != null ? n : e.read);
          return (
            e.writes.forEach(function (e, t) {
              if ((r == null ? void 0 : r.has(t)) !== !0) {
                var n = e[e.length - 1].stamp;
                n == null ? o.delete(t) : o.set(t, n);
              }
            }),
            o
          );
        }),
        (t.record = function (t, n, r) {
          var e = this.$3(t),
            o = ++this.$1,
            a = function (r, a) {
              var t,
                i = (t = n.get(r)) != null ? t : null;
              e.writes.set(r, [].concat(a, [{ stamp: i, writeID: o }]));
            };
          return (
            e.writes.forEach(function (e, t) {
              var o;
              !r.has(t) &&
                ((o = n.get(t)) != null ? o : null) === e[e.length - 1].stamp &&
                a(t, e);
            }),
            r.forEach(function (t) {
              var n;
              return a(t, (n = e.writes.get(t)) != null ? n : []);
            }),
            o
          );
        }),
        (t.settle = function (t, n, r) {
          var e = this.$2.get(t);
          e == null ||
            e.writes.forEach(function (t, o) {
              var a = t.findIndex(function (e) {
                return e.writeID === n;
              });
              if (a !== -1) {
                var i = r
                  ? t.slice(a)
                  : t.filter(function (e) {
                      return e.writeID !== n;
                    });
                i.length === 0 ? e.writes.delete(o) : e.writes.set(o, i);
              }
            });
        }),
        (t.writtenStamps = function (t) {
          var e,
            n = new Map();
          return (
            (e = this.$2.get(t)) == null ||
              e.writes.forEach(function (e, t) {
                n.set(t, e[e.length - 1].stamp);
              }),
            n
          );
        }),
        (t.resolve = function (t, n) {
          return ((this.$3(t).read = n), this.withWrites(t));
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
