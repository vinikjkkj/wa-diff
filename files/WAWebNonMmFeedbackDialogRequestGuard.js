__d(
  "WAWebNonMmFeedbackDialogRequestGuard",
  ["WAWebModalManager"],
  function (t, n, r, o, a, i, l) {
    var e = ["open_modal", "open_media", "open_alert", "open_support"];
    function s() {
      var t = !1,
        n = function () {
          t = !0;
        };
      return (
        e.forEach(function (e) {
          o("WAWebModalManager").ModalManager.on(e, n);
        }),
        function () {
          return (
            e.forEach(function (e) {
              o("WAWebModalManager").ModalManager.off(e, n);
            }),
            !t
          );
        }
      );
    }
    l.watchForModalRequests = s;
  },
  98,
);
