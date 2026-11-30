__d(
  "logSEStrategyPickerEvent",
  ["AdsInterfacesLogger", "CurrentAdAccount"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e != null ? e : "unknown";
    }
    function s(t) {
      var n = t.hasCustomSiteLinks,
        r = t.strategy;
      return r != null
        ? { strategy_id: r.strategyID, strategy_type: e(r.strategyType) }
        : { strategy_id: null, strategy_type: n ? "CUSTOM" : null };
    }
    function u(e, t, n) {
      var r,
        o,
        a,
        i,
        l = (r = e == null ? void 0 : e.sessionID) != null ? r : "",
        s = e == null ? void 0 : e.selectedStrategyID,
        u =
          t != null && t.sessionID === l
            ? (o = t.strategyGroups) == null
              ? void 0
              : o.find(function (e) {
                  return e.strategyID === s;
                })
            : null;
      return {
        inputVersion: u != null ? (t == null ? void 0 : t.inputVersion) : null,
        sessionID: l,
        strategyID: s,
        strategyType:
          (a = u == null ? void 0 : u.strategyType) != null
            ? a
            : s == null
              ? null
              : n == null || (i = n[l]) == null
                ? void 0
                : i[s],
      };
    }
    function c(t, n, r) {
      var o = u(t, n, r);
      if (o.strategyID != null) {
        var a;
        return {
          ai_relevancy_session_id: o.sessionID,
          input_version: (a = o.inputVersion) != null ? a : null,
          strategy_id: o.strategyID,
          strategy_type: e(o.strategyType),
        };
      }
      var i = o.sessionID !== "";
      return {
        ai_relevancy_session_id: i ? o.sessionID : null,
        input_version:
          i && n != null && n.sessionID === o.sessionID ? n.inputVersion : null,
        strategy_id: null,
        strategy_type: "CUSTOM",
      };
    }
    function d(e) {
      return s(e).strategy_type != null;
    }
    function m(e, t, n, o) {
      var a,
        i,
        l,
        s = {
          eventName: e,
          data: {
            adgroup_id: (a = t.adgroupID) != null ? a : null,
            subsequent_data: JSON.stringify(
              babelHelpers.extends({}, n, {
                ad_account_id:
                  (i = r("CurrentAdAccount").getID()) != null ? i : null,
                ai_relevancy_session_id: t.sessionID,
                adgroup_ids: t.adgroupID == null ? [] : [t.adgroupID],
                input_version: (l = t.inputVersion) != null ? l : null,
              }),
            ),
          },
        };
      o ? r("AdsInterfacesLogger").logOnce(s) : r("AdsInterfacesLogger").log(s);
    }
    function p(t, n, r, o, a, i, l) {
      var u,
        c = s(o),
        d = (u = o.strategy) == null ? void 0 : u.strategyID,
        p = null;
      (d != null && (p = d === a ? "saved_on_ad" : "set_in_modal"),
        m(
          "se_ai_relevancy_selector_opened",
          t,
          {
            initial_selection_source: p,
            initial_strategy_id: c.strategy_id,
            initial_strategy_type: c.strategy_type,
            open_index: l,
            session_status: n != null ? n : null,
            strategies_preview: r.map(function (t) {
              return {
                link_count: t.siteLinks.length,
                strategy_id: t.strategyID,
                strategy_type: e(t.strategyType),
              };
            }),
            strategy_count: r.length,
            website_vertical: i != null ? i : null,
          },
          !0,
        ));
    }
    function _(t, n, r, o, a, i) {
      var l, u;
      i === void 0 && (i = !1);
      var c = s(r);
      m(
        o
          ? "se_ai_relevancy_strategy_switched"
          : "se_ai_relevancy_strategy_selected",
        t,
        {
          applied: a,
          link_count:
            (l = n == null ? void 0 : n.siteLinks.length) != null ? l : null,
          previous_strategy_id: c.strategy_id,
          previous_strategy_type: c.strategy_type,
          strategy_id:
            (u = n == null ? void 0 : n.strategyID) != null ? u : null,
          strategy_type: n == null ? "CUSTOM" : e(n.strategyType),
          turned_site_links_on: i,
        },
        !1,
      );
    }
    function f(e, t, n, r, o, a, i) {
      m(
        "se_ai_relevancy_selector_dismissed",
        e,
        babelHelpers.extends({}, s(o), {
          dismiss_reason: a,
          had_initial_selection: r,
          open_index: i,
          session_status: t != null ? t : null,
          strategy_count: n,
        }),
        !0,
      );
    }
    function g(t, n, r, o) {
      m(
        "se_ai_relevancy_generated_links_edited",
        t,
        {
          added_link_count: o.added,
          edited_link_count: o.edited,
          kept_link_count: o.kept,
          removed_link_count: o.removed,
          strategy_id: n != null ? n : null,
          strategy_type: n == null ? null : e(r),
        },
        !1,
      );
    }
    function h(e, t) {
      for (var n of e) {
        var r = n.adgroupID,
          o = n.savedSessionID;
        m(
          "se_ai_relevancy_selector_eligibility",
          { adgroupID: r, inputVersion: null, sessionID: o != null ? o : "" },
          {
            ad_count: e.length,
            ineligible_reason: t != null ? t : null,
            is_eligible: t == null,
          },
          !0,
        );
      }
    }
    function y(t, n, r, o, a, i) {
      if ((r == null ? void 0 : r.selectedStrategyID) != null) {
        var l = u(r, o, a),
          c = s({ hasCustomSiteLinks: i, strategy: null });
        m(
          "se_ai_relevancy_strategy_cleared",
          {
            adgroupID: n,
            inputVersion: l.inputVersion,
            sessionID: l.sessionID,
          },
          {
            new_strategy_id: c.strategy_id,
            new_strategy_type: c.strategy_type,
            previous_strategy_id: l.strategyID,
            previous_strategy_type: e(l.strategyType),
            reason: t,
          },
          !1,
        );
      }
    }
    function C(t, n, r, o, a) {
      var i, l;
      if (n.kind === "generated") {
        var u,
          c,
          d = n.strategySource;
        ((i = {
          adgroupID: n.adgroupID,
          inputVersion: d == null ? void 0 : d.inputVersion,
          sessionID: (u = d == null ? void 0 : d.sessionID) != null ? u : "",
        }),
          (l = {
            strategy_id:
              (c = d == null ? void 0 : d.strategyID) != null ? c : null,
            strategy_type:
              (d == null ? void 0 : d.strategyID) == null
                ? null
                : e(d.strategyType),
          }));
      } else {
        var p,
          _,
          f =
            (p =
              r == null || (_ = r.siteLinksRelevancyStrategy) == null
                ? void 0
                : _.sessionID) != null
              ? p
              : "",
          g = r == null ? void 0 : r.siteLinksRelevancySession;
        ((i = {
          adgroupID: o,
          inputVersion:
            g != null && f !== "" && g.sessionID === f ? g.inputVersion : null,
          sessionID: f,
        }),
          (l = s({ hasCustomSiteLinks: !0, strategy: null })));
      }
      m(
        t,
        i,
        babelHelpers.extends({}, a, l, {
          editor_kind: n.kind,
          link_count: n.originalSiteLinks.size,
        }),
        !1,
      );
    }
    function b(e, t, n) {
      C("se_ai_relevancy_links_editor_opened", e, t, n, {});
    }
    function v(e, t, n, r, o) {
      var a, i;
      C("se_ai_relevancy_links_editor_closed", e, t, n, {
        error_type: (a = o == null ? void 0 : o.errorType) != null ? a : null,
        links_after_count:
          (i = o == null ? void 0 : o.linksAfterCount) != null ? i : null,
        outcome: r,
      });
    }
    ((l.getSEStrategySource = u),
      (l.getSEStrategyPreviewLogFields = c),
      (l.hasSEStrategyPickerChoice = d),
      (l.logSEStrategyPickerOpened = p),
      (l.logSEStrategyPickerSelection = _),
      (l.logSEStrategyPickerDismissed = f),
      (l.logSEGeneratedLinksEdited = g),
      (l.logSEStrategyPickerEligibility = h),
      (l.logSEStrategyClearedByCard = y),
      (l.logSELinksEditorOpened = b),
      (l.logSELinksEditorClosed = v));
  },
  98,
);
