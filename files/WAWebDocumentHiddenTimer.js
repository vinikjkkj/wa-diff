__d(
  "WAWebDocumentHiddenTimer",
  [],
  function (t, n, r, o, a, i) {
    function e() {
      var e = 0,
        t = document.hidden ? self.performance.now() : null,
        n = function () {
          var n = self.performance.now();
          if (document.hidden) {
            t == null && (t = n);
            return;
          }
          t != null && ((e += n - t), (t = null));
        };
      return (
        document.addEventListener("visibilitychange", n),
        function () {
          document.removeEventListener("visibilitychange", n);
          var r = t,
            o = r != null ? self.performance.now() - r : 0;
          return Math.round(e + o);
        }
      );
    }
    i.startDocumentHiddenTimer = e;
  },
  66,
);
