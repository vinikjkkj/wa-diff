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
    l.awaitCustomerManagerQplDraw = e;
  },
  98,
);
