__d(
  "AdsCFPCarriedExplicitOptOutStoreUtils",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAccountStore",
    "AdsAdgroupDraftFragmentStore",
    "ifRequired",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.id;
      return (
        t != null &&
        o("AdsAPIAdgroupRecordUtils").isDuplicatedAdgroup(e) &&
        s() &&
        r("AdsAdgroupDraftFragmentStore").isNew(t) === !0
      );
    }
    function s() {
      var e = r("AdsAccountStore").getSelectedAccountID();
      if (e == null) return !1;
      var t = !1;
      return (
        r("ifRequired")(
          "AdsCreativeFeaturesEligibilityDataProvider",
          function (n) {
            t = n()
              .getLoadedMap()
              .some(function (t) {
                return (
                  t.account_id === e &&
                  t.features_eligibility_map
                    .keep_carried_explicit_opt_out_for_duplication === !0
                );
              });
          },
        ),
        t
      );
    }
    ((l.isDuplicatedDraftAdgroup = e),
      (l.isKeepCarriedExplicitOptOutEnabledForSelectedAccount = s));
  },
  98,
);
