__d(
  "WAWebCustomerManagerProfileDetailQpl",
  [
    "WAJids",
    "WAWebCustomerManagerProfileApiQplCategory",
    "WAWebCustomerManagerQplAttempt",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    function s(e, t, n) {
      var r = o("WAJids").validateLidUserJid(e) != null ? u() : null;
      if (r == null) return n();
      var a = function () {
        (r.annotate == null || r.annotate({ responseCompleteness: "unknown" }),
          r.end("cancelled"));
      };
      return (
        t.addEventListener("abort", a),
        n().then(
          function (e) {
            return (
              t.removeEventListener("abort", a),
              r.annotate == null ||
                r.annotate({
                  responseCompleteness: "complete",
                  returnedCount: e == null ? 0 : 1,
                }),
              r.end("success"),
              e
            );
          },
          function (e) {
            throw (
              t.removeEventListener("abort", a),
              r.annotate == null ||
                r.annotate({ responseCompleteness: "unknown" }),
              r.end(
                "failure",
                o(
                  "WAWebCustomerManagerProfileApiQplCategory",
                ).customerProfileReadErrorCategory(e),
              ),
              e
            );
          },
        )
      );
    }
    function u() {
      return o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
        r("qpl")._(450237693, "3847"),
        {
          action: "apply",
          loadScope: "targeted",
          requestKind: "profile_detail",
          scope: "requested_data",
        },
        e,
      );
    }
    l.timeCustomerProfileDetailRead = s;
  },
  98,
);
