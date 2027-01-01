__d(
  "DGWPinger",
  ["IDGWLoggingContext"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(e, t, n, r) {
        ((this.$1 = e),
          (this.$4 = t),
          (this.$5 = n),
          (this.$6 = r),
          (this.$3 = !1));
      }
      var t = e.prototype;
      return (
        (t.$7 = function () {
          var e = this;
          this.$3
            ? (this.$6.bumpODSKey(
                o("IDGWLoggingContext").DGWLoggingComponent.PINGER,
                "timeout_fired.reset",
              ),
              (this.$3 = !1),
              this.$4(),
              this.$6.bumpODSKey(
                o("IDGWLoggingContext").DGWLoggingComponent.PINGER,
                "timeout.newtimeout",
              ),
              (this.$2 = globalThis.setTimeout(function () {
                e.$7();
              }, this.$1)))
            : (this.$6.bumpODSKey(
                o("IDGWLoggingContext").DGWLoggingComponent.PINGER,
                "timeout_fired.disconnect",
              ),
              this.$5());
        }),
        (t.reset = function () {
          var e = this;
          this.$3 = !0;
          var t = this.$2;
          (t != null &&
            (this.$6.bumpODSKey(
              o("IDGWLoggingContext").DGWLoggingComponent.PINGER,
              "reset",
            ),
            globalThis.clearTimeout(t),
            (this.$2 = null)),
            this.$1 > 0 &&
              (this.$6.bumpODSKey(
                o("IDGWLoggingContext").DGWLoggingComponent.PINGER,
                "reset.newtimeout",
              ),
              (this.$2 = globalThis.setTimeout(function () {
                e.$7();
              }, this.$1))));
        }),
        (t.cancel = function () {
          var e = this.$2;
          e != null &&
            (this.$6.bumpODSKey(
              o("IDGWLoggingContext").DGWLoggingComponent.PINGER,
              "canceled",
            ),
            globalThis.clearTimeout(e),
            (this.$2 = null));
        }),
        e
      );
    })();
    l.DGWPinger = e;
  },
  98,
);
