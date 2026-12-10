__d(
  "WAWebCustomerManagerQplDrawReceipt",
  ["WAWebCustomerManagerQplAttempt", "WAWebCustomerManagerUiQplGeometry"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r = null;
      function a() {
        var i;
        if (((r = null), !!e.isActive())) {
          var l = t();
          if (
            l == null ||
            !o(
              "WAWebCustomerManagerUiQplGeometry",
            ).isCustomerManagerElementDrawReady(l)
          ) {
            r = self.requestAnimationFrame(a);
            return;
          }
          n == null || n();
          var s =
            (i = o(
              "WAWebCustomerManagerQplAttempt",
            ).captureCustomerManagerQplTimestamp(!1)) != null
              ? i
              : Number.NaN;
          (e.point("ui_ready", s), e.end("success", void 0, s));
        }
      }
      return (
        (r = self.requestAnimationFrame(a)),
        function () {
          r != null && (self.cancelAnimationFrame(r), (r = null));
        }
      );
    }
    function s(e, t) {
      var n = null;
      function r() {
        if (((n = null), !!e.isActive()))
          e: {
            var a = t();
            if (a === "waiting") {
              n = self.requestAnimationFrame(r);
              break e;
            }
            if (a === "drawn") {
              var i;
              e.end(
                "success",
                void 0,
                (i = o(
                  "WAWebCustomerManagerQplAttempt",
                ).captureCustomerManagerQplTimestamp(!1)) != null
                  ? i
                  : Number.NaN,
              );
              break e;
            }
            if (a === "gone") {
              e.end("cancelled");
              break e;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                a,
            );
          }
      }
      return (
        (n = self.requestAnimationFrame(r)),
        function () {
          n != null && (self.cancelAnimationFrame(n), (n = null));
        }
      );
    }
    ((l.awaitCustomerManagerQplDraw = e), (l.awaitCustomerManagerQplFrame = s));
  },
  98,
);
