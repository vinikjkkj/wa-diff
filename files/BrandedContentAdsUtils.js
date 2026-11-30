__d(
  "BrandedContentAdsUtils",
  ["ApiDynamicCreativeOptimizationTypes", "gkx", "isFalsey", "isTruthy"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r;
      if (!s(e)) return !1;
      var o = (r = e.from) == null ? void 0 : r.id;
      return o !== t && o !== n;
    }
    function s(e) {
      return (
        (e == null ? void 0 : e.has_sponsors) === !0 ||
        (e == null ? void 0 : e.sponsor_tags) != null
      );
    }
    function u(e) {
      var t;
      return (e == null || (t = e.data) == null ? void 0 : t.length) === 1;
    }
    function c(e, t) {
      return (
        t === void 0 && (t = !1),
        t ||
          s(e) ||
          u(e == null ? void 0 : e.coauthor_producers) ||
          ((e == null ? void 0 : e.is_instagram_post) === !0 && d(e))
      );
    }
    function d(e) {
      var t, n, r, o;
      return (
        new Set(
          []
            .concat(
              (t =
                e == null || (n = e.coauthor_producers) == null
                  ? void 0
                  : n.data) != null
                ? t
                : [],
              (r = e == null || (o = e.sponsors) == null ? void 0 : o.data) !=
                null
                ? r
                : [],
            )
            .map(function (e) {
              return e.id;
            }),
        ).size > 1
      );
    }
    function m(e) {
      var t;
      return r("isTruthy")(
        e == null || (t = e.data) == null ? void 0 : t.length,
      );
    }
    function p(e) {
      var t;
      return r("isTruthy")(
        e == null || (t = e.partnership_ads_identities) == null
          ? void 0
          : t.is_recommended,
      );
    }
    function _(t, n, o, a, i) {
      return (
        a !== r("ApiDynamicCreativeOptimizationTypes").PLACEMENT &&
        (t == null || e(t, n, o)) &&
        !i
      );
    }
    function f(e, t) {
      return g(e == null ? void 0 : e.partnership_ads_identities, t);
    }
    function g(e, t) {
      var n = e == null ? void 0 : e.secondary_identities;
      if (r("isTruthy")(n) && n.length > 0) {
        var o = n.some(function (e) {
          var n = e == null ? void 0 : e.pa_permission_capabilities,
            o = r("isTruthy")(n) && Array.isArray(n) && n.includes(t);
          return !o;
        });
        return !o;
      }
      return !1;
    }
    function h(e, t) {
      var n = e == null ? void 0 : e.secondary_identities;
      if (r("isFalsey")(n) || n.length === 0) return !1;
      var o = n.some(function (e) {
        var n,
          o =
            (n = e.pa_permission_capabilities) == null
              ? void 0
              : n.includes("CAN_USE_AUDIO_SWAP");
        if (r("isTruthy")(t)) {
          var a;
          return ((a = e.ig_user) == null ? void 0 : a.id) === t && o;
        }
        return o;
      });
      return o;
    }
    function y() {
      return r("gkx")("12607") ? 3 : 1;
    }
    function C(e, t, n, o, a, i, l) {
      var s = !r("isFalsey")(n) || !r("isFalsey")(o),
        u = !r("isFalsey")(a) || !r("isFalsey")(i);
      if (e && s && u) {
        if (!r("isFalsey")(t)) return { instagramUserID: null, pageID: t };
        var c = l === "SPONSOR_BOOST" || l === "SPONSOR_INLINE",
          d = c ? a : n,
          m = c ? i : o,
          p = r("isFalsey")(d) ? null : d;
        return p != null || r("isFalsey")(m)
          ? { instagramUserID: null, pageID: p }
          : { instagramUserID: m, pageID: p };
      }
      var _ = s ? n : a,
        f = s ? o : i,
        g = r("isFalsey")(_) ? null : _;
      return g != null || r("isFalsey")(f)
        ? { instagramUserID: null, pageID: g }
        : { instagramUserID: f, pageID: g };
    }
    function b(e, t, n) {
      return e != null
        ? e === t
        : n === "SPONSOR_BOOST" || n === "SPONSOR_INLINE";
    }
    function v(e) {
      var t = e.brandedContentBoostingType,
        n = e.partnershipAdsAdvertiserPageID,
        r = e.primaryIdentityFBPageID,
        o = e.secondaryFBPageID,
        a = e.secondaryIGAccountID,
        i = e.v2InstagramUserID,
        l = b(n, o, t),
        s = l ? o : r,
        u = l ? a : i;
      return { fbPageID: s === "" ? null : s, igUserID: u === "" ? null : u };
    }
    ((l.isBrandedContentPost = s),
      (l.isEligibleIGCollabPost = u),
      (l.isPartnershipAdPost = c),
      (l.isMultipleMentionsIGPost = d),
      (l.isCollabPost = m),
      (l.isSuggestedPost = p),
      (l.isMCAEnabled = _),
      (l.hasUpgradedPAPermissionForCapability = f),
      (l.identitiesHaveUpgradedPAPermissionForCapability = g),
      (l.hasUpgradedPAPermissionForAudioSwap = h),
      (l.getDefaultPartnershipAdFormat = y),
      (l.getBusinessAssetIDsForLogging = C),
      (l.isAdvertiserSecondaryIdentity = b),
      (l.getAdvertiserIdentities = v));
  },
  98,
);
