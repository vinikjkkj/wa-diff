__d(
  "AdsMetadataConnectedSourcesSetSiteLinksSpecLoggerPlugin",
  [
    "AdsAdgroupDraftFragmentStore",
    "AdsConnectedSourcesCatalogEnrollStatusUtils",
    "AdsConnectedSourcesDataProvider",
    "AdsMetadataSiteExtensionDecisionTypes",
    "AdsMetadataSiteLinksDefaultingDecisionUtils",
    "Laminar",
    "SEFunnelLogger",
    "adsUEditorAccountIDSelector",
    "justknobx",
    "userSettingsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = e.siteLinksRequestID;
      n != null &&
        e.adgroupIDs.forEach(function (r) {
          var a, i, l;
          if (!t.includes(r)) {
            var s =
              (a = o(
                "AdsMetadataSiteLinksDefaultingDecisionUtils",
              ).getSiteLinksSpecDefaultingSkipReason(e, r)) != null
                ? a
                : "NO_PROCESSABLE_AD";
            o("SEFunnelLogger").logL1SiteLinkDefaultDecision(
              {
                ad_account_id: e.siteLinksRequestAccountID,
                adgroup_id: r,
                object_level: "ad_level",
                raw_object_creation_source:
                  e.siteLinksRequestRawObjectCreationSource,
              },
              o("AdsMetadataSiteExtensionDecisionTypes").blockSEDecision(
                s,
                o(
                  "AdsMetadataSiteExtensionDecisionTypes",
                ).createSEDecisionInputResolution(
                  "not_required",
                  "not_required",
                ),
                { blockingReasonsExhaustive: !1 },
              ),
              {
                decision_source: "existing_post_offer",
                is_defaulting_eligible:
                  ((i = e.siteLinksSpec) == null || (i = i.first()) == null
                    ? void 0
                    : i.is_defaulting_eligible) === !0,
                recommendation_type: e.defaultOnType,
                se_default_enabled: !1,
                site_links_request_id: n,
                source_url: (l = e.defaultOnURL) != null ? l : e.sourceURL,
              },
            );
          }
        });
    }
    var s = {
        log: function (n) {
          var t = o(
            "AdsMetadataSiteLinksDefaultingDecisionUtils",
          ).getProcessedSiteLinksSpecDefaultingAdgroupIDs(n);
          if ((e(n, t), t.length !== 0)) {
            var a = r("justknobx")._("850"),
              i = function () {
                return a
                  ? o(
                      "AdsConnectedSourcesCatalogEnrollStatusUtils",
                    ).isCatalogDefaultedOn(
                      r("AdsConnectedSourcesDataProvider")().pluginState,
                    )
                    ? "defaulted_on"
                    : "unavailable"
                  : "not_required";
              },
              l = n.adgroupIDs.length > 1;
            return o("Laminar").withFluxSelectors(
              {
                accountID: r("adsUEditorAccountIDSelector"),
                userSettings: r("userSettingsSelector"),
              },
              function (e, n, a) {
                var s,
                  u = a.accountID,
                  c = a.userSettings,
                  d = o(
                    "AdsMetadataSiteLinksDefaultingDecisionUtils",
                  ).getSiteLinksSpecDefaultingEvaluation(n, u, c, i);
                if (d.shouldLog) {
                  var m = n.seSessionLogFields,
                    p =
                      n.isUnseenCreativeSetupDefault === !0
                        ? {
                            decision_id: o(
                              "SEFunnelLogger",
                            ).getSiteLinksDefaultDecisionID(
                              (s = r("AdsConnectedSourcesDataProvider")()
                                .pluginState) == null
                                ? void 0
                                : s.siteLinksDefaultingDecision,
                            ),
                          }
                        : {};
                  t.forEach(function (e) {
                    var t,
                      a,
                      i,
                      s,
                      u,
                      c,
                      _ = o(
                        "AdsMetadataSiteLinksDefaultingDecisionUtils",
                      ).getSiteLinksSpecDefaultingFormatOffDecision(n, e),
                      f =
                        _ != null
                          ? babelHelpers.extends({}, d.logFields, {
                              se_default_enabled: !1,
                            })
                          : d.logFields,
                      g = babelHelpers.extends(
                        {
                          adgroup_id: e,
                          object_level: "ad_level",
                          raw_object_creation_source: r(
                            "AdsAdgroupDraftFragmentStore",
                          ).sourceSelector(e),
                        },
                        l ? { object_creation_source: "bulk_edit" } : {},
                      ),
                      h = babelHelpers.extends(
                        {},
                        f,
                        o("SEFunnelLogger").getSEGKBlocklistFields(),
                        {
                          ai_relevancy_session_id:
                            (t = m == null ? void 0 : m.sessionID) != null
                              ? t
                              : null,
                          ai_relevancy_session_input_version:
                            (a = m == null ? void 0 : m.inputVersion) != null
                              ? a
                              : null,
                          ai_relevancy_strategy_id:
                            (i = m == null ? void 0 : m.strategyID) != null
                              ? i
                              : null,
                          ai_relevancy_strategy_type:
                            (s = m == null ? void 0 : m.strategyType) != null
                              ? s
                              : null,
                        },
                        p,
                        {
                          decision_source:
                            n.isUnseenCreativeSetupDefault === !0
                              ? "unseen_creative_setup_close"
                              : "set_site_links_spec",
                          is_defaulting_eligible:
                            ((u = n.siteLinksSpec) == null ||
                            (u = u.first()) == null
                              ? void 0
                              : u.is_defaulting_eligible) === !0,
                          recommendation_type: n.defaultOnType,
                          site_links_request_id: n.siteLinksRequestID,
                          source_url:
                            (c = n.defaultOnURL) != null ? c : n.sourceURL,
                        },
                      );
                    o("SEFunnelLogger").logL1SiteLinkDefaultDecision(
                      g,
                      _ != null ? _ : d.decision,
                      h,
                    );
                  });
                }
              },
            )(void 0, n);
          }
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
