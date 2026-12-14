__d(
  "SEFunnelLogger",
  [
    "AdsFlexibleFormatAdexUtils",
    "AdsInterfacesLogger",
    "AdsManagerAppConfig",
    "AdsMetadataSiteExtensionDecisionTypes",
    "AdsSiteLinksSharedCooldownGK",
    "CurrentUser",
    "FBLogger",
    "PEAppContext",
    "getByPath",
    "getErrorSafe",
    "gkx",
    "guid",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "ai_relevancy_session_id",
        "ai_relevancy_session_input_version",
        "ai_relevancy_strategy_id",
        "ai_relevancy_strategy_null_reason",
        "ai_relevancy_strategy_type",
        "decision_id",
        "site_links_request_id",
      ],
      s = ["site_links_request_id"],
      u = ["async_request_set_id", "fragment_id"],
      c = new Map(),
      d = new Map(),
      m = new Set(),
      p = new Set(),
      _ = new Map(),
      f = new Map(),
      g = new Map(),
      h = new Set();
    function y(e, t, n) {
      var r, o;
      if (e == null) return { shouldLog: !0 };
      var a = c.get(e);
      if (a != null && a.result === t && a.reason === n)
        return { shouldLog: !1 };
      var i = ((r = d.get(e)) != null ? r : 0) + (a != null ? 1 : 0);
      return (
        d.set(e, i),
        c.set(e, { result: t, reason: n }),
        {
          shouldLog: !0,
          previousResult:
            (o = a == null ? void 0 : a.result) != null ? o : "unknown",
          previousReason: a == null ? void 0 : a.reason,
          transitionCount: i,
        }
      );
    }
    function C() {
      (c.clear(),
        d.clear(),
        m.clear(),
        p.clear(),
        _.clear(),
        f.clear(),
        g.clear(),
        h.clear());
    }
    function b(e, t, n) {
      var r;
      if (t != null) {
        var o = (r = e.get(t)) != null ? r : new Set();
        (o.add(n), e.set(t, o));
      }
    }
    function v(e, t, n) {
      return JSON.stringify([
        e != null ? e : null,
        t != null ? t : null,
        n != null ? n : null,
      ]);
    }
    function S(e, t) {
      b(
        _,
        e.adgroup_id,
        v(
          t == null ? void 0 : t.ai_relevancy_session_id,
          t == null ? void 0 : t.ai_relevancy_session_input_version,
        ),
      );
    }
    function R(e, t, n) {
      var r;
      return ((r = _.get(e)) == null ? void 0 : r.has(v(t, n))) === !0;
    }
    function L(e, t, n, r) {
      var o;
      return ((o = f.get(e)) == null ? void 0 : o.has(v(t, n, r))) === !0;
    }
    function E(e, t, n) {
      t == null || n == null || b(g, e, v(t, n));
    }
    function k(e, t, n) {
      var r;
      return (
        t != null &&
        n != null &&
        ((r = g.get(e)) == null ? void 0 : r.has(v(t, n))) === !0
      );
    }
    function I(e, t) {
      (t == null ? void 0 : t.skip_reason) != null &&
        b(
          f,
          e.adgroup_id,
          v(
            t.ai_relevancy_session_id,
            t.ai_relevancy_session_input_version,
            t.skip_reason,
          ),
        );
    }
    function T(e, t) {
      var n = JSON.stringify([e.eventName, t]);
      return m.has(n)
        ? !1
        : (m.add(n),
          r("AdsInterfacesLogger").logOnce(
            e,
            r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
            { eventName: e.eventName, data: { se_dedupe_key: n } },
          ),
          !0);
    }
    function D(e) {
      r("AdsInterfacesLogger").logOnce(
        e,
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        babelHelpers.extends({}, e, { data: babelHelpers.extends({}, e.data) }),
      );
    }
    function x(t, n, o) {
      var a = o != null ? o : {},
        i = a.ai_relevancy_session_id,
        l = a.ai_relevancy_session_input_version,
        s = a.ai_relevancy_strategy_id,
        u = a.ai_relevancy_strategy_null_reason,
        c = a.ai_relevancy_strategy_type,
        d = a.decision_id,
        m = a.site_links_request_id,
        _ = babelHelpers.objectWithoutPropertiesLoose(a, e),
        f =
          (o == null ? void 0 : o.decision_source) === "existing_post_offer"
            ? babelHelpers.extends({}, _, { site_links_request_id: m })
            : _,
        g = babelHelpers.extends({}, t, { data: P(n, f) });
      r("AdsInterfacesLogger").logOnce(
        t,
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        g,
      );
      var h = JSON.stringify(g);
      return p.has(h) ? !1 : (p.add(h), !0);
    }
    function $(e) {
      return typeof e == "string"
        ? e
        : Array.isArray(e) && typeof e[0] == "string"
          ? e[0]
          : null;
    }
    function P(e, t) {
      var n,
        r,
        o,
        a,
        i,
        l = N(e, t);
      return e.ids_from_context_only === !0
        ? babelHelpers.extends(
            {},
            l,
            ((i = {}),
            (i.ad_account_id = (n = e.ad_account_id) != null ? n : null),
            (i.adgroup_id = (r = e.adgroup_id) != null ? r : null),
            (i.campaign_group_id =
              (o = e.campaign_group_id) != null ? o : null),
            (i.campaign_id = (a = e.campaign_id) != null ? a : null),
            i),
          )
        : l;
    }
    function N(e, t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m = o("PEAppContext").getEventDataForLogging(),
        p = (n = m.query_data) != null ? n : {};
      return (
        (d = {}),
        (d.object_level = e.object_level),
        (d.campaign_group_id =
          (a = e.campaign_group_id) != null ? a : $(p.selected_campaign_ids)),
        (d.campaign_id =
          (i = e.campaign_id) != null ? i : $(p.selected_adset_ids)),
        (d.adgroup_id = (l = e.adgroup_id) != null ? l : m.adgroup_id),
        (d.business_id = (s = e.business_id) != null ? s : m.business_id),
        (d.object_creation_source = e.raw_object_creation_source),
        (d.session_id =
          (u = m.session_id) != null ? u : o("AdsManagerAppConfig").sessionID),
        (d.ad_account_id = (c = e.ad_account_id) != null ? c : m.ad_account_id),
        (d.user_account_id = r("CurrentUser").getID()),
        (d.subsequent_data = JSON.stringify(
          babelHelpers.extends({}, t, {
            normalized_object_creation_source: e.object_creation_source,
          }),
        )),
        d
      );
    }
    function M(e, t) {
      var n, r, o, a, i, l;
      return babelHelpers.extends(
        {},
        P(e, t),
        ((l = {}),
        (l.ad_account_id = (n = e.ad_account_id) != null ? n : null),
        (l.adgroup_id = (r = e.adgroup_id) != null ? r : null),
        (l.business_id = (o = e.business_id) != null ? o : null),
        (l.campaign_group_id = (a = e.campaign_group_id) != null ? a : null),
        (l.campaign_id = (i = e.campaign_id) != null ? i : null),
        l),
      );
    }
    function w() {
      return {
        is_sa_m1_blocklisted: !o(
          "AdsFlexibleFormatAdexUtils",
        ).passSACarouselFFQE(),
        is_reactive_control_default_off: r("gkx")("3384") === !0,
        is_se_disable_default_on: o(
          "AdsSiteLinksSharedCooldownGK",
        ).isSEDisableDefaultOn(),
        is_se_sourcing_blocklisted: o(
          "AdsSiteLinksSharedCooldownGK",
        ).isSESourcingBlocklisted(),
      };
    }
    function A() {
      var e = o("AdsSiteLinksSharedCooldownGK").isSEAlphaPauseEnabled(!0);
      return {
        cooldown_window_days: e
          ? o("AdsSiteLinksSharedCooldownGK").getSEAlphaPauseDays()
          : o(
              "AdsSiteLinksSharedCooldownGK",
            ).getSiteLinksDataConsentPauseDays(),
        is_se_shared_cooldown_enabled: e,
      };
    }
    function F(e, t) {
      var n,
        r,
        o,
        a =
          e == null ||
          (n = e.creative) == null ||
          (n = n.creative_sourcing_spec) == null
            ? void 0
            : n.ad_extensions_relevancy_spec,
        i = a == null ? void 0 : a.se_ai_relevancy_ent_id;
      if (i == null || String(i) === "")
        return {
          ai_relevancy_session_id: null,
          ai_relevancy_session_input_version: null,
          ai_relevancy_strategy_id: null,
          ai_relevancy_strategy_null_reason: "no_session",
          ai_relevancy_strategy_type: null,
        };
      var l =
          a == null ||
          (r = a.extension_specs) == null ||
          (r = r.find(function (e) {
            return (
              (e == null ? void 0 : e.extension_type) === "site_extensions"
            );
          })) == null
            ? void 0
            : r.selected_strategy_id,
        s = l == null ? null : String(l),
        u =
          s != null && (t == null ? void 0 : t.sessionID) === String(i)
            ? t == null || (o = t.strategyGroups) == null
              ? void 0
              : o.find(function (e) {
                  return e.strategyID === s;
                })
            : null;
      return {
        ai_relevancy_session_id: String(i),
        ai_relevancy_session_input_version:
          u != null ? (t == null ? void 0 : t.inputVersion) : null,
        ai_relevancy_strategy_id: s,
        ai_relevancy_strategy_null_reason: s == null ? "no_open_session" : null,
        ai_relevancy_strategy_type:
          (u == null ? void 0 : u.strategyType) == null ? null : u.strategyType,
      };
    }
    function O(e) {
      return {
        website_highlights_enroll_status: r("getByPath")(
          e,
          [
            "creative",
            "creative_sourcing_spec",
            "website_media_spec",
            "enroll_status",
          ],
          null,
        ),
        featured_offerings_enroll_status: r("getByPath")(
          e,
          [
            "creative",
            "creative_sourcing_spec",
            "featured_offering_spec",
            "enroll_status",
          ],
          null,
        ),
        site_links_enroll_status: r("getByPath")(
          e,
          [
            "creative",
            "creative_sourcing_spec",
            "site_links_data_consented",
            "enroll_status",
          ],
          null,
        ),
      };
    }
    function B(e) {
      var t = e instanceof r("immutable").List ? e.toJS() : e;
      return Array.isArray(t) ? t : [];
    }
    function W(e) {
      var t = B(
        r("getByPath")(e, ["creative", "format_transformation_spec"], null),
      ).filter(function (e) {
        return r("getByPath")(e, ["format"], null) === "sa_collection";
      });
      return t.length === 0
        ? "no_entry"
        : t.some(function (e) {
              return B(r("getByPath")(e, ["data_source"], null)).includes(
                "site_links",
              );
            })
          ? "site_links"
          : "other";
    }
    function q(e) {
      var t,
        n = (t = r("getByPath"))(
          e,
          ["creative", "creative_sourcing_spec", "website_media_spec"],
          null,
        ),
        o = t(
          e,
          [
            "creative",
            "degrees_of_freedom_spec",
            "creative_features_spec",
            "site_extensions",
          ],
          null,
        );
      return {
        fts_sa_collection_state: W(e),
        se_cfs_action_type: t(o, ["action_metadata", "type"]),
        se_cfs_enroll_status: t(o, ["enroll_status"]),
        website_highlights_action_type: t(n, ["action_metadata", "type"]),
        website_highlights_enroll_status: t(n, ["enroll_status"]),
        website_highlights_image_count: B(t(n, ["media"], null)).filter(
          function (e) {
            return r("getByPath")(e, ["image_url"], null) != null;
          },
        ).length,
      };
    }
    function U(e, t) {
      var n = y(e.adgroup_id, "pass", null);
      n.shouldLog &&
        D({
          eventName: "se_funnel_l1_eligibility_pass",
          data: P(
            e,
            babelHelpers.extends({}, t, {
              previous_result: n.previousResult,
              previous_reason: n.previousReason,
              transition_count: n.transitionCount,
            }),
          ),
        });
    }
    function V(e, t) {
      var n,
        r = y(
          e.adgroup_id,
          "fail",
          (n = t == null ? void 0 : t.ineligibility_reason) != null ? n : null,
        );
      r.shouldLog &&
        D({
          eventName: "se_funnel_l1_eligibility_fail",
          data: P(
            e,
            babelHelpers.extends({}, t, {
              previous_result: r.previousResult,
              previous_reason: r.previousReason,
              transition_count: r.transitionCount,
            }),
          ),
        });
    }
    function H(e, t) {
      D({
        eventName: "se_funnel_l1_site_extension_selector_impression",
        data: P(e, t),
      });
    }
    function G(e, t, n) {
      var r = function (r) {
          var e;
          return babelHelpers.extends(
            {},
            P(t, r),
            ((e = {}), (e.caller = n == null ? void 0 : n.caller), e),
          );
        },
        o = n != null ? n : {},
        a = o.site_links_request_id,
        i = babelHelpers.objectWithoutPropertiesLoose(o, s);
      T(
        { eventName: e, data: r(n) },
        r(babelHelpers.extends({}, i, { duration_ms: null })),
      );
    }
    function z(e, t) {
      G("se_funnel_l1_site_links_api_success", e, t);
    }
    function j(e, t) {
      G("se_funnel_l1_site_links_api_fail", e, t);
    }
    function K(e, t) {
      var n = P(e, t);
      T({ eventName: "se_funnel_l1_site_links_notice_impression", data: n }, [
        n.session_id,
        n.adgroup_id,
        t.notice_type,
      ]);
    }
    function Q(e, t, n) {
      var r = P(e, t);
      T({ eventName: "se_funnel_l1_site_links_card_open", data: r }, [
        r.session_id,
        r.adgroup_id,
        n,
      ]);
    }
    function X(e, t) {
      var n;
      D({
        eventName: "se_funnel_l1_modal_site_links_consumed",
        data: babelHelpers.extends(
          {},
          P(e, t),
          ((n = {}), (n.caller = t == null ? void 0 : t.caller), n),
        ),
      });
    }
    function Y(e, t) {
      var n,
        r = babelHelpers.extends(
          {},
          P(e, t),
          ((n = {}), (n.caller = t.caller), n),
        );
      T({ eventName: "se_funnel_l1_modal_close_without_apply", data: r }, [
        r.session_id,
        r.adgroup_id,
        t.close_reason,
      ]);
    }
    function J(e, t, n) {
      try {
        e.forEach(function (e) {
          e != null &&
            Y({ ad_account_id: n, adgroup_id: e, object_level: "ad_level" }, t);
        });
      } catch (e) {
        r("FBLogger")("ads_extensions")
          .catching(r("getErrorSafe")(e))
          .warn("Failed to log Creative setup close without Apply");
      }
    }
    var Z = "se_existing_post_offer";
    function ee(e, t) {
      var n,
        r = P(e, t);
      return (t == null ? void 0 : t.decision_source) === "existing_post_offer"
        ? babelHelpers.extends({}, r, ((n = {}), (n.action_type = Z), n))
        : r;
    }
    function te(e, t) {
      var n = x(
        { eventName: "se_funnel_l1_site_link_default_on", data: ee(e, t) },
        e,
        t,
      );
      return (n && S(e, t), n);
    }
    function ne(e, t) {
      var n = x(
        { eventName: "se_funnel_l1_site_link_default_off", data: ee(e, t) },
        e,
        t,
      );
      return (n && I(e, t), n);
    }
    function re(e) {
      return {
        blocking_reasons: e.blockingReasons,
        blocking_reasons_exhaustive: e.blockingReasonsExhaustive,
        decision_outcome: e.outcome,
        decision_version: "producer_v1",
        input_resolution: e.inputResolution,
        skip_reason: e.reason,
      };
    }
    function oe(e, t, n) {
      var r = t.outcome === "allow",
        o = T(
          {
            eventName: r
              ? "se_funnel_l1_site_link_default_on"
              : "se_funnel_l1_site_link_default_off",
            data: P(e, babelHelpers.extends({}, n, re(t))),
          },
          [
            e.adgroup_id,
            n.ai_relevancy_session_id,
            n.ai_relevancy_session_input_version,
            n.decision_source,
            t.reason,
          ],
        );
      if (o) {
        var a = babelHelpers.extends({}, n, { skip_reason: t.reason });
        r ? S(e, a) : I(e, a);
      }
    }
    function ae(e, t, n) {
      var r = n == null ? void 0 : n.site_links_request_id,
        a = (n == null ? void 0 : n.decision_source) === "existing_post_offer",
        i = r != null && h.has(r);
      if (r != null) {
        if (a && i) return;
        h.add(r);
      }
      var l = babelHelpers.extends({}, n, re(t)),
        s = t.outcome === "allow",
        u = s ? te(e, l) : ne(e, l);
      r != null &&
        !a &&
        !i &&
        !u &&
        ne(
          e,
          babelHelpers.extends(
            {},
            n,
            re(
              o("AdsMetadataSiteExtensionDecisionTypes").blockSEDecision(
                "DUPLICATE_OF_LOGGED_ROW",
                t.inputResolution,
                { blockingReasonsExhaustive: !1 },
              ),
            ),
            {
              decision_source: "existing_post_offer",
              duplicate_of_event: s
                ? "se_funnel_l1_site_link_default_on"
                : "se_funnel_l1_site_link_default_off",
              se_default_enabled: !1,
            },
          ),
        );
    }
    function ie(e, t) {
      D({ eventName: "se_funnel_l1_data_consent_default_on", data: P(e, t) });
    }
    function le(e, t) {
      D({ eventName: "se_funnel_l1_data_consent_default_off", data: P(e, t) });
    }
    function se(e, t) {
      x(
        { eventName: "se_funnel_l1_data_consent_user_on", data: P(e, t) },
        e,
        t,
      );
    }
    function ue(e, t) {
      x(
        { eventName: "se_funnel_l1_data_consent_user_off", data: P(e, t) },
        e,
        t,
      );
    }
    function ce(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_dynamic_consent_user_on",
        data: P(e, t),
      });
    }
    function de(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_dynamic_consent_user_off",
        data: P(e, t),
      });
    }
    function me(e, t) {
      D({ eventName: "se_funnel_l1_data_consent_state", data: P(e, t) });
    }
    function pe(e, t) {
      D({ eventName: "se_funnel_l1_format_consent_state", data: P(e, t) });
    }
    function _e(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_format_default_decision",
        data: M(
          e,
          babelHelpers.extends({}, t, {
            decision_adgroup_id:
              e.adgroup_id == null ? null : String(e.adgroup_id),
          }),
        ),
      });
    }
    function fe(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_format_user_intent",
        data: M(e, t),
      });
    }
    function ge(e, t) {
      D({ eventName: "se_funnel_l1_site_link_add", data: P(e, t) });
    }
    function he(e, t) {
      D({ eventName: "se_funnel_l1_site_link_edit", data: P(e, t) });
    }
    function ye(e, t) {
      D({ eventName: "se_funnel_l1_site_link_remove", data: P(e, t) });
    }
    function Ce(e) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_site_links_off_write",
        data: P(
          { adgroup_id: e.decision_adgroup_id, object_level: "ad_level" },
          e,
        ),
      });
    }
    function be(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_site_link_save_fail",
        data: P(e, t),
      });
    }
    function ve(e, t) {
      D({
        eventName: "se_funnel_l1_carousel_format_default_on",
        data: P(e, t),
      });
    }
    function Se(e, t) {
      D({
        eventName: "se_funnel_l1_carousel_format_default_off",
        data: P(e, t),
      });
    }
    function Re(e, t) {
      D({ eventName: "se_funnel_l1_tiles_format_default_on", data: P(e, t) });
    }
    function Le(e, t) {
      D({ eventName: "se_funnel_l1_tiles_format_default_off", data: P(e, t) });
    }
    function Ee(e, t) {
      D({ eventName: "se_funnel_l1_carousel_format_user_on", data: P(e, t) });
    }
    function ke(e, t) {
      D({ eventName: "se_funnel_l1_carousel_format_user_off", data: P(e, t) });
    }
    function Ie(e, t) {
      D({ eventName: "se_funnel_l1_tiles_format_user_on", data: P(e, t) });
    }
    function Te(e, t) {
      D({ eventName: "se_funnel_l1_tiles_format_user_off", data: P(e, t) });
    }
    function De(e, t, n, o, a, i) {
      var l = r("getByPath")(
          t,
          [
            "creative",
            "creative_sourcing_spec",
            "site_links_data_consented",
            "enroll_status",
          ],
          null,
        ),
        s = r("getByPath")(
          t,
          [
            "creative",
            "degrees_of_freedom_spec",
            "creative_features_spec",
            "site_extensions",
            "enroll_status",
          ],
          null,
        ),
        u = function (u) {
          return (
            u === void 0 && (u = {}),
            P(
              {
                adgroup_id: e,
                object_level: "ad_level",
                raw_object_creation_source: o,
              },
              babelHelpers.extends(
                {
                  data_consent_status: typeof l == "string" ? l : null,
                  format_consent_status: typeof s == "string" ? s : null,
                  is_divergent:
                    typeof l == "string" && typeof s == "string" && l !== s,
                  format_consent_action_type: r("getByPath")(
                    t,
                    [
                      "creative",
                      "degrees_of_freedom_spec",
                      "creative_features_spec",
                      "site_extensions",
                      "action_metadata",
                      "type",
                    ],
                    null,
                  ),
                  site_links_count: r("getByPath")(
                    t,
                    [
                      "creative",
                      "creative_sourcing_spec",
                      "site_links_spec",
                      "size",
                    ],
                    null,
                  ),
                  wh_enroll_status: r("getByPath")(
                    t,
                    [
                      "creative",
                      "creative_sourcing_spec",
                      "website_media_spec",
                      "enroll_status",
                    ],
                    null,
                  ),
                  wh_media_count: r("getByPath")(
                    t,
                    [
                      "creative",
                      "creative_sourcing_spec",
                      "website_media_spec",
                      "media",
                      "size",
                    ],
                    null,
                  ),
                  write_origin: n,
                },
                a,
                u,
              ),
            )
          );
        },
        c = { eventName: "se_consent_divergence_check", data: u() };
      if (i == null) {
        D(c);
        return;
      }
      r("AdsInterfacesLogger").logOnce(
        babelHelpers.extends({}, c, { data: u(i) }),
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        c,
      );
    }
    function xe(e, t, n, o) {
      try {
        var a = n();
        a != null && De(e, t, "fdo_render", o, a);
      } catch (e) {
        r("FBLogger")("ads_extensions")
          .catching(r("getErrorSafe")(e))
          .warn(
            "Failed to log FDO Collection website highlights toggle eligibility",
          );
      }
    }
    function $e(e, t) {
      D({ eventName: "se_funnel_l1_publish_success", data: P(e, t) });
    }
    function Pe(e, t) {
      D({ eventName: "se_funnel_l1_publish_fail", data: P(e, t) });
    }
    function Ne(e, t) {
      D({ eventName: "se_funnel_l1_consent_render_skipped", data: P(e, t) });
    }
    function Me(e, t, n) {
      t.outcome !== "allow" && Ne(e, babelHelpers.extends({}, n, re(t)));
    }
    function we(e, t) {
      var n = t.async_request_set_id,
        o = t.fragment_id,
        a = babelHelpers.objectWithoutPropertiesLoose(t, u);
      r("AdsInterfacesLogger").logOnce(
        { eventName: "se_funnel_l1_publish_consent_snapshot", data: P(e, t) },
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        { eventName: "se_funnel_l1_publish_consent_snapshot", data: P(e, a) },
      );
    }
    function Ae(e, t) {
      T(
        {
          eventName: "se_funnel_l1_publish_created_from_status",
          data: M(e, t),
        },
        [t.async_request_set_id, t.fragment_id].map(function (e) {
          return e == null ? null : String(e);
        }),
      );
    }
    function Fe(e, t) {
      D({ eventName: "se_funnel_prereq_pass", data: P(e, t) });
    }
    function Oe(e, t) {
      D({ eventName: "se_funnel_prereq_fail", data: P(e, t) });
    }
    function Be(e, t) {
      D({ eventName: "se_funnel_blocklist_pass", data: P(e, t) });
    }
    function We(e, t) {
      D({ eventName: "se_funnel_blocklist_fail", data: P(e, t) });
    }
    var qe = new Map(),
      Ue = new WeakMap();
    function Ve(e) {
      var t;
      return e == null ? null : (t = Ue.get(e)) != null ? t : null;
    }
    function He(e, t, n, o) {
      var a,
        i = { eventName: "se_funnel_l1_plugin_initial_state", data: P(e, t) };
      if (n == null) {
        D(i);
        return;
      }
      var l = n.decision_adgroup_id,
        s =
          i.data.adgroup_id == null && l != null
            ? babelHelpers.extends({}, i, {
                data: P(
                  e,
                  babelHelpers.extends({}, t, { decision_adgroup_id: l }),
                ),
              })
            : i,
        u = JSON.stringify(s),
        c = (a = qe.get(u)) != null ? a : r("guid")();
      (qe.set(u, c),
        o != null && Ue.set(o, c),
        r("AdsInterfacesLogger").logOnce(
          babelHelpers.extends({}, i, {
            data: P(e, babelHelpers.extends({}, t, n, { decision_id: c })),
          }),
          r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
          s,
        ));
    }
    function Ge(e, t) {
      D({ eventName: "se_funnel_l1_source_url_sync", data: P(e, t) });
    }
    function ze(e, t) {
      D({ eventName: "se_funnel_l1_defaulting_trigger", data: P(e, t) });
    }
    function je(e) {
      var t = e.accountID,
        n = e.adgroupID,
        o = e.campaignGroupID,
        a = e.campaignID,
        i = e.cooldownAction,
        l = e.cooldownEntrypoint,
        s = e.formatKey;
      r("AdsInterfacesLogger").log({
        eventName: "se_site_links_cooldown_state_changed",
        data: P(
          {
            ad_account_id: t,
            adgroup_id: n,
            campaign_group_id: o,
            campaign_id: a,
            object_level: "ad_level",
          },
          babelHelpers.extends(
            { cooldown_action: i, cooldown_entrypoint: l, format_key: s },
            A(),
          ),
        ),
      });
    }
    ((l.resetEligibilityState = C),
      (l.hasLoggedL1SiteLinkDefaultOn = R),
      (l.hasLoggedL1SiteLinkDefaultOff = L),
      (l.noteSEPausedSiteLinksOffWrite = E),
      (l.hasSEPausedSiteLinksOffWrite = k),
      (l.getSEGKBlocklistFields = w),
      (l.getSESharedCooldownLogFields = A),
      (l.getSEAdRelevancyLogFields = F),
      (l.getWHFOSLStatusFromAdgroup = O),
      (l.getWHFormatStateFields = q),
      (l.logL1EligibilityPass = U),
      (l.logL1EligibilityFail = V),
      (l.logL1SiteExtensionSelectorImpression = H),
      (l.logL1SiteLinksAPISuccess = z),
      (l.logL1SiteLinksAPIFail = j),
      (l.logL1SiteLinksNoticeImpression = K),
      (l.logL1SiteLinksCardOpen = Q),
      (l.logL1ModalSiteLinksConsumed = X),
      (l.logL1ModalCloseWithoutApply = Y),
      (l.logL1ModalCloseWithoutApplyForAds = J),
      (l.logL1SiteLinkDefaultOn = te),
      (l.logL1SiteLinkDefaultOff = ne),
      (l.getSEDecisionLogFields = re),
      (l.logL1SiteLinkDefaultDecisionForSessionVersion = oe),
      (l.logL1SiteLinkDefaultDecision = ae),
      (l.logL1DataConsentDefaultOn = ie),
      (l.logL1DataConsentDefaultOff = le),
      (l.logL1DataConsentUserOn = se),
      (l.logL1DataConsentUserOff = ue),
      (l.logL1DynamicConsentUserOn = ce),
      (l.logL1DynamicConsentUserOff = de),
      (l.logL1DataConsentState = me),
      (l.logL1FormatConsentState = pe),
      (l.logL1FormatDefaultDecision = _e),
      (l.logL1FormatUserIntent = fe),
      (l.logL1SiteLinkAdd = ge),
      (l.logL1SiteLinkEdit = he),
      (l.logL1SiteLinkRemove = ye),
      (l.logL1SiteLinksOffWrite = Ce),
      (l.logL1SiteLinkSaveFail = be),
      (l.logL1CarouselFormatDefaultOn = ve),
      (l.logL1CarouselFormatDefaultOff = Se),
      (l.logL1TilesFormatDefaultOn = Re),
      (l.logL1TilesFormatDefaultOff = Le),
      (l.logL1CarouselFormatUserOn = Ee),
      (l.logL1CarouselFormatUserOff = ke),
      (l.logL1TilesFormatUserOn = Ie),
      (l.logL1TilesFormatUserOff = Te),
      (l.logConsentDivergenceCheck = De),
      (l.logFDOCollectionWHToggleEligibility = xe),
      (l.logL1PublishSuccess = $e),
      (l.logL1PublishFail = Pe),
      (l.logConsentRenderSkipped = Ne),
      (l.logConsentRenderDecision = Me),
      (l.logL1PublishConsentSnapshot = we),
      (l.logL1PublishCreatedFromStatus = Ae),
      (l.logPrereqPass = Fe),
      (l.logPrereqFail = Oe),
      (l.logBlocklistPass = Be),
      (l.logBlocklistFail = We),
      (l.getSiteLinksDefaultDecisionID = Ve),
      (l.logL1PluginInitialState = He),
      (l.logL1SourceUrlSync = Ge),
      (l.logL1DefaultingTrigger = ze),
      (l.logSESiteLinksCooldownStateChanged = je));
  },
  98,
);
