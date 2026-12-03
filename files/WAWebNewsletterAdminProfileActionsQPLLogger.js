__d(
  "WAWebNewsletterAdminProfileActionsQPLLogger",
  [
    "InsecureRandom",
    "WAWebNewsletterGatingUtils",
    "WAWebQplFlowWrapper",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("qpl")._(1026950611, "3558"),
      s = r("qpl")._(1026959530, "3595"),
      u = r("qpl")._(1026956221, "3743"),
      c = (function () {
        function t(t) {
          var n = t.eventSurface,
            a = t.markerId;
          if (o("WAWebNewsletterGatingUtils").isNewsletterQPLLoggingEnabled()) {
            var i = Math.round(r("InsecureRandom").random() * 1e9),
              l =
                a === 1026950611
                  ? e
                  : a === 1026959530
                    ? s
                    : a === 1026956221
                      ? u
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              a,
                          );
                        })();
            this.$1 = o("WAWebQplFlowWrapper").QPL.markerStart(l, {
              annotations: { int: { surface: n } },
              instanceKey: i,
            });
          }
        }
        var n = t.prototype;
        return (
          (n.logSuccess = function () {
            var e;
            (e = this.$1) == null || e.end(2);
          }),
          (n.logFail = function () {
            var e;
            (e = this.$1) == null || e.end(3);
          }),
          (n.logAbort = function () {
            var e;
            (e = this.$1) == null || e.end(105);
          }),
          t
        );
      })();
    l.WAWebNewsletterAdminProfileActionsQPLLogger = c;
  },
  98,
);
