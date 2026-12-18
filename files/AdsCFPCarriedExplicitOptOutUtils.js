__d(
  "AdsCFPCarriedExplicitOptOutUtils",
  [
    "AdCreativeFeatureActionTypeUtils",
    "AdsAPIAdgroupRecordUtils",
    "AdsCFPCarriedExplicitOptOutStoreUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        o("AdCreativeFeatureActionTypeUtils").isExplicitAdvertiserActionType(
          e,
        ) ||
        e === "PFR_GUIDANCE" ||
        e === "SYD_GUIDANCE" ||
        (e === "DEFAULT" && t === 7) ||
        (e === "UNKOWN" && (t === 2 || t === 3))
      );
    }
    var s = ["creative", "degrees_of_freedom_spec", "creative_features_spec"];
    function u(e, t) {
      var n;
      return (
        o("AdsAPIAdgroupRecordUtils").isDuplicatedAdgroup(e) &&
        ((n = t.get(e.id)) == null ? void 0 : n.isNew) === !0
      );
    }
    function c(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : {};
    }
    function d(e) {
      var t = c(c(e).action_metadata).type;
      return (
        c(e).enroll_status === "OPT_OUT" && (t === "MANUAL" || t === "STICKY")
      );
    }
    function m(e, t, n) {
      return (
        t &&
        d(e) &&
        o(
          "AdsCFPCarriedExplicitOptOutStoreUtils",
        ).isKeepCarriedExplicitOptOutEnabledForSelectedAccount(n)
      );
    }
    function p(e, t, n) {
      try {
        return (
          o(
            "AdsCFPCarriedExplicitOptOutStoreUtils",
          ).isKeepCarriedExplicitOptOutEnabledForSelectedAccount(n) &&
          e().some(function (e) {
            return (
              m(t(e), !0, n) &&
              o(
                "AdsCFPCarriedExplicitOptOutStoreUtils",
              ).isDuplicatedDraftAdgroup(e, n)
            );
          })
        );
      } catch (e) {
        return !1;
      }
    }
    function _(e, t) {
      return t == null ? void 0 : e.getIn([].concat(s, [t]));
    }
    function f(e, t) {
      return m(
        _(e, t),
        o("AdsCFPCarriedExplicitOptOutStoreUtils").isKeptOnEveryAd(t),
        t,
      );
    }
    function g(e) {
      return p(e, function (e) {
        var t;
        return (t = e.creative) == null ||
          (t = t.degrees_of_freedom_spec) == null ||
          (t = t.creative_features_spec) == null
          ? void 0
          : t.pac_recomposition;
      });
    }
    ((l.isDuplicatedDraftAdgroup = o(
      "AdsCFPCarriedExplicitOptOutStoreUtils",
    ).isDuplicatedDraftAdgroup),
      (l.isKeepCarriedExplicitOptOutEnabledForSelectedAccount = o(
        "AdsCFPCarriedExplicitOptOutStoreUtils",
      ).isKeepCarriedExplicitOptOutEnabledForSelectedAccount),
      (l.isAdvertiserMadeCFPWrite = e),
      (l.isUnpublishedDuplicatedAdgroup = u),
      (l.isExplicitOptOutEntry = d),
      (l.isCarriedExplicitOptOut = m),
      (l.shouldDefaultKeepCarriedExplicitOptOut = p),
      (l.getCarriedFeatureSpec = _),
      (l.keepsExplicitOptOut = f),
      (l.shouldCropDefaultKeepCarriedExplicitOptOut = g));
  },
  98,
);
