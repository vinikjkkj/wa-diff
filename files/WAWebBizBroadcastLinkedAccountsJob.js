__d(
  "WAWebBizBroadcastLinkedAccountsJob",
  [
    "WAWebBizBroadcastLinkedAccountsJobQuery.graphql",
    "WAWebRelayClient",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var a,
        i,
        l,
        s = await o("WAWebRelayClient").fetchQuery(
          e !== void 0
            ? e
            : (e = n("WAWebBizBroadcastLinkedAccountsJobQuery.graphql")),
          {},
          { accessToken: t, environmentType: "facebook" },
        ),
        c =
          s == null || (a = s.xfb_wa_biz_linked_accounts) == null
            ? void 0
            : a.linked_accounts;
      if (c == null)
        throw r("err")("Linked accounts response has no linked accounts");
      return {
        fbPageId: u((i = c.fb_page) == null ? void 0 : i.id),
        igHandle: u((l = c.ig_professional) == null ? void 0 : l.ig_handle),
      };
    }
    function u(e) {
      return e == null || e === "" ? null : e;
    }
    l.queryBizBroadcastLinkedAccounts = s;
  },
  98,
);
