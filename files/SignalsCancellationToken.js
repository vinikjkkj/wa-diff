__d(
  "SignalsCancellationToken",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e() {
        this.isCanceled = !1;
      }
      var t = e.prototype;
      return (
        (t.resume = function () {
          this.isCanceled = !1;
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
