__d(
  "getMAIBADefaultClientContext",
  [
    "AdAccountId",
    "AdsAIContextLightweightUtils",
    "MAIBACommerceManagerPageContext",
    "MAIBAInlinedContext",
    "MAIBAVisualContextAdObjectData",
    "MAIBAVisualContextSurfaceData",
    "extractMAIBAViewFilters",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
        "MAIBAWAManagerJourneySnapshotRegistry",
      ).__setRef("getMAIBADefaultClientContext"),
      s = "maiba:trigger_send_journey";
    function u(t, n) {
      var a,
        i,
        l,
        u,
        c = o("AdAccountId").getAdAccountId(t),
        d = o(
          "AdsAIContextLightweightUtils",
        ).getAdsAIClientContextWithoutAssetsInfo(c),
        m = r("extractMAIBAViewFilters")(),
        p = o("MAIBAVisualContextSurfaceData").getALSurfaceData(),
        _ = (a = e.getModuleIfRequired()) == null ? void 0 : a.getSnapshot(),
        f = o(
          "MAIBACommerceManagerPageContext",
        ).getMAIBACommerceManagerPageContext(),
        g = babelHelpers.extends({}, p == null ? void 0 : p.metadata);
      (_ != null && (g[s] = _),
        f != null &&
          (g[
            o(
              "MAIBACommerceManagerPageContext",
            ).COMMERCE_MANAGER_PAGE_METADATA_KEY
          ] = f));
      var h =
          _ == null && f == null
            ? p
            : babelHelpers.extends({}, p, { metadata: g }),
        y = o("MAIBAVisualContextAdObjectData").getAdObjectData(
          o("MAIBAVisualContextAdObjectData").LIMIT_OF_CAMPAIGNS,
          o("MAIBAVisualContextAdObjectData").LIMIT_OF_ADGROUPS_PER_CAMPAIGN,
        ),
        C = [].concat(
          (i = y == null ? void 0 : y.adgroup_info_from_selector) != null
            ? i
            : [],
          (l = y == null ? void 0 : y.campaign_group_info_from_selector) != null
            ? l
            : [],
          (u = y == null ? void 0 : y.campaign_info_from_selector) != null
            ? u
            : [],
        ),
        b = o("AdsAIContextLightweightUtils").getOrganizationId(),
        v = o("MAIBAInlinedContext").getInlinedContext(
          babelHelpers.extends(
            {},
            c != null && b == null ? { ad_account_id: c } : null,
            {
              organization_id: b,
              date_range: m == null ? void 0 : m.metrics_date_range,
              metadata: {
                is_user_editing_draft: C.length > 0,
                is_campaign_in_creation:
                  y == null ? void 0 : y.isCampaignInCreation,
              },
              message_type: n,
            },
          ),
        );
      return babelHelpers.extends({}, d, {
        context: { ad_spec: C, visual_context_surface_data: JSON.stringify(h) },
        inlined_context: v,
      });
    }
    l.default = u;
  },
  98,
);
