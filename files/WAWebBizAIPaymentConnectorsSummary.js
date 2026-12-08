__d(
  "WAWebBizAIPaymentConnectorsSummary",
  ["WAWebBizAIIntegrationHubHelpers", "WAWebBizAiPluginsForSurfaceQuery"],
  function (t, n, r, o, a, i, l) {
    var e = { connectedCount: null };
    function s(t, n, r) {
      var a;
      if (
        (t == null || (a = t.meta_ai_biz_agent_wa_plugins_for_surface) == null
          ? void 0
          : a.plugins) == null
      )
        return e;
      var i = o("WAWebBizAiPluginsForSurfaceQuery")
        .normalizePlugins(t)
        .filter(function (e) {
          return (
            e.productCategories.includes("PAYMENTS") &&
            o("WAWebBizAIIntegrationHubHelpers").isPluginShownOnWeb(e, n, r)
          );
        });
      return i.length === 0
        ? null
        : {
            connectedCount: i.filter(function (e) {
              return e.isConnected;
            }).length,
          };
    }
    l.getPaymentConnectorsSummary = s;
  },
  98,
);
