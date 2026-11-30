__d(
  "LRUCache",
  ["SmallQueue"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(e) {
        ((this.$1 = new Map()),
          (this.$2 = e),
          (this.$3 = new (r("SmallQueue"))()));
      }
      var t = e.prototype;
      return (
        (t.set = function (t, n) {
          if (
            (this.$1.set(t, n),
            this.$3.enqueue(t),
            this.$3.getLength() > this.$2)
          ) {
            var e = this.$3.dequeue();
            e != null && this.$1.delete(e);
          }
        }),
        (t.get = function (t) {
          var e = this.$1.get(t);
          return e === void 0 ? null : e;
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
