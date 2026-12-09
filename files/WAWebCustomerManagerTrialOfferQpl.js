__d(
  "WAWebCustomerManagerTrialOfferQpl",
  [
    "WAWebBackendErrors",
    "WAWebCustomerManagerAccessQplOutcome",
    "WAWebCustomerManagerQplAttempt",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 12e4;
    function s() {
      var t = c(r("qpl")._(450239161, "3820"), "apply", e);
      return {
        acceptTerms: function (n) {
          var e = c(r("qpl")._(450248685, "3821"), "save");
          return n().then(
            function () {
              e == null || e.end("success");
            },
            function (n) {
              var r =
                n instanceof o("WAWebBackendErrors").ServerStatusCodeError;
              throw (
                r
                  ? e == null || e.end("failure", "request_failed")
                  : e == null || e.end("unknown"),
                u(t, r),
                n
              );
            },
          );
        },
        startTrial: function (n) {
          var e = c(r("qpl")._(450234011, "3822"), "apply");
          return n().then(
            function (n) {
              return (
                o(
                  "WAWebCustomerManagerAccessQplOutcome",
                ).endCustomerManagerAccessQpl(e, n.state),
                o(
                  "WAWebCustomerManagerAccessQplOutcome",
                ).endCustomerManagerAccessQpl(t, n.state),
                n
              );
            },
            function (n) {
              var r =
                n instanceof o("WAWebGraphQLServerError").GraphQLServerError ||
                n instanceof
                  o("WAWebFetchWithAdAccountToken").FetchAdAccountTokenError;
              throw (u(e, r), u(t, r), n);
            },
          );
        },
      };
    }
    function u(e, t) {
      t
        ? o(
            "WAWebCustomerManagerAccessQplOutcome",
          ).failCustomerManagerAccessQpl(e)
        : e == null || e.end("unknown");
    }
    function c(e, t, n) {
      return o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
        e,
        { action: t, scope: "server_ack" },
        n,
      );
    }
    l.startCustomerManagerTrialOfferQpl = s;
  },
  98,
);
