__d(
  "AdsMetadataSiteExtensionUtils",
  [
    "AdCreativeFeatureActionTypeUtils",
    "AdsMetadataWebsiteSourceItemTypes",
    "gkx",
    "immutable",
    "justknobx",
    "shouldServeSERelevanceSessionSiteLinks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["siteExtension", "siteLinksDataConsented"],
      s = ["siteExtension"];
    function u(e) {
      return e == null ? void 0 : e.filter(d);
    }
    function c(e, t) {
      return e != null ? e.push(t) : r("immutable").List([t]);
    }
    function d(e) {
      return e.site_link_id != null;
    }
    function m(e, t, n, r) {
      return (
        r === void 0 && (r = !1),
        e && t && (r || n)
          ? o("AdsMetadataWebsiteSourceItemTypes").SalesChannel.RETAILER_LINKS
          : o("AdsMetadataWebsiteSourceItemTypes").SalesChannel.DISCOVERY_LINKS
      );
    }
    function p(e) {
      var t,
        n = e == null ? void 0 : e.siteLinks,
        r = e == null ? void 0 : e.managedSiteLinksLocalState;
      if (
        (e == null || (t = e.siteLinksEditDraft) == null ? void 0 : t.kind) ===
        "custom"
      )
        return r != null ? r : e.siteLinksEditDraft.originalSiteLinks;
      if (r == null) return n;
      if (n == null) return r;
      var o = n.filter(function (e) {
        return !d(e);
      });
      return o.concat(r);
    }
    function _(e) {
      var t, n;
      return (
        ((t = (n = f(e).siteLinks) == null ? void 0 : n.size) != null ? t : 0) >
        0
      );
    }
    function f(e) {
      var t,
        n,
        o = p(e),
        a = ((t = o == null ? void 0 : o.size) != null ? t : 0) > 0,
        i = e == null ? void 0 : e.siteLinksRelevancyStrategy,
        l = !r("immutable").is(o, e == null ? void 0 : e.siteLinks),
        s =
          (e == null || (n = e.siteLinksEditDraft) == null
            ? void 0
            : n.kind) === "custom",
        u = s
          ? {
              discoverySiteLinks: o,
              siteLinksCustomDraft: o,
              siteLinksEditDraft: null,
            }
          : {},
        c =
          s && !a
            ? {
                dynamicSiteLinksSpec: {
                  enrollActionType: "MANUAL",
                  enrollStatus: "OPT_OUT",
                },
              }
            : {},
        d = {};
      return (
        (l || s) &&
          i != null &&
          (d.siteLinksRelevancyStrategy = babelHelpers.extends(
            {},
            i,
            s ? { hasUserSelectedCustom: !0 } : {},
            { selectedStrategyID: null },
          )),
        babelHelpers.extends({ siteLinks: o }, u, c, d, {
          managedSiteLinksLocalState: null,
          siteExtension: {
            enrollStatus: a ? "OPT_IN" : "OPT_OUT",
            enrollActionType: "MANUAL",
            userModifiedEnrollStatus: !0,
          },
          siteLinksDataConsented: {
            enrollStatus: a ? "OPT_IN" : "OPT_OUT",
            enrollActionType: "MANUAL",
          },
        })
      );
    }
    function g(e, t, n) {
      return e !== "OPT_OUT" && (t > 0 || n === "OPT_IN");
    }
    function h(e, t) {
      if (e.outcome === "block")
        return {
          blockingReasons: e.blockingReasons,
          decisionOutcome: e.outcome,
          decisionReason: e.reason,
          requestedState: "on",
        };
      var n = !t;
      return {
        blockingReasons: n ? ["DATA_NOT_CONSENTED"] : [],
        decisionOutcome: n ? "block" : e.outcome,
        decisionReason: n ? "DATA_NOT_CONSENTED" : "DEFAULT_ON",
        requestedState: "on",
      };
    }
    function y(e) {
      var t = e.currentActionType,
        n = e.currentEnrollStatus,
        r = e.defaultOffReason,
        a = e.enrollActionType,
        i = e.enrollStatus,
        l = e.isDataConsented,
        s = e.isDefaultEnrollStatus,
        u = e.isDefaultOnVetoed;
      if (!l)
        return {
          blockingReasons: ["DATA_NOT_CONSENTED"],
          decisionOutcome: "block",
          decisionReason: "DATA_NOT_CONSENTED",
          requestedState: "on",
        };
      if (u)
        return {
          blockingReasons: ["DEFAULT_ON_BLOCKED"],
          decisionOutcome: "block",
          decisionReason: "DEFAULT_ON_BLOCKED",
          requestedState: "on",
        };
      var c = i === "OPT_IN",
        d = i === n && a === t;
      if (
        d &&
        o("AdCreativeFeatureActionTypeUtils").isExplicitAdvertiserActionType(a)
      )
        return c
          ? r != null
            ? {
                blockingReasons: ["EXPLICIT_USER_OPT_IN"],
                decisionOutcome: "block",
                decisionReason: "PRESERVE_EXPLICIT_USER_OPT_IN",
                requestedState: "off",
              }
            : {
                blockingReasons: [],
                decisionOutcome: "allow",
                decisionReason: "PRESERVE_EXPLICIT_USER_OPT_IN",
                requestedState: "on",
              }
          : {
              blockingReasons: ["EXPLICIT_USER_OPT_OUT"],
              decisionOutcome: "block",
              decisionReason: "PRESERVE_EXPLICIT_USER_OPT_OUT",
              requestedState: "on",
            };
      if (d)
        return {
          blockingReasons: [],
          decisionOutcome: "allow",
          decisionReason: "PRESERVE_SYSTEM_DECISION",
          requestedState: c ? "on" : "off",
        };
      if (c)
        return {
          blockingReasons: [],
          decisionOutcome: "allow",
          decisionReason: "DEFAULT_ON",
          requestedState: "on",
        };
      if (!s)
        return {
          blockingReasons: [],
          decisionOutcome: "allow",
          decisionReason: "MODAL_STATE_OPT_OUT",
          requestedState: "off",
        };
      var m = r != null ? r : "DEFAULT_ON_BLOCKED";
      return {
        blockingReasons: [m],
        decisionOutcome: "block",
        decisionReason: m,
        requestedState: "on",
      };
    }
    function C(e) {
      var t = e == null ? void 0 : e.values().next().value;
      return (
        (t == null ? void 0 : t.is_defaulting_eligible) === !0 &&
        (t == null ? void 0 : t.site_link_url_recommender_type) != null
      );
    }
    function b(e) {
      var t = e == null ? void 0 : e.values().next().value;
      return (
        (t == null ? void 0 : t.is_defaulting_eligible) === !0 &&
        r("gkx")("6334")
      );
    }
    function v(e) {
      return C(e) || b(e);
    }
    function S() {
      return r("gkx")("1857");
    }
    function R() {
      return (
        r("shouldServeSERelevanceSessionSiteLinks")() &&
        r("justknobx")._("6132")
      );
    }
    function L(e) {
      var t = e.currentEnrollStatus,
        n = e.dataConsentToWrite,
        r = e.dynamicEnrollStatusToWrite,
        o = e.enrollStatusToWrite,
        a = e.siteLinkCount;
      return (
        R() &&
        n == null &&
        a === 0 &&
        o !== "OPT_OUT" &&
        t == null &&
        r !== "OPT_IN"
      );
    }
    function E(e) {
      return {
        dynamicSiteLinksSpec: {
          enrollStatus: e ? "OPT_IN" : "OPT_OUT",
          enrollActionType: "MANUAL",
        },
      };
    }
    function k(e, t, n) {
      var r,
        o =
          e === !0 &&
          (((r = t == null ? void 0 : t.size) != null ? r : 0) > 0 ||
            n === "OPT_IN");
      return {
        siteExtension: {
          enrollStatus: e ? "OPT_IN" : "OPT_OUT",
          enrollActionType: "MANUAL",
          userModifiedEnrollStatus: !0,
        },
        siteLinksDataConsented: {
          enrollStatus: o ? "OPT_IN" : "OPT_OUT",
          enrollActionType: "MANUAL",
          scope: "DATA_CONSENT_ELIGIBLE",
        },
      };
    }
    function I(e, t, n, r, o, a) {
      var i,
        l =
          t === "OPT_IN" ||
          (t == null &&
            ((i = n == null ? void 0 : n.size) != null ? i : 0) > 0 &&
            (r ? v(n) : !0));
      return e
        ? l || (o === "OPT_IN" && t !== "OPT_OUT")
        : a === "OPT_IN" || o === "OPT_IN";
    }
    function T(e) {
      var t;
      return (
        (e == null ? void 0 : e.isSiteLinksFormatConsentOff) === !0 &&
        ((t = e.siteExtension) == null
          ? void 0
          : t.userModifiedEnrollStatus) !== !0
      );
    }
    function D(e, t) {
      return (
        e != null &&
        (o("AdCreativeFeatureActionTypeUtils").isExplicitAdvertiserActionType(
          t,
        ) ||
          (t === "STICKY" && e === "OPT_OUT"))
      );
    }
    function x(t, n, a, i, l) {
      var u,
        c,
        d,
        m,
        p,
        _ =
          (u = t == null ? void 0 : t.getValueEnforcing()) != null
            ? u
            : r("immutable").List(),
        f = _.size > 0,
        g = f ? "OPT_IN" : i,
        h =
          n ===
          o("AdsMetadataWebsiteSourceItemTypes").SalesChannel.DISCOVERY_LINKS
            ? _
            : a,
        y = {
          discoverySiteLinks: _,
          siteLinks: h,
          siteExtension: { enrollStatus: g, enrollActionType: "DEFAULT" },
          siteLinksDataConsented: {
            enrollStatus: g,
            enrollActionType: "DEFAULT",
            scope: "DATA_CONSENT_ELIGIBLE",
          },
        },
        C =
          l == null || (c = l.currentPluginState) == null
            ? void 0
            : c.siteLinksDataConsented,
        b =
          l == null || (d = l.currentPluginState) == null
            ? void 0
            : d.siteExtension,
        v = f || h.size > 0,
        S = v || i === "OPT_IN",
        R =
          D(
            C == null ? void 0 : C.enrollStatus,
            C == null ? void 0 : C.enrollActionType,
          ) &&
          (S || (C == null ? void 0 : C.enrollStatus) !== "OPT_IN"),
        L =
          (D(
            b == null ? void 0 : b.enrollStatus,
            b == null ? void 0 : b.enrollActionType,
          ) ||
            ((b == null ? void 0 : b.enrollStatus) != null &&
              b.userModifiedEnrollStatus === !0)) &&
          (S || (b == null ? void 0 : b.enrollStatus) !== "OPT_IN"),
        E = l == null ? void 0 : l.explicitIsOptIn,
        I = E === !1 || (E === !0 && S),
        T = !R && v;
      if (l == null || (!I && !R && !L && !T))
        return { hasSiteLinks: f, isConsentDecided: !1, pluginState: y };
      var x = y.siteExtension,
        $ = y.siteLinksDataConsented,
        P = babelHelpers.objectWithoutPropertiesLoose(y, e);
      if (I) {
        var N =
          E === !1 && (C == null ? void 0 : C.enrollStatus) === "OPT_OUT"
            ? {}
            : k(E === !0, h.size > 0 ? h : _, i);
        return {
          hasSiteLinks: f,
          isConsentDecided: !0,
          pluginState: babelHelpers.extends({}, P, N),
        };
      }
      var M = T ? l.getLateDefaultState(_) : null,
        w =
          (m = M) == null || (m = m.siteLinksDefaultingDecision) == null
            ? void 0
            : m.reason;
      n !==
        o("AdsMetadataWebsiteSourceItemTypes").SalesChannel.DISCOVERY_LINKS &&
        w !== "COOLDOWN" &&
        w !== "PE_DEFAULTING" &&
        (M = null);
      var A =
          (L &&
            (((p = M) == null || (p = p.siteLinksDataConsented) == null
              ? void 0
              : p.enrollStatus) !== "OPT_OUT" ||
              (b == null ? void 0 : b.enrollStatus) === "OPT_OUT")) ||
          (R && (C == null ? void 0 : C.enrollStatus) !== "OPT_IN"),
        F;
      if (M != null) {
        var O = M,
          B = O.siteExtension,
          W = babelHelpers.objectWithoutPropertiesLoose(O, s);
        F = A ? W : M;
      } else {
        var q = A ? {} : { siteExtension: x },
          U = R ? {} : { siteLinksDataConsented: $ };
        F = babelHelpers.extends({}, q, U);
      }
      return {
        hasSiteLinks: f,
        isConsentDecided: R || M != null,
        pluginState: babelHelpers.extends({}, P, F),
      };
    }
    ((l.filterManualSiteLinks = u),
      (l.appendManualSiteLink = c),
      (l.isSiteLinkManual = d),
      (l.getDefaultSalesChannel = m),
      (l.hasManagedLinksToApply = _),
      (l.getManagedLinksApplyState = f),
      (l.isSEDataConsented = g),
      (l.getSEFormatConsentSourcePluginDecision = h),
      (l.getSEFormatConsentSourcePluginFallbackDecision = y),
      (l.shouldV2DefaultOn = C),
      (l.shouldMLDefaultOn = b),
      (l.shouldDefaultOn = v),
      (l.isSiteExtensionsDefaultSettingControlled = S),
      (l.isSEUndecidedConsentEnabled = R),
      (l.isSiteLinksDataConsentUndecided = L),
      (l.computeDynamicSiteLinksPluginState = E),
      (l.computeToggleClickPluginState = k),
      (l.computeInitialIsOptIn = I),
      (l.isSiteLinksFormatConsentOffInModal = T),
      (l.computeSourceUrlChangePluginState = x));
  },
  98,
);
