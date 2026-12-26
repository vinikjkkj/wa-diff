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
        ((t = (n = h(e).siteLinks) == null ? void 0 : n.size) != null ? t : 0) >
        0
      );
    }
    function f(e, t) {
      var n, r, o, a, i, l, s, u, c, d;
      return (
        ((n = e.site_link_id) != null ? n : null) ===
          ((r = t.site_link_id) != null ? r : null) &&
        ((o = e.site_link_title) != null ? o : null) ===
          ((a = t.site_link_title) != null ? a : null) &&
        ((i = e.site_link_url) != null ? i : null) ===
          ((l = t.site_link_url) != null ? l : null) &&
        ((s = e.site_link_image_url) != null ? s : null) ===
          ((u = t.site_link_image_url) != null ? u : null) &&
        ((c = e.site_link_image_hash) != null ? c : null) ===
          ((d = t.site_link_image_hash) != null ? d : null)
      );
    }
    function g(e, t) {
      var n,
        o,
        a =
          (n = e == null ? void 0 : e.filter(d)) != null
            ? n
            : r("immutable").List(),
        i =
          (o = t == null ? void 0 : t.filter(d)) != null
            ? o
            : r("immutable").List();
      return (
        a.size === i.size &&
        a.every(function (e, t) {
          var n = i.get(t);
          return n != null && f(e, n);
        })
      );
    }
    function h(e, t) {
      var n,
        o,
        a = p(e),
        i = ((n = a == null ? void 0 : a.size) != null ? n : 0) > 0,
        l = e == null ? void 0 : e.siteLinksRelevancyStrategy,
        s = !r("immutable").is(a, e == null ? void 0 : e.siteLinks),
        u =
          (e == null || (o = e.siteLinksEditDraft) == null
            ? void 0
            : o.kind) === "custom";
      if (
        t != null &&
        !u &&
        ((e == null ? void 0 : e.managedSiteLinksLocalState) == null ||
          g(a, t.siteLinks)) &&
        !r("justknobx")._("8915")
      )
        return { siteLinks: a, managedSiteLinksLocalState: null };
      var c = u
          ? {
              discoverySiteLinks: a,
              siteLinksCustomDraft: a,
              siteLinksEditDraft: null,
            }
          : {},
        d =
          u && !i
            ? {
                dynamicSiteLinksSpec: {
                  enrollActionType: "MANUAL",
                  enrollStatus: "OPT_OUT",
                },
              }
            : {},
        m = {};
      return (
        (s || u) &&
          l != null &&
          (m.siteLinksRelevancyStrategy = babelHelpers.extends(
            {},
            l,
            u ? { hasUserSelectedCustom: !0 } : {},
            { selectedStrategyID: null },
          )),
        babelHelpers.extends({ siteLinks: a }, c, d, m, {
          managedSiteLinksLocalState: null,
          siteExtension: {
            enrollStatus: i ? "OPT_IN" : "OPT_OUT",
            enrollActionType: "MANUAL",
            userModifiedEnrollStatus: !0,
          },
          siteLinksDataConsented: {
            enrollStatus: i ? "OPT_IN" : "OPT_OUT",
            enrollActionType: "MANUAL",
            hasSessionConsentWrite: !0,
          },
        })
      );
    }
    function y(e, t, n) {
      return e !== "OPT_OUT" && (t > 0 || n === "OPT_IN");
    }
    function C(e, t) {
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
    function b(e) {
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
    function v(e) {
      var t = e == null ? void 0 : e.values().next().value;
      return (
        (t == null ? void 0 : t.is_defaulting_eligible) === !0 &&
        (t == null ? void 0 : t.site_link_url_recommender_type) != null
      );
    }
    function S(e) {
      var t = e == null ? void 0 : e.values().next().value;
      return (
        (t == null ? void 0 : t.is_defaulting_eligible) === !0 &&
        r("gkx")("6334")
      );
    }
    function R(e) {
      return v(e) || S(e);
    }
    function L() {
      return r("gkx")("1857");
    }
    function E() {
      return (
        r("shouldServeSERelevanceSessionSiteLinks")() &&
        r("justknobx")._("6132")
      );
    }
    function k(e) {
      var t = e.currentEnrollStatus,
        n = e.dataConsentToWrite,
        r = e.dynamicEnrollStatusToWrite,
        o = e.enrollStatusToWrite,
        a = e.siteLinkCount;
      return (
        E() &&
        n == null &&
        a === 0 &&
        o !== "OPT_OUT" &&
        t == null &&
        r !== "OPT_IN"
      );
    }
    function I(e) {
      return {
        dynamicSiteLinksSpec: {
          enrollStatus: e ? "OPT_IN" : "OPT_OUT",
          enrollActionType: "MANUAL",
        },
      };
    }
    function T(e, t, n) {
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
          hasSessionConsentWrite: !0,
        },
      };
    }
    function D(e, t, n, r, o, a) {
      var i,
        l =
          t === "OPT_IN" ||
          (t == null &&
            ((i = n == null ? void 0 : n.size) != null ? i : 0) > 0 &&
            (r ? R(n) : !0));
      return e
        ? l || (o === "OPT_IN" && t !== "OPT_OUT")
        : a === "OPT_IN" || o === "OPT_IN";
    }
    function x(e) {
      var t;
      return (
        (e == null ? void 0 : e.isSiteLinksFormatConsentOff) === !0 &&
        ((t = e.siteExtension) == null
          ? void 0
          : t.userModifiedEnrollStatus) !== !0
      );
    }
    function $(e, t) {
      return (
        e != null &&
        (o("AdCreativeFeatureActionTypeUtils").isExplicitAdvertiserActionType(
          t,
        ) ||
          (t === "STICKY" && e === "OPT_OUT"))
      );
    }
    function P(t, n, a, i, l) {
      var u,
        c,
        d,
        m,
        p,
        _,
        f =
          (u = t == null ? void 0 : t.getValueEnforcing()) != null
            ? u
            : r("immutable").List(),
        g = f.size > 0,
        h = g ? "OPT_IN" : i,
        y =
          n ===
          o("AdsMetadataWebsiteSourceItemTypes").SalesChannel.DISCOVERY_LINKS
            ? f
            : a,
        C = {
          discoverySiteLinks: f,
          siteLinks: y,
          siteExtension: { enrollStatus: h, enrollActionType: "DEFAULT" },
          siteLinksDataConsented: {
            enrollStatus: h,
            enrollActionType: "DEFAULT",
            scope: "DATA_CONSENT_ELIGIBLE",
          },
        },
        b =
          l == null || (c = l.currentPluginState) == null
            ? void 0
            : c.siteLinksDataConsented,
        v =
          l == null || (d = l.currentPluginState) == null
            ? void 0
            : d.siteExtension,
        S = g || y.size > 0,
        R = S || i === "OPT_IN",
        L =
          $(
            b == null ? void 0 : b.enrollStatus,
            b == null ? void 0 : b.enrollActionType,
          ) &&
          (R || (b == null ? void 0 : b.enrollStatus) !== "OPT_IN"),
        E =
          ($(
            v == null ? void 0 : v.enrollStatus,
            v == null ? void 0 : v.enrollActionType,
          ) ||
            ((v == null ? void 0 : v.enrollStatus) != null &&
              v.userModifiedEnrollStatus === !0)) &&
          (R || (v == null ? void 0 : v.enrollStatus) !== "OPT_IN"),
        k = l == null ? void 0 : l.explicitIsOptIn,
        I = k === !1 || (k === !0 && R),
        D = !L && S;
      if (l == null || (!I && !L && !E && !D))
        return { hasSiteLinks: g, isConsentDecided: !1, pluginState: C };
      var x = C.siteExtension,
        P = C.siteLinksDataConsented,
        N = babelHelpers.objectWithoutPropertiesLoose(C, e);
      if (I) {
        var M =
          k === !1 && (b == null ? void 0 : b.enrollStatus) === "OPT_OUT"
            ? {}
            : T(k === !0, y.size > 0 ? y : f, i);
        return {
          hasSiteLinks: g,
          isConsentDecided: !0,
          pluginState: babelHelpers.extends({}, N, M),
        };
      }
      var w = D ? l.getLateDefaultState(f) : null,
        A =
          (m = w) == null || (m = m.siteLinksDefaultingDecision) == null
            ? void 0
            : m.reason;
      n !==
        o("AdsMetadataWebsiteSourceItemTypes").SalesChannel.DISCOVERY_LINKS &&
        ((p = w) == null || (p = p.siteLinksDataConsented) == null
          ? void 0
          : p.enrollActionType) !== "STICKY" &&
        A !== "PE_DEFAULTING" &&
        (w = null);
      var F =
          (E &&
            (((_ = w) == null || (_ = _.siteLinksDataConsented) == null
              ? void 0
              : _.enrollStatus) !== "OPT_OUT" ||
              (v == null ? void 0 : v.enrollStatus) === "OPT_OUT")) ||
          (L && (b == null ? void 0 : b.enrollStatus) !== "OPT_IN"),
        O;
      if (w != null) {
        var B = w,
          W = B.siteExtension,
          q = babelHelpers.objectWithoutPropertiesLoose(B, s);
        O = F ? q : w;
      } else {
        var U = F ? {} : { siteExtension: x },
          V = L ? {} : { siteLinksDataConsented: P };
        O = babelHelpers.extends({}, U, V);
      }
      return {
        hasSiteLinks: g,
        isConsentDecided: L || w != null,
        pluginState: babelHelpers.extends({}, N, O),
      };
    }
    ((l.filterManualSiteLinks = u),
      (l.appendManualSiteLink = c),
      (l.isSiteLinkManual = d),
      (l.getDefaultSalesChannel = m),
      (l.hasManagedLinksToApply = _),
      (l.getManagedLinksApplyState = h),
      (l.isSEDataConsented = y),
      (l.getSEFormatConsentSourcePluginDecision = C),
      (l.getSEFormatConsentSourcePluginFallbackDecision = b),
      (l.shouldV2DefaultOn = v),
      (l.shouldMLDefaultOn = S),
      (l.shouldDefaultOn = R),
      (l.isSiteExtensionsDefaultSettingControlled = L),
      (l.isSEUndecidedConsentEnabled = E),
      (l.isSiteLinksDataConsentUndecided = k),
      (l.computeDynamicSiteLinksPluginState = I),
      (l.computeToggleClickPluginState = T),
      (l.computeInitialIsOptIn = D),
      (l.isSiteLinksFormatConsentOffInModal = x),
      (l.computeSourceUrlChangePluginState = P));
  },
  98,
);
