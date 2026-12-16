__d(
  "WAWebCustomerManagerStartTrialMutation",
  [
    "WAPromiseTimeout",
    "WAWebCustomerManagerAccessState",
    "WAWebCustomerManagerStartTrialMutation.graphql",
    "WAWebFetchWithAdAccountToken",
    "WAWebNetworkStatus",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e4,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebCustomerManagerStartTrialMutation.graphql"));
    async function c() {
      var e,
        t = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
          async function (e) {
            return (
              await r("WAWebNetworkStatus").waitIfOffline(),
              o("WAPromiseTimeout").promiseTimeout(
                o("WAWebRelayClient").commitMutation(
                  u,
                  { input: {} },
                  { accessToken: e, environmentType: "facebook" },
                ),
                s,
                "start trial request timed out",
              )
            );
          },
        ),
        n =
          t == null || (e = t.xfb_wa_start_contact_manager_trial) == null
            ? void 0
            : e.access_state;
      return o(
        "WAWebCustomerManagerAccessState",
      ).decodeCustomerManagerAccessStateOrThrow(
        n == null ? void 0 : n.state,
        n == null ? void 0 : n.trial_end_time,
      );
    }
    l.startCustomerManagerTrialOnServer = c;
  },
  98,
);
