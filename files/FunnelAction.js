__d(
  "FunnelAction",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "name",
      l = "payload",
      s = "relative_time",
      u = "tag",
      c = (function () {
        function t(t, n, r, o) {
          var a;
          if (
            ((this.$1 = ((a = {}), (a[e] = t), (a[s] = n), a)), r !== void 0)
          ) {
            var i;
            this.$1 = babelHelpers.extends(
              {},
              this.$1,
              ((i = {}), (i[u] = r), i),
            );
          }
          if (o !== void 0) {
            var c;
            this.$1 = babelHelpers.extends(
              {},
              this.$1,
              ((c = {}), (c[l] = JSON.stringify(o)), c),
            );
          }
        }
        var n = t.prototype;
        return (
          (n.getData = function () {
            return this.$1;
          }),
          t
        );
      })();
    i.default = c;
  },
  66,
);
