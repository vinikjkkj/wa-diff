__d(
  "MAIBASendClientContext",
  [
    "MAIBACampaignPlannerMode",
    "MAIBAClientContextUtils",
    "MAIBAR23CreationThreadStore",
    "applyAxonRoutingToEntrypointContext",
    "applyMAIBAPageIdentityToClientContext",
    "getPromptIdForEntrypoint",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      try {
        return r("MAIBAClientContextUtils").getClientContextSync(e, t);
      } catch (e) {
        return null;
      }
    }
    async function s(t, n, o, a) {
      o === void 0 && (o = !1);
      var i = e(t, n);
      return i != null
        ? i
        : o
          ? r("MAIBAClientContextUtils").getPartialClientContextSync(t, n)
          : await r("MAIBAClientContextUtils").getClientContext(t, n, a);
    }
    async function u(e) {
      var t = m(await s(e.adAccountID, e.messageType), e);
      return c(r("applyMAIBAPageIdentityToClientContext")(t));
    }
    function c(e) {
      var t = e.inlined_context,
        n = t == null ? void 0 : t.entrypoint_client_context,
        r = n == null ? void 0 : n.ad_object_ids;
      return t == null || n == null || r == null
        ? e
        : babelHelpers.extends({}, e, {
            inlined_context: babelHelpers.extends({}, t, {
              entrypoint_client_context: babelHelpers.extends({}, n, {
                ad_object_ids: r.filter(Boolean),
              }),
            }),
          });
    }
    function d(e) {
      var t, n, a;
      return (t =
        (n = (a = e.entrypointContext) == null ? void 0 : a.prompt_id) != null
          ? n
          : r("getPromptIdForEntrypoint")(e.entrypoint)) != null
        ? t
        : o("MAIBACampaignPlannerMode").isCampaignPlannerActive()
          ? o("MAIBAR23CreationThreadStore").MAIBA_R23_E2E_ENTRY_PROMPT_ID
          : null;
    }
    function m(e, t) {
      var n,
        a,
        i,
        l = e.inlined_context;
      if (
        l == null ||
        (t.entrypointContext == null &&
          t.entrypoint == null &&
          !o("MAIBACampaignPlannerMode").isCampaignPlannerActive())
      )
        return e;
      var s = r("applyAxonRoutingToEntrypointContext")(
        babelHelpers.extends({}, t.entrypointContext, {
          additional_info:
            (n =
              (a = t.entrypointContext) == null ? void 0 : a.additional_info) !=
            null
              ? n
              : (i = l.entrypoint_client_context) == null
                ? void 0
                : i.additional_info,
          entrypoint: t.entrypoint != null ? t.entrypoint : null,
          prompt_id: d(t),
        }),
        t.cmoAxonRoutingEnabled === !0,
      );
      return babelHelpers.extends({}, e, {
        inlined_context: babelHelpers.extends({}, l, {
          entrypoint_client_context: s,
        }),
      });
    }
    ((l.resolveClientContext = s),
      (l.resolveMAIBASendClientContext = u),
      (l.sanitizeClientContextAdObjectIDs = c),
      (l.resolveEntrypointPromptID = d),
      (l.applyEntrypointContextToClientContext = m));
  },
  98,
);
