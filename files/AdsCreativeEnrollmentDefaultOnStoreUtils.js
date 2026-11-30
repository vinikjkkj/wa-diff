__d(
  "AdsCreativeEnrollmentDefaultOnStoreUtils",
  ["AdsAccountStore", "AdsGovernedCreativeFeaturesMutators", "ifRequired"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return c(function (t) {
        var n;
        return (
          ((n =
            t.features_eligibility_map
              .creative_enrollment_default_on_eligibility) == null
            ? void 0
            : n.get(e)) === !1
        );
      });
    }
    function s(e) {
      return o("AdsGovernedCreativeFeaturesMutators").isFDOGovernanceEnabled()
        ? c(function (t) {
            var n;
            return (
              ((n =
                t.features_eligibility_map
                  .format_enrollment_default_on_eligibility) == null
                ? void 0
                : n.get(e)) === !1
            );
          })
        : !1;
    }
    function u() {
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
                    .skip_editor_default_on_for_duplication === !0
                );
              });
          },
        ),
        t
      );
    }
    function c(e) {
      if (
        !o(
          "AdsGovernedCreativeFeaturesMutators",
        ).isCreativeEnrollmentGovernanceEnabled()
      )
        return !1;
      var t = r("AdsAccountStore").getSelectedAccountID();
      if (t == null) return !1;
      var n = !1;
      return (
        r("ifRequired")(
          "AdsCreativeFeaturesEligibilityDataProvider",
          function (r) {
            n = r()
              .getLoadedMap()
              .some(function (n) {
                return n.account_id === t && e(n);
              });
          },
        ),
        n
      );
    }
    ((l.isCreativeEnrollmentDefaultOnVetoedForSelectedAccount = e),
      (l.isFormatEnrollmentDefaultOnVetoedForSelectedAccount = s),
      (l.isEditorDefaultOnSkippedForDuplicationForSelectedAccount = u));
  },
  98,
);
