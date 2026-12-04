__d(
  "WAWebBizBroadcastLinkedAccounts",
  [
    "WAWebBizBroadcastLinkedAccountsAction",
    "WAWebBusinessBroadcastsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = null;
    function u() {
      if (s != null) return s;
      var t = e;
      return t != null && d(t) ? Promise.resolve(t.accounts) : ((s = c()), s);
    }
    async function c() {
      try {
        var t = await o(
          "WAWebBizBroadcastLinkedAccountsAction",
        ).fetchBizBroadcastLinkedAccounts();
        return (
          (e =
            t.fbPageId != null || t.igHandle != null
              ? { accounts: t, fetchedAtMs: Date.now() }
              : null),
          t
        );
      } finally {
        s = null;
      }
    }
    function d(e) {
      var t = Date.now() - e.fetchedAtMs;
      return (
        t >= 0 &&
        t <
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).getBizBroadcastCreateFromMinRefreshIntervalMs()
      );
    }
    l.getBizBroadcastLinkedAccounts = u;
  },
  98,
);
