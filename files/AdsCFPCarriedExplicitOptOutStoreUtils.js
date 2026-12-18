__d(
  "AdsCFPCarriedExplicitOptOutStoreUtils",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAccountStore",
    "AdsAdgroupDraftFragmentStore",
    "ifRequired",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      "inline_comment",
      "product_extensions",
      "site_extensions",
      "standard_enhancements",
      "text_optimizations",
    ]);
    function s(e, t) {
      if (u(t)) return !0;
      var n = e.id;
      return (
        n != null &&
        o("AdsAPIAdgroupRecordUtils").isDuplicatedAdgroup(e) &&
        c(t) &&
        r("AdsAdgroupDraftFragmentStore").isNew(n) === !0
      );
    }
    function u(t) {
      return e.has(t) && d("keep_explicit_opt_out_every_ad", t);
    }
    function c(e) {
      return d("keep_carried_explicit_opt_out_for_duplication", e);
    }
    function d(t, n) {
      var o = r("AdsAccountStore").getSelectedAccountID();
      if (o == null) return !1;
      var a = null;
      return (
        r("ifRequired")(
          "AdsCreativeFeaturesEligibilityDataProvider",
          function (e) {
            var n = e()
              .getLoadedMap()
              .find(function (e) {
                return e.account_id === o;
              });
            n != null && (a = n.features_eligibility_map[t] === !0);
          },
        ),
        a != null ? a : e.has(n) && m(t)
      );
    }
    function m(e) {
      try {
        return e === "keep_explicit_opt_out_every_ad"
          ? r("justknobx")._("1712")
          : r("justknobx")._("1763");
      } catch (e) {
        return !1;
      }
    }
    ((l.isDuplicatedDraftAdgroup = s),
      (l.isKeptOnEveryAd = u),
      (l.isKeepCarriedExplicitOptOutEnabledForSelectedAccount = c));
  },
  98,
);
