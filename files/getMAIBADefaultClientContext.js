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
        "MAIBAAudienceSendComposerSnapshotRegistry",
      ).__setRef("getMAIBADefaultClientContext"),
      s = r("requireDeferred")(
        "MAIBAWAManagerJourneySnapshotRegistry",
      ).__setRef("getMAIBADefaultClientContext"),
      u = "maiba:trigger_send_journey",
      c = "maiba:audience_send_composer";
    function d(t, n) {
      var a,
        i,
        l,
        d,
        m,
        p = o("AdAccountId").getAdAccountId(t),
        _ = o(
          "AdsAIContextLightweightUtils",
        ).getAdsAIClientContextWithoutAssetsInfo(p),
        f = r("extractMAIBAViewFilters")(),
        g = o("MAIBAVisualContextSurfaceData").getALSurfaceData(),
        h = (a = s.getModuleIfRequired()) == null ? void 0 : a.getSnapshot(),
        y = (i = e.getModuleIfRequired()) == null ? void 0 : i.getSnapshot(),
        C = o(
          "MAIBACommerceManagerPageContext",
        ).getMAIBACommerceManagerPageContext(),
        b = babelHelpers.extends({}, g == null ? void 0 : g.metadata);
      (h != null && (b[u] = h),
        y != null && (b[c] = y),
        C != null &&
          (b[
            o(
              "MAIBACommerceManagerPageContext",
            ).COMMERCE_MANAGER_PAGE_METADATA_KEY
          ] = C));
      var v =
          h == null && y == null && C == null
            ? g
            : babelHelpers.extends({}, g, { metadata: b }),
        S = o("MAIBAVisualContextAdObjectData").getAdObjectData(
          o("MAIBAVisualContextAdObjectData").LIMIT_OF_CAMPAIGNS,
          o("MAIBAVisualContextAdObjectData").LIMIT_OF_ADGROUPS_PER_CAMPAIGN,
        ),
        R = [].concat(
          (l = S == null ? void 0 : S.adgroup_info_from_selector) != null
            ? l
            : [],
          (d = S == null ? void 0 : S.campaign_group_info_from_selector) != null
            ? d
            : [],
          (m = S == null ? void 0 : S.campaign_info_from_selector) != null
            ? m
            : [],
        ),
        L = o("AdsAIContextLightweightUtils").getOrganizationId(),
        E = o("MAIBAInlinedContext").getInlinedContext(
          babelHelpers.extends(
            {},
            p != null && L == null ? { ad_account_id: p } : null,
            {
              organization_id: L,
              date_range: f == null ? void 0 : f.metrics_date_range,
              metadata: {
                is_user_editing_draft: R.length > 0,
                is_campaign_in_creation:
                  S == null ? void 0 : S.isCampaignInCreation,
              },
              message_type: n,
            },
          ),
        );
      return babelHelpers.extends({}, _, {
        context: { ad_spec: R, visual_context_surface_data: JSON.stringify(v) },
        inlined_context: E,
      });
    }
    l.default = d;
  },
  98,
);
