__d(
  "WAWebBizBroadcastLinkedAccountsAction",
  [
    "Promise",
    "WAWebBizBroadcastLinkedAccountsJob",
    "WAWebFetchWithAdAccountToken",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = { fbPageId: null, igHandle: null };
    function u() {
      return o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
        function (t) {
          return t.type === "WAA"
            ? o(
                "WAWebBizBroadcastLinkedAccountsJob",
              ).queryBizBroadcastLinkedAccounts(t.token)
            : (e || (e = n("Promise"))).resolve(s);
        },
      );
    }
    l.fetchBizBroadcastLinkedAccounts = u;
  },
  98,
);
