__d(
  "AdsCreativeSiteLinksAPICallUtils",
  [
    "AdsAPICampaignRecordUtils",
    "AdsCreativeSiteLinksSpec.flow",
    "AdsGraphAPI",
    "AdsInterfacesLogger",
    "AdsMetadataConnectedSourcesSetSiteLinksSpecAction",
    "AdsMetadataConnectedSourcesUtils",
    "AdsMetadataSiteExtensionDecisionTypes",
    "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
    "AdsMgmtPreloadingUtils",
    "AdsSiteLinksExplicitOptOutUtils",
    "AdsUEditorHostIDs",
    "AsyncDataPreloader",
    "FBLogger",
    "JSResource",
    "SEFunnelLogger",
    "SiteLinksRelevancyURLUtils",
    "ads-lib-urllib",
    "getErrorSafe",
    "getExistingPostSiteLinksDefaultOnType",
    "gkx",
    "guid",
    "immutable",
    "isValidURL",
    "justknobx",
    "performanceNow",
    "shouldServeSERelevanceSessionSiteLinks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("JSResource")("AdsUEditorExistingPostSiteLinksApplyCheck").__setRef(
        "AdsCreativeSiteLinksAPICallUtils",
      ),
      u = r("JSResource")("loadAdsCreativePrefilledSiteLinks").__setRef(
        "AdsCreativeSiteLinksAPICallUtils",
      ),
      c = new (r("AsyncDataPreloader"))({
        id: "AdsCreativeManagementSiteLinksPreloader",
      }),
      d = { defaultOnType: null, defaultOnURL: null };
    function m(t) {
      return Math.round((e || (e = r("performanceNow")))() - t);
    }
    function p(t, n, a) {
      a === void 0 && (a = {});
      var l = (e || (e = r("performanceNow")))(),
        s = o(
          "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
        ).fetchWebsiteHighlightsImagePaths(t.account_id, t.url, t.adgroup_id);
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(t.account_id)
        .get({
          fields: [
            R(
              t.url,
              void 0,
              t.promoted_object,
              t.targeting_countries,
              t.page_id,
              t.adgroup_id,
              t.ad_image_hash,
            ),
          ],
          limit: 20,
        })
        .then(function (e) {
          return o(
            "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
          ).removeFetchedWebsiteHighlightsDuplicates(
            L(
              e.site_links_live_crawl,
              t.caller,
              t.adgroup_id,
              t.account_id,
              t.url,
              !1,
              n,
              m(l),
            ),
            s,
          );
        })
        .catch(function (e) {
          var i = r("getErrorSafe")(e);
          if (
            (o("SEFunnelLogger").logL1SiteLinksAPIFail(
              {
                ad_account_id: t.account_id,
                adgroup_id: t.adgroup_id,
                raw_object_creation_source: n,
              },
              {
                caller: t.caller,
                duration_ms: m(l),
                error_message: i == null ? void 0 : i.message,
                source_url: t.url,
              },
            ),
            a.rejectOnError === !0)
          )
            throw i;
          return L(null, t.caller, t.adgroup_id, t.account_id, t.url);
        });
    }
    function _(e, t, n, o, a) {
      var i,
        l = t != null && !r("isValidURL")(t),
        s =
          (i = e.creative) == null || (i = i.creative_sourcing_spec) == null
            ? void 0
            : i.site_links_spec,
        u = s == null || (s == null ? void 0 : s.size) === 0;
      if (l || u) {
        var c;
        r("AdsInterfacesLogger").logOnce({
          data:
            ((c = {}),
            (c.message = JSON.stringify({ sourceUrl: t, newSourceUrl: o })),
            (c.adgroup_id = n),
            (c.caller = a),
            (c.source = l ? "fix" : "update"),
            c),
          eventName: "ads_connected_sources_fix_source_url",
        });
      }
      return (l || u) && t !== o && o != null && o !== "";
    }
    function f(e) {
      var t;
      return (t = r("ads-lib-urllib").cleanupUrl(e != null ? e : "")) != null
        ? t
        : "";
    }
    function g(e) {
      var t, n, r, o;
      if (e == null) return null;
      var a = (t = e.creative) == null ? void 0 : t.creative_sourcing_spec,
        i = a == null ? void 0 : a.site_links_data_consented,
        l =
          (n = e.creative) == null ||
          (n = n.degrees_of_freedom_spec) == null ||
          (n = n.creative_features_spec) == null
            ? void 0
            : n.site_extensions;
      return {
        dataConsentSource:
          i == null || (r = i.action_metadata) == null ? void 0 : r.type,
        dataConsentStatus: i == null ? void 0 : i.enroll_status,
        formatConsentSource:
          l == null || (o = l.action_metadata) == null ? void 0 : o.type,
        formatConsentStatus: l == null ? void 0 : l.enroll_status,
        rawSourceUrl: a == null ? void 0 : a.source_url,
        siteLinksSpec: a == null ? void 0 : a.site_links_spec,
        sourceUrl: f(a == null ? void 0 : a.source_url),
      };
    }
    async function h(e, t) {
      try {
        var n = await u.load(),
          o = n.getAdgroupByID,
          a = await o(e, t);
        return g(a);
      } catch (e) {
        return (
          r("FBLogger")("ads_extensions")
            .catching(r("getErrorSafe")(e))
            .warn("Failed to read Site links state before applying a response"),
          null
        );
      }
    }
    function y(e, t, n) {
      var a, i, l, s;
      if (
        o("AdsSiteLinksExplicitOptOutUtils").hasExplicitSiteLinksOptOut(t) ||
        o("AdsSiteLinksExplicitOptOutUtils").hasExplicitSiteLinksOptOut(n)
      )
        return !1;
      if (t == null || n == null) return !0;
      var u = n.sourceUrl === t.sourceUrl || n.sourceUrl === f(e),
        c =
          (((a = (i = t.siteLinksSpec) == null ? void 0 : i.size) != null
            ? a
            : 0) === 0 &&
            ((l = (s = n.siteLinksSpec) == null ? void 0 : s.size) != null
              ? l
              : 0) === 0) ||
          r("immutable").is(t.siteLinksSpec, n.siteLinksSpec);
      return u && c;
    }
    function C(t, n, a, l, s, c, d, p, _, f, C, b) {
      var E = r("shouldServeSERelevanceSessionSiteLinks")(),
        k = l != null,
        I = k ? g(_) : null,
        T = o("AdsAPICampaignRecordUtils").getOptimizationGoal(t);
      if (E)
        return I != null &&
          !o("SiteLinksRelevancyURLUtils").isSiteLinksRelevancySourceURLCurrent(
            I.sourceUrl,
            n,
          )
          ? Promise.resolve(r("immutable").List())
          : u
              .load()
              .then(async function (e) {
                var t = e.applySESiteLinks,
                  o = e.loadSESiteLinksForApply,
                  i = async function () {
                    return l != null && y(n, I, await h(l, b));
                  },
                  u = await o(
                    {
                      account_id: a,
                      adgroup_id: l,
                      caller: c,
                      page_id: p,
                      promoted_object: s,
                      source_url: n,
                      targeting_countries: d,
                    },
                    b,
                    i,
                  );
                return (
                  l != null &&
                    u.siteLinks.length > 0 &&
                    (await i()) &&
                    (await t(l, u, T, b)),
                  r("immutable").List(u.siteLinks)
                );
              })
              .catch(function (e) {
                return (
                  r("FBLogger")("ads_extensions")
                    .catching(r("getErrorSafe")(e))
                    .warn(
                      "Failed to apply Site Extensions relevance session links",
                    ),
                  r("immutable").List()
                );
              });
      var D = (e || (e = r("performanceNow")))(),
        x = o(
          "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
        ).fetchWebsiteHighlightsImagePaths(a, n, l);
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(a)
        .get({ fields: [R(n, null, s, d, p, l, f)], limit: 20 })
        .then(function (e) {
          return o(
            "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
          ).removeFetchedWebsiteHighlightsDuplicates(
            L(e.site_links_live_crawl, c, l, a, n, !1, C, m(D)),
            x,
          );
        })
        .then(function (e) {
          if (l != null) {
            var t = o(
              "AdsMetadataConnectedSourcesUtils",
            ).getSiteLinksDefaultOnType(e);
            if (t != null) {
              var s = function () {
                r("AdsMetadataConnectedSourcesSetSiteLinksSpecAction").dispatch(
                  {
                    adgroupIDs: [l],
                    siteLinksSpec: e != null ? e : r("immutable").List(),
                    defaultOnType: t,
                    defaultOnURL: n,
                    optimizationGoal: T,
                  },
                  {
                    line: "456",
                    module: "AdsCreativeSiteLinksAPICallUtils.js",
                    moduleID: i.id,
                  },
                );
              };
              if (!k) s();
              else
                return h(l, b).then(function (t) {
                  return (
                    !r("shouldServeSERelevanceSessionSiteLinks")(!0) &&
                      y(n, I, t) &&
                      s(),
                    e
                  );
                });
            } else v(e, a, l, n, C);
          }
          return e;
        })
        .catch(function (e) {
          var t = r("getErrorSafe")(e);
          return (
            o("SEFunnelLogger").logL1SiteLinksAPIFail(
              {
                ad_account_id: a,
                adgroup_id: l,
                raw_object_creation_source: C,
              },
              {
                caller: c,
                duration_ms: m(D),
                error_message: t == null ? void 0 : t.message,
                source_url: n,
              },
            ),
            S(a, l, n, C),
            L(null, c, l, a, n)
          );
        });
    }
    function b(e, t, n, r, a, i, l, s, u, c) {
      var d;
      if (a != null) {
        var m =
          t === "existing_post_offer"
            ? {}
            : o("SEFunnelLogger").getSEGKBlocklistFields();
        o("SEFunnelLogger").logL1SiteLinkDefaultDecision(
          {
            ad_account_id: r,
            adgroup_id: a,
            object_level: "ad_level",
            raw_object_creation_source: l,
          },
          o("AdsMetadataSiteExtensionDecisionTypes").blockSEDecision(
            e,
            o(
              "AdsMetadataSiteExtensionDecisionTypes",
            ).createSEDecisionInputResolution("not_required", "not_required"),
            {
              blockingReasons: [e].concat(c != null ? c : []),
              blockingReasonsExhaustive: !1,
            },
          ),
          babelHelpers.extends(
            {},
            m,
            {
              decision_source: t,
              is_defaulting_eligible:
                (n == null || (d = n.first()) == null
                  ? void 0
                  : d.is_defaulting_eligible) === !0,
              recommendation_type: u != null ? u : null,
              se_default_enabled: !1,
            },
            s != null ? { site_links_request_id: s } : {},
            { source_url: i },
          ),
        );
      }
    }
    function v(e, t, n, r, o, a) {
      b(
        e.size > 0 ? "NOT_DEFAULTING_ELIGIBLE" : "NO_SITE_LINKS",
        "loader_no_default",
        e,
        t,
        n,
        r,
        o,
        a,
      );
    }
    function S(e, t, n, r, o) {
      b("API_FAILED", "loader_api_failure", null, e, t, n, r, o);
    }
    function R(e, t, n, r, o, a, i) {
      return (
        i === void 0 && (i = null),
        "site_links_live_crawl" +
          (e != null && e !== "" ? ".source_url(" + e + ")" : "") +
          (t != null ? ".site_link_recommendation_type(" + t + ")" : "") +
          (n != null
            ? ".promoted_object_spec(" + JSON.stringify(n) + ")"
            : "") +
          (r != null && r.length > 0
            ? ".targeting_countries(" + r.join(",") + ")"
            : "") +
          (o != null ? ".page_id(" + o + ")" : "") +
          (a != null ? ".adgroup_id(" + a + ")" : "") +
          (i != null ? ".ad_image_hash(" + i + ")" : "")
      );
    }
    function L(e, t, n, a, i, l, s, u, c) {
      (a === void 0 && (a = null),
        i === void 0 && (i = null),
        l === void 0 && (l = !1),
        s === void 0 && (s = null),
        u === void 0 && (u = null),
        c === void 0 && (c = null));
      var d =
        e == null
          ? r("immutable").List()
          : r("immutable").List(
              e.map(function (e) {
                return babelHelpers.extends({}, e, {
                  site_link_result_source: o("AdsCreativeSiteLinksSpec.flow")
                    .AdsCreativeSiteLinkResultSource.LEGACY_API,
                });
              }),
            );
      if (e != null) {
        var m,
          p = d.first();
        o("SEFunnelLogger").logL1SiteLinksAPISuccess(
          { ad_account_id: a, adgroup_id: n, raw_object_creation_source: s },
          babelHelpers.extends(
            {
              caller: t,
              duration_ms: u,
              is_defaulting_eligible:
                (p == null ? void 0 : p.is_defaulting_eligible) === !0,
              recommendation_type:
                (m = p == null ? void 0 : p.site_link_recommendation_type) !=
                null
                  ? m
                  : null,
              site_links_count: d.size,
            },
            c != null ? { site_links_request_id: c } : {},
            { source_url: i, is_gql_fetch: l },
          ),
        );
      }
      return d;
    }
    function E(e, t, n, o) {
      var a;
      (n === void 0 && (n = "CONNECTED_SOURCE"),
        r("AdsInterfacesLogger").log({
          data:
            ((a = {}),
            (a.message = JSON.stringify({ siteLinks: o })),
            (a.optimization_goal = null),
            (a.action_type = t),
            (a.adgroup_id = e),
            (a.caller = n),
            (a.subsequent_data = null),
            a),
          eventName: "ads_connected_sources_add_site_links_by_default",
        }));
    }
    function k(e, t, n, r, a) {
      var i;
      o("SEFunnelLogger").logL1SiteLinkDefaultDecision(
        { adgroup_id: e, object_level: "ad_level" },
        t,
        babelHelpers.extends({}, o("SEFunnelLogger").getSEGKBlocklistFields(), {
          decision_source: "creation_default",
          is_defaulting_eligible:
            (r == null || (i = r.first()) == null
              ? void 0
              : i.is_defaulting_eligible) === !0,
          recommendation_type: n,
          se_default_enabled: t.outcome === "allow",
          source_url: a,
        }),
      );
    }
    function I(e, t, n, r) {
      k(
        e,
        o("AdsMetadataSiteExtensionDecisionTypes").allowSEDecision(
          o(
            "AdsMetadataSiteExtensionDecisionTypes",
          ).createSEDecisionInputResolution("not_required", "not_required"),
          { blockingReasonsExhaustive: !1 },
        ),
        t,
        n,
        r,
      );
    }
    function T(e, t, n, r) {
      k(
        e,
        o("AdsMetadataSiteExtensionDecisionTypes").blockSEDecision(
          "GK_BLOCKED",
          o(
            "AdsMetadataSiteExtensionDecisionTypes",
          ).createSEDecisionInputResolution("not_required", "not_required"),
          { blockingReasons: ["GK_BLOCKED"], blockingReasonsExhaustive: !1 },
        ),
        t,
        n,
        r,
      );
    }
    async function D(t, n) {
      var a = (e || (e = r("performanceNow")))(),
        l = o(
          "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
        ).fetchWebsiteHighlightsImagePaths(
          t.account_id,
          t.source_url,
          t.adgroup_id,
        );
      async function s() {
        var e = await o("AdsGraphAPI")
            .get(i.id)
            .adaccount(t.account_id)
            .get({
              fields: [
                A(
                  t.page_id,
                  t.promoted_object,
                  t.source_url,
                  t.targeting_countries,
                  t.adgroup_id,
                ),
              ],
              limit: 20,
            }),
          r = e == null ? void 0 : e.domain_and_site_links,
          s = r == null ? void 0 : r.site_links_spec,
          u = r == null ? void 0 : r.source_url,
          c = u == null || u === "" ? t.source_url : u,
          d = await o(
            "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
          ).removeFetchedWebsiteHighlightsDuplicates(
            L(
              s,
              t.caller,
              t.adgroup_id,
              t.account_id,
              u != null ? u : t.source_url,
              !1,
              n,
              m(a),
            ),
            c === t.source_url
              ? l
              : o(
                  "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
                ).fetchWebsiteHighlightsImagePaths(
                  t.account_id,
                  c,
                  t.adgroup_id,
                ),
          );
        return { source_url: u, site_links_spec: d };
      }
      try {
        return await s();
      } catch (e) {
        var u = r("getErrorSafe")(e);
        return (
          o("SEFunnelLogger").logL1SiteLinksAPIFail(
            {
              ad_account_id: t.account_id,
              adgroup_id: t.adgroup_id,
              raw_object_creation_source: n,
            },
            {
              caller: t.caller,
              duration_ms: m(a),
              error_message: u == null ? void 0 : u.message,
              source_url: t.source_url,
            },
          ),
          { source_url: null, site_links_spec: null }
        );
      }
    }
    var x = new Map(),
      $ = 0;
    function P(e) {
      return o("AdsSiteLinksExplicitOptOutUtils").hasExplicitSiteLinksOptOut(e)
        ? "EXPLICIT_OPT_OUT_AT_START"
        : "AD_CHANGED_SINCE_LOAD";
    }
    function N(e, t, n, r, o, a) {
      return x.get(e) !== t
        ? "SUPERSEDED"
        : r == null && n != null
          ? "AD_NOT_READABLE"
          : y(o != null ? o : "", n, r)
            ? (a == null ? void 0 : a()) === !1
              ? "CALLER_CHECK_FAILED"
              : null
            : P(n);
    }
    async function M(e, t, n, o, a, i, l) {
      var u = t != null && t !== "" ? t : n;
      if (u == null || u === "")
        return (
          r("FBLogger")("ads_extensions").info(
            "Skipped existing-post LLM-judge Site links default: missing website URL",
          ),
          { reason: "MISSING_WEBSITE_URL" }
        );
      var c;
      try {
        c = await s.load();
      } catch (e) {
        return (
          r("FBLogger")("ads_extensions")
            .catching(r("getErrorSafe")(e))
            .warn("Failed to load existing-post Site links resync check"),
          { reason: "APPLY_CHECK_LOAD_FAILED" }
        );
      }
      var d = g(c.getSiteLinksApplyAdgroup(e)),
        m = null,
        p = [];
      if (x.get(e) !== a) m = "SUPERSEDED";
      else if (d == null) m = "AD_NOT_READABLE";
      else if (!y(t != null ? t : "", o, d)) m = P(o);
      else if (
        (i == null || i.shouldApply == null ? void 0 : i.shouldApply()) === !1
      )
        m = "CALLER_CHECK_FAILED";
      else if (
        !c.canApplyExistingPostLLMJudgeSiteLinks(
          e,
          u,
          i == null ? void 0 : i.expectedPostID,
        )
      ) {
        m = "EXISTING_POST_CHECK_FAILED";
        try {
          p = c.getExistingPostLLMJudgeSiteLinksRefusals(
            e,
            u,
            i == null ? void 0 : i.expectedPostID,
          );
        } catch (e) {
          try {
            r("FBLogger")("ads_extensions").warn(
              "Failed to read the existing-post Site links check refusals",
            );
          } catch (e) {}
        }
      }
      return m == null && d != null
        ? (l(d.sourceUrl !== "" ? d.rawSourceUrl : null), null)
        : (r("FBLogger")("ads_extensions").info(
            "Skipped existing-post LLM-judge Site links default: ad changed or has Site links choice",
          ),
          { checkRefusals: p, reason: m != null ? m : "AD_NOT_READABLE" });
    }
    function w(t, n, a, l, s, u, c, d, p) {
      if (r("shouldServeSERelevanceSessionSiteLinks")())
        return Promise.resolve({
          site_links_spec: r("immutable").List(),
          source_url: n,
        });
      var _ = ++$;
      l != null && x.set(l, _);
      var f = l != null ? r("guid")() : null,
        y = function (t, n, r, o, i) {
          return b(t, "existing_post_offer", n, a, l, r, d, f, o, i);
        },
        C = (e || (e = r("performanceNow")))(),
        R = o(
          "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
        ).fetchWebsiteHighlightsImagePaths(a, n, l),
        E = l != null && !r("justknobx")._("7719"),
        k = g(p == null ? void 0 : p.adgroupAtLoadStart),
        I =
          E &&
          o("AdsSiteLinksExplicitOptOutUtils").hasExplicitSiteLinksOptOut(k),
        T = !1;
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(a)
        .get({ fields: [A(c, s, n, null, l)], limit: 20 })
        .then(async function (e) {
          var s = e == null ? void 0 : e.domain_and_site_links,
            c = s == null ? void 0 : s.site_links_spec,
            g = s == null ? void 0 : s.source_url,
            b = g == null || g === "" ? n : g,
            S = L(c, u, l, a, g != null ? g : n, !1, d, m(C), f);
          T = c != null;
          var D = await o(
              "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
            ).removeFetchedWebsiteHighlightsDuplicates(
              S,
              b === n
                ? R
                : o(
                    "AdsMetadataSiteLinkWebsiteHighlightsDedupeLoader",
                  ).fetchWebsiteHighlightsImagePaths(a, b, l),
            ),
            x = { source_url: g, site_links_spec: D },
            $ =
              l != null &&
              (p == null || p.shouldApply == null
                ? void 0
                : p.shouldApply()) !== !1;
          if (
            (l != null && !$ && y("CALLER_CHECK_FAILED", D, g != null ? g : n),
            l != null && $)
          ) {
            var P =
                (p == null ? void 0 : p.isV2DefaultOnOnly) === !0
                  ? o(
                      "getExistingPostSiteLinksDefaultOnType",
                    ).getExistingPostSiteLinksDefaultOnType(D)
                  : o(
                      "AdsMetadataConnectedSourcesUtils",
                    ).getSiteLinksDefaultOnType(D),
              w = o("AdsAPICampaignRecordUtils").getOptimizationGoal(t),
              A =
                (p == null ? void 0 : p.isV2DefaultOnOnly) === !0 &&
                P === "LLM_JUDGE_DEFAULTING";
            if (P != null) {
              var F = function (t) {
                  var e = t != null && t !== "";
                  r(
                    "AdsMetadataConnectedSourcesSetSiteLinksSpecAction",
                  ).dispatch(
                    babelHelpers.extends(
                      {
                        adgroupIDs: [l],
                        siteLinksSpec: D != null ? D : r("immutable").List(),
                        defaultOnType: P,
                        defaultOnURL: e ? t : g,
                        sourceURL: e ? void 0 : g,
                        optimizationGoal: w,
                        siteLinksRequestAccountID: a,
                        siteLinksRequestID: f,
                        siteLinksRequestRawObjectCreationSource: d,
                      },
                      A ? { useStickyAwareFormatDefaultOn: !0 } : {},
                    ),
                    {
                      line: "1095",
                      module: "AdsCreativeSiteLinksAPICallUtils.js",
                      moduleID: i.id,
                    },
                  );
                },
                O = function (t, r) {
                  return y(t, D, g != null ? g : n, P, r);
                };
              if (!E && !A) F();
              else if (I) O("EXPLICIT_OPT_OUT_AT_START");
              else {
                if (A) {
                  var B = await M(l, n, g, k, _, p, F);
                  return (B != null && O(B.reason, B.checkRefusals), x);
                }
                return h(l, r("AdsUEditorHostIDs").EDITING).then(function (e) {
                  var t = N(l, _, k, e, n, p == null ? void 0 : p.shouldApply);
                  return (t != null ? O(t) : F(), x);
                });
              }
            } else v(D, a, l, g != null ? g : n, d, f);
          }
          return x;
        })
        .catch(function (e) {
          var t = r("getErrorSafe")(e);
          return f != null && T
            ? (y("LOADER_ERROR_AFTER_RESPONSE", null, n),
              { source_url: null, site_links_spec: null })
            : (o("SEFunnelLogger").logL1SiteLinksAPIFail(
                {
                  ad_account_id: a,
                  adgroup_id: l,
                  raw_object_creation_source: d,
                },
                babelHelpers.extends(
                  {
                    caller: u,
                    duration_ms: m(C),
                    error_message: t == null ? void 0 : t.message,
                  },
                  f != null ? { site_links_request_id: f } : {},
                  { source_url: n },
                ),
              ),
              S(a, l, n, d, f),
              { source_url: null, site_links_spec: null });
        });
    }
    function A(e, t, n, r, o) {
      var a =
        "domain_and_site_links" +
        (e != null ? ".page_id(" + e + ")" : "") +
        (t != null ? ".promoted_object_spec(" + JSON.stringify(t) + ")" : "") +
        (n != null ? ".source_url(" + n + ")" : "") +
        (r != null && r.length > 0
          ? ".targeting_countries(" + r.join(",") + ")"
          : "") +
        (o != null ? ".adgroup_id(" + o + ")" : "");
      return a;
    }
    function F(e, t) {
      var n = r("gkx")("1290") ? 139 : 55,
        a = [
          "link_id",
          "link_title",
          "link_url",
          "link_image_url",
          "link_image_hash",
          "link_domain",
          "link_type",
          "link_hash",
        ];
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e.account_id)
        .edge("management_site_links")
        .preloadedBy(c, o("AdsMgmtPreloadingUtils").defaultConfig)
        .get({ fields: a.join(","), limit: n })
        .then(function (e) {
          return (O(r("immutable").List(e.data), null, t), e.data);
        })
        .catch(function (e) {
          return (
            O(r("immutable").List(), r("getErrorSafe")(e), t),
            r("immutable").List()
          );
        });
    }
    function O(e, t, n) {
      var o;
      r("AdsInterfacesLogger").log({
        data:
          ((o = {}),
          (o.adgroup_id = n),
          (o.error_name = t == null ? void 0 : t.message),
          (o.error_code = t == null ? void 0 : t.number),
          (o.error_data = t == null ? void 0 : t.stack),
          (o.message = JSON.stringify(e)),
          o),
        eventName: "ads_connected_sources_management_site_links_response",
      });
    }
    ((l.defaultSiteLinkNoticeData = d),
      (l.getSiteLinksRequestDurationMS = m),
      (l.loadSiteLinks = p),
      (l.shouldFixInvalidSourceUrl = _),
      (l.loadSiteLinksWithMutation = C),
      (l.createSiteLinkItemsFromResponse = L),
      (l.logSiteLinkSpecDefaultOn = E),
      (l.logCreationDefaultOnDecision = I),
      (l.logCreationDefaultGKBlockedDecision = T),
      (l.loadDomainAndSiteLinks = D),
      (l.loadDomainAndSiteLinksWithMutation = w),
      (l.getDomainAndSiteLinkRequestField = A),
      (l.loadManagementSiteLinks = F));
  },
  98,
);
