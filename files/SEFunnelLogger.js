__d(
  "SEFunnelLogger",
  [
    "AdsFlexibleFormatAdexUtils",
    "AdsInterfacesLogger",
    "AdsManagerAppConfig",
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
      ],
      s = ["async_request_set_id", "fragment_id"],
      u = new Map(),
      c = new Map(),
      d = new Set(),
      m = new Set(),
      p = new Map(),
      _ = new Map(),
      f = new Map();
    function g(e, t, n) {
      var r, o;
      if (e == null) return { shouldLog: !0 };
      var a = u.get(e);
      if (a != null && a.result === t && a.reason === n)
        return { shouldLog: !1 };
      var i = ((r = c.get(e)) != null ? r : 0) + (a != null ? 1 : 0);
      return (
        c.set(e, i),
        u.set(e, { result: t, reason: n }),
        {
          shouldLog: !0,
          previousResult:
            (o = a == null ? void 0 : a.result) != null ? o : "unknown",
          previousReason: a == null ? void 0 : a.reason,
          transitionCount: i,
        }
      );
    }
    function h() {
      (u.clear(),
        c.clear(),
        d.clear(),
        m.clear(),
        p.clear(),
        _.clear(),
        f.clear());
    }
    function y(e, t, n) {
      var r;
      if (t != null) {
        var o = (r = e.get(t)) != null ? r : new Set();
        (o.add(n), e.set(t, o));
      }
    }
    function C(e, t, n) {
      return JSON.stringify([
        e != null ? e : null,
        t != null ? t : null,
        n != null ? n : null,
      ]);
    }
    function b(e, t) {
      y(
        p,
        e.adgroup_id,
        C(
          t == null ? void 0 : t.ai_relevancy_session_id,
          t == null ? void 0 : t.ai_relevancy_session_input_version,
        ),
      );
    }
    function v(e, t, n) {
      var r;
      return ((r = p.get(e)) == null ? void 0 : r.has(C(t, n))) === !0;
    }
    function S(e, t, n, r) {
      var o;
      return ((o = _.get(e)) == null ? void 0 : o.has(C(t, n, r))) === !0;
    }
    function R(e, t, n) {
      t == null || n == null || y(f, e, C(t, n));
    }
    function L(e, t, n) {
      var r;
      return (
        t != null &&
        n != null &&
        ((r = f.get(e)) == null ? void 0 : r.has(C(t, n))) === !0
      );
    }
    function E(e, t) {
      (t == null ? void 0 : t.skip_reason) != null &&
        y(
          _,
          e.adgroup_id,
          C(
            t.ai_relevancy_session_id,
            t.ai_relevancy_session_input_version,
            t.skip_reason,
          ),
        );
    }
    function k(e, t) {
      var n = JSON.stringify([e.eventName, t]);
      return d.has(n)
        ? !1
        : (d.add(n),
          r("AdsInterfacesLogger").logOnce(
            e,
            r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
            { eventName: e.eventName, data: { se_dedupe_key: n } },
          ),
          !0);
    }
    function I(e) {
      r("AdsInterfacesLogger").logOnce(
        e,
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        babelHelpers.extends({}, e, { data: babelHelpers.extends({}, e.data) }),
      );
    }
    function T(t, n, o) {
      var a = o != null ? o : {},
        i = a.ai_relevancy_session_id,
        l = a.ai_relevancy_session_input_version,
        s = a.ai_relevancy_strategy_id,
        u = a.ai_relevancy_strategy_null_reason,
        c = a.ai_relevancy_strategy_type,
        d = a.decision_id,
        p = babelHelpers.objectWithoutPropertiesLoose(a, e),
        _ = babelHelpers.extends({}, t, { data: x(n, p) });
      r("AdsInterfacesLogger").logOnce(
        t,
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        _,
      );
      var f = JSON.stringify(_);
      return m.has(f) ? !1 : (m.add(f), !0);
    }
    function D(e) {
      return typeof e == "string"
        ? e
        : Array.isArray(e) && typeof e[0] == "string"
          ? e[0]
          : null;
    }
    function x(e, t) {
      var n,
        r,
        o,
        a,
        i,
        l = $(e, t);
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
    function $(e, t) {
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
          (a = e.campaign_group_id) != null ? a : D(p.selected_campaign_ids)),
        (d.campaign_id =
          (i = e.campaign_id) != null ? i : D(p.selected_adset_ids)),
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
    function P(e, t) {
      var n, r, o, a, i, l;
      return babelHelpers.extends(
        {},
        x(e, t),
        ((l = {}),
        (l.ad_account_id = (n = e.ad_account_id) != null ? n : null),
        (l.adgroup_id = (r = e.adgroup_id) != null ? r : null),
        (l.business_id = (o = e.business_id) != null ? o : null),
        (l.campaign_group_id = (a = e.campaign_group_id) != null ? a : null),
        (l.campaign_id = (i = e.campaign_id) != null ? i : null),
        l),
      );
    }
    function N() {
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
    function M() {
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
    function w(e, t) {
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
    function A(e) {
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
    function F(e) {
      var t = e instanceof r("immutable").List ? e.toJS() : e;
      return Array.isArray(t) ? t : [];
    }
    function O(e) {
      var t = F(
        r("getByPath")(e, ["creative", "format_transformation_spec"], null),
      ).filter(function (e) {
        return r("getByPath")(e, ["format"], null) === "sa_collection";
      });
      return t.length === 0
        ? "no_entry"
        : t.some(function (e) {
              return F(r("getByPath")(e, ["data_source"], null)).includes(
                "site_links",
              );
            })
          ? "site_links"
          : "other";
    }
    function B(e) {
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
        fts_sa_collection_state: O(e),
        se_cfs_action_type: t(o, ["action_metadata", "type"]),
        se_cfs_enroll_status: t(o, ["enroll_status"]),
        website_highlights_action_type: t(n, ["action_metadata", "type"]),
        website_highlights_enroll_status: t(n, ["enroll_status"]),
        website_highlights_image_count: F(t(n, ["media"], null)).filter(
          function (e) {
            return r("getByPath")(e, ["image_url"], null) != null;
          },
        ).length,
      };
    }
    function W(e, t) {
      var n = g(e.adgroup_id, "pass", null);
      n.shouldLog &&
        I({
          eventName: "se_funnel_l1_eligibility_pass",
          data: x(
            e,
            babelHelpers.extends({}, t, {
              previous_result: n.previousResult,
              previous_reason: n.previousReason,
              transition_count: n.transitionCount,
            }),
          ),
        });
    }
    function q(e, t) {
      var n,
        r = g(
          e.adgroup_id,
          "fail",
          (n = t == null ? void 0 : t.ineligibility_reason) != null ? n : null,
        );
      r.shouldLog &&
        I({
          eventName: "se_funnel_l1_eligibility_fail",
          data: x(
            e,
            babelHelpers.extends({}, t, {
              previous_result: r.previousResult,
              previous_reason: r.previousReason,
              transition_count: r.transitionCount,
            }),
          ),
        });
    }
    function U(e, t) {
      I({
        eventName: "se_funnel_l1_site_extension_selector_impression",
        data: x(e, t),
      });
    }
    function V(e, t, n) {
      var r = function (r) {
        var e;
        return babelHelpers.extends(
          {},
          x(t, r),
          ((e = {}), (e.caller = n == null ? void 0 : n.caller), e),
        );
      };
      k(
        { eventName: e, data: r(n) },
        r(babelHelpers.extends({}, n, { duration_ms: null })),
      );
    }
    function H(e, t) {
      V("se_funnel_l1_site_links_api_success", e, t);
    }
    function G(e, t) {
      V("se_funnel_l1_site_links_api_fail", e, t);
    }
    function z(e, t) {
      var n = x(e, t);
      k({ eventName: "se_funnel_l1_site_links_notice_impression", data: n }, [
        n.session_id,
        n.adgroup_id,
        t.notice_type,
      ]);
    }
    function j(e, t, n) {
      var r = x(e, t);
      k({ eventName: "se_funnel_l1_site_links_card_open", data: r }, [
        r.session_id,
        r.adgroup_id,
        n,
      ]);
    }
    function K(e, t) {
      var n;
      I({
        eventName: "se_funnel_l1_modal_site_links_consumed",
        data: babelHelpers.extends(
          {},
          x(e, t),
          ((n = {}), (n.caller = t == null ? void 0 : t.caller), n),
        ),
      });
    }
    function Q(e, t) {
      var n,
        r = babelHelpers.extends(
          {},
          x(e, t),
          ((n = {}), (n.caller = t.caller), n),
        );
      k({ eventName: "se_funnel_l1_modal_close_without_apply", data: r }, [
        r.session_id,
        r.adgroup_id,
        t.close_reason,
      ]);
    }
    function X(e, t, n) {
      try {
        e.forEach(function (e) {
          e != null &&
            Q({ ad_account_id: n, adgroup_id: e, object_level: "ad_level" }, t);
        });
      } catch (e) {
        r("FBLogger")("ads_extensions")
          .catching(r("getErrorSafe")(e))
          .warn("Failed to log Creative setup close without Apply");
      }
    }
    function Y(e, t) {
      T(
        { eventName: "se_funnel_l1_site_link_default_on", data: x(e, t) },
        e,
        t,
      ) && b(e, t);
    }
    function J(e, t) {
      T(
        { eventName: "se_funnel_l1_site_link_default_off", data: x(e, t) },
        e,
        t,
      ) && E(e, t);
    }
    function Z(e) {
      return {
        blocking_reasons: e.blockingReasons,
        blocking_reasons_exhaustive: e.blockingReasonsExhaustive,
        decision_outcome: e.outcome,
        decision_version: "producer_v1",
        input_resolution: e.inputResolution,
        skip_reason: e.reason,
      };
    }
    function ee(e, t, n) {
      var r = t.outcome === "allow",
        o = k(
          {
            eventName: r
              ? "se_funnel_l1_site_link_default_on"
              : "se_funnel_l1_site_link_default_off",
            data: x(e, babelHelpers.extends({}, n, Z(t))),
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
        r ? b(e, a) : E(e, a);
      }
    }
    function te(e, t, n) {
      var r = babelHelpers.extends({}, n, Z(t));
      t.outcome === "allow" ? Y(e, r) : J(e, r);
    }
    function ne(e, t) {
      I({ eventName: "se_funnel_l1_data_consent_default_on", data: x(e, t) });
    }
    function re(e, t) {
      I({ eventName: "se_funnel_l1_data_consent_default_off", data: x(e, t) });
    }
    function oe(e, t) {
      T(
        { eventName: "se_funnel_l1_data_consent_user_on", data: x(e, t) },
        e,
        t,
      );
    }
    function ae(e, t) {
      T(
        { eventName: "se_funnel_l1_data_consent_user_off", data: x(e, t) },
        e,
        t,
      );
    }
    function ie(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_dynamic_consent_user_on",
        data: x(e, t),
      });
    }
    function le(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_dynamic_consent_user_off",
        data: x(e, t),
      });
    }
    function se(e, t) {
      I({ eventName: "se_funnel_l1_data_consent_state", data: x(e, t) });
    }
    function ue(e, t) {
      I({ eventName: "se_funnel_l1_format_consent_state", data: x(e, t) });
    }
    function ce(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_format_default_decision",
        data: P(
          e,
          babelHelpers.extends({}, t, {
            decision_adgroup_id:
              e.adgroup_id == null ? null : String(e.adgroup_id),
          }),
        ),
      });
    }
    function de(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_format_user_intent",
        data: P(e, t),
      });
    }
    function me(e, t) {
      I({ eventName: "se_funnel_l1_site_link_add", data: x(e, t) });
    }
    function pe(e, t) {
      I({ eventName: "se_funnel_l1_site_link_edit", data: x(e, t) });
    }
    function _e(e, t) {
      I({ eventName: "se_funnel_l1_site_link_remove", data: x(e, t) });
    }
    function fe(e, t) {
      r("AdsInterfacesLogger").log({
        eventName: "se_funnel_l1_site_link_save_fail",
        data: x(e, t),
      });
    }
    function ge(e, t) {
      I({
        eventName: "se_funnel_l1_carousel_format_default_on",
        data: x(e, t),
      });
    }
    function he(e, t) {
      I({
        eventName: "se_funnel_l1_carousel_format_default_off",
        data: x(e, t),
      });
    }
    function ye(e, t) {
      I({ eventName: "se_funnel_l1_tiles_format_default_on", data: x(e, t) });
    }
    function Ce(e, t) {
      I({ eventName: "se_funnel_l1_tiles_format_default_off", data: x(e, t) });
    }
    function be(e, t) {
      I({ eventName: "se_funnel_l1_carousel_format_user_on", data: x(e, t) });
    }
    function ve(e, t) {
      I({ eventName: "se_funnel_l1_carousel_format_user_off", data: x(e, t) });
    }
    function Se(e, t) {
      I({ eventName: "se_funnel_l1_tiles_format_user_on", data: x(e, t) });
    }
    function Re(e, t) {
      I({ eventName: "se_funnel_l1_tiles_format_user_off", data: x(e, t) });
    }
    function Le(e, t, n, o, a, i) {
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
            x(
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
        I(c);
        return;
      }
      r("AdsInterfacesLogger").logOnce(
        babelHelpers.extends({}, c, { data: u(i) }),
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        c,
      );
    }
    function Ee(e, t, n, o) {
      try {
        var a = n();
        a != null && Le(e, t, "fdo_render", o, a);
      } catch (e) {
        r("FBLogger")("ads_extensions")
          .catching(r("getErrorSafe")(e))
          .warn(
            "Failed to log FDO Collection website highlights toggle eligibility",
          );
      }
    }
    function ke(e, t) {
      I({ eventName: "se_funnel_l1_publish_success", data: x(e, t) });
    }
    function Ie(e, t) {
      I({ eventName: "se_funnel_l1_publish_fail", data: x(e, t) });
    }
    function Te(e, t) {
      I({ eventName: "se_funnel_l1_consent_render_skipped", data: x(e, t) });
    }
    function De(e, t, n) {
      t.outcome !== "allow" && Te(e, babelHelpers.extends({}, n, Z(t)));
    }
    function xe(e, t) {
      var n = t.async_request_set_id,
        o = t.fragment_id,
        a = babelHelpers.objectWithoutPropertiesLoose(t, s);
      r("AdsInterfacesLogger").logOnce(
        { eventName: "se_funnel_l1_publish_consent_snapshot", data: x(e, t) },
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
        { eventName: "se_funnel_l1_publish_consent_snapshot", data: x(e, a) },
      );
    }
    function $e(e, t) {
      k(
        {
          eventName: "se_funnel_l1_publish_created_from_status",
          data: P(e, t),
        },
        [t.async_request_set_id, t.fragment_id].map(function (e) {
          return e == null ? null : String(e);
        }),
      );
    }
    function Pe(e, t) {
      I({ eventName: "se_funnel_prereq_pass", data: x(e, t) });
    }
    function Ne(e, t) {
      I({ eventName: "se_funnel_prereq_fail", data: x(e, t) });
    }
    function Me(e, t) {
      I({ eventName: "se_funnel_blocklist_pass", data: x(e, t) });
    }
    function we(e, t) {
      I({ eventName: "se_funnel_blocklist_fail", data: x(e, t) });
    }
    var Ae = new Map(),
      Fe = new WeakMap();
    function Oe(e) {
      var t;
      return e == null ? null : (t = Fe.get(e)) != null ? t : null;
    }
    function Be(e, t, n, o) {
      var a,
        i = { eventName: "se_funnel_l1_plugin_initial_state", data: x(e, t) };
      if (n == null) {
        I(i);
        return;
      }
      var l = n.decision_adgroup_id,
        s =
          i.data.adgroup_id == null && l != null
            ? babelHelpers.extends({}, i, {
                data: x(
                  e,
                  babelHelpers.extends({}, t, { decision_adgroup_id: l }),
                ),
              })
            : i,
        u = JSON.stringify(s),
        c = (a = Ae.get(u)) != null ? a : r("guid")();
      (Ae.set(u, c),
        o != null && Fe.set(o, c),
        r("AdsInterfacesLogger").logOnce(
          babelHelpers.extends({}, i, {
            data: x(e, babelHelpers.extends({}, t, n, { decision_id: c })),
          }),
          r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
          s,
        ));
    }
    function We(e, t) {
      I({ eventName: "se_funnel_l1_source_url_sync", data: x(e, t) });
    }
    function qe(e, t) {
      I({ eventName: "se_funnel_l1_defaulting_trigger", data: x(e, t) });
    }
    function Ue(e) {
      var t = e.accountID,
        n = e.adgroupID,
        o = e.campaignGroupID,
        a = e.campaignID,
        i = e.cooldownAction,
        l = e.cooldownEntrypoint,
        s = e.formatKey;
      r("AdsInterfacesLogger").log({
        eventName: "se_site_links_cooldown_state_changed",
        data: x(
          {
            ad_account_id: t,
            adgroup_id: n,
            campaign_group_id: o,
            campaign_id: a,
            object_level: "ad_level",
          },
          babelHelpers.extends(
            { cooldown_action: i, cooldown_entrypoint: l, format_key: s },
            M(),
          ),
        ),
      });
    }
    ((l.resetEligibilityState = h),
      (l.hasLoggedL1SiteLinkDefaultOn = v),
      (l.hasLoggedL1SiteLinkDefaultOff = S),
      (l.noteSEPausedSiteLinksOffWrite = R),
      (l.hasSEPausedSiteLinksOffWrite = L),
      (l.getSEGKBlocklistFields = N),
      (l.getSESharedCooldownLogFields = M),
      (l.getSEAdRelevancyLogFields = w),
      (l.getWHFOSLStatusFromAdgroup = A),
      (l.getWHFormatStateFields = B),
      (l.logL1EligibilityPass = W),
      (l.logL1EligibilityFail = q),
      (l.logL1SiteExtensionSelectorImpression = U),
      (l.logL1SiteLinksAPISuccess = H),
      (l.logL1SiteLinksAPIFail = G),
      (l.logL1SiteLinksNoticeImpression = z),
      (l.logL1SiteLinksCardOpen = j),
      (l.logL1ModalSiteLinksConsumed = K),
      (l.logL1ModalCloseWithoutApply = Q),
      (l.logL1ModalCloseWithoutApplyForAds = X),
      (l.logL1SiteLinkDefaultOn = Y),
      (l.logL1SiteLinkDefaultOff = J),
      (l.getSEDecisionLogFields = Z),
      (l.logL1SiteLinkDefaultDecisionForSessionVersion = ee),
      (l.logL1SiteLinkDefaultDecision = te),
      (l.logL1DataConsentDefaultOn = ne),
      (l.logL1DataConsentDefaultOff = re),
      (l.logL1DataConsentUserOn = oe),
      (l.logL1DataConsentUserOff = ae),
      (l.logL1DynamicConsentUserOn = ie),
      (l.logL1DynamicConsentUserOff = le),
      (l.logL1DataConsentState = se),
      (l.logL1FormatConsentState = ue),
      (l.logL1FormatDefaultDecision = ce),
      (l.logL1FormatUserIntent = de),
      (l.logL1SiteLinkAdd = me),
      (l.logL1SiteLinkEdit = pe),
      (l.logL1SiteLinkRemove = _e),
      (l.logL1SiteLinkSaveFail = fe),
      (l.logL1CarouselFormatDefaultOn = ge),
      (l.logL1CarouselFormatDefaultOff = he),
      (l.logL1TilesFormatDefaultOn = ye),
      (l.logL1TilesFormatDefaultOff = Ce),
      (l.logL1CarouselFormatUserOn = be),
      (l.logL1CarouselFormatUserOff = ve),
      (l.logL1TilesFormatUserOn = Se),
      (l.logL1TilesFormatUserOff = Re),
      (l.logConsentDivergenceCheck = Le),
      (l.logFDOCollectionWHToggleEligibility = Ee),
      (l.logL1PublishSuccess = ke),
      (l.logL1PublishFail = Ie),
      (l.logConsentRenderSkipped = Te),
      (l.logConsentRenderDecision = De),
      (l.logL1PublishConsentSnapshot = xe),
      (l.logL1PublishCreatedFromStatus = $e),
      (l.logPrereqPass = Pe),
      (l.logPrereqFail = Ne),
      (l.logBlocklistPass = Me),
      (l.logBlocklistFail = we),
      (l.getSiteLinksDefaultDecisionID = Oe),
      (l.logL1PluginInitialState = Be),
      (l.logL1SourceUrlSync = We),
      (l.logL1DefaultingTrigger = qe),
      (l.logSESiteLinksCooldownStateChanged = Ue));
  },
  98,
);
