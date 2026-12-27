__d(
  "RefreshSensitiveActionReviewQuery",
  [
    "BizKitRelayEnvironmentFactory",
    "CurrentUser",
    "RefreshSensitiveActionReviewQuery.graphql",
    "RelayHooks",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0 ? e : (e = n("RefreshSensitiveActionReviewQuery.graphql"));
    function u(e, t, n) {
      (t === void 0 &&
        (t = r("BizKitRelayEnvironmentFactory").getForActorID(
          r("CurrentUser").getAccountID(),
        )),
        r("promiseDone")(
          o("RelayHooks").fetchQuery(t, s, { reviewID: e }).toPromise(),
          n,
        ));
    }
    l.default = u;
  },
  98,
);
