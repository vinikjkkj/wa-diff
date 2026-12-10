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
    var e = 12e4,
      s = 9e4;
    function u() {
      var t = m(r("qpl")._(450239161, "3820"), "apply", e);
      return {
        acceptTerms: function (n) {
          var e = m(r("qpl")._(450248685, "3821"), "save");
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
                d(t, r),
                n
              );
            },
          );
        },
        startTrial: function (n) {
          var e = m(r("qpl")._(450234011, "3822"), "apply");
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
              throw (d(e, r), d(t, r), n);
            },
          );
        },
      };
    }
    function c() {
      var e = m(r("qpl")._(450240482, "3842"), "apply", s);
      return function (t) {
        e == null || e.end(t ? "success" : "unknown");
      };
    }
    function d(e, t) {
      t
        ? o(
            "WAWebCustomerManagerAccessQplOutcome",
          ).failCustomerManagerAccessQpl(e)
        : e == null || e.end("unknown");
    }
    function m(e, t, n) {
      return o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
        e,
        { action: t, scope: "server_ack" },
        n,
      );
    }
    ((l.startCustomerManagerTrialOfferQpl = u),
      (l.startCustomerManagerHistoryShareQpl = c));
  },
  98,
);
