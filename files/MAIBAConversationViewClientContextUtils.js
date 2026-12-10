__d(
  "MAIBAConversationViewClientContextUtils",
  ["MAIBAClientContextRegistry", "MAIBAClientContextRequestError"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = o(
          "MAIBAClientContextRegistry",
        ).getRegisteredMAIBAClientContextScope(),
        r = e != null ? e : n == null ? void 0 : n.adAccountID;
      return {
        ad_account_id: r,
        context: { ad_spec: [], visual_context_surface_data: "{}" },
        inlined_context: {
          ad_account_id: r != null ? r : "",
          metadata: { is_user_editing_draft: null },
          tool: (t = n == null ? void 0 : n.tool) != null ? t : "UNKNOWN",
        },
      };
    }
    var s = async function (n, a) {
        var t = o(
          "MAIBAClientContextRegistry",
        ).getRegisteredMAIBAClientContextGetter();
        if (t == null) return e(n);
        var i;
        try {
          i = await t(n, a);
        } catch (e) {
          throw new (r("MAIBAClientContextRequestError"))(e);
        }
        return i != null ? i : e(n);
      },
      u = {
        getClientContext: s,
        getClientContextSync: function () {
          return null;
        },
        getMinimalClientContextSync: e,
        getPartialClientContextSync: e,
      },
      c = u;
    l.default = c;
  },
  98,
);
