__d(
  "AdsCreativeEnrollmentDefaultOnStoreUtils",
  ["AdsAccountStore", "AdsGovernedCreativeFeaturesMutators", "ifRequired"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return m(function (t) {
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
        ? m(function (t) {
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
      var t = [];
      return (
        r("ifRequired")(
          "AdsCreativeFeaturesEligibilityDataProvider",
          function (n) {
            var r,
              o =
                (r = n()
                  .getLoadedMap()
                  .find(function (t) {
                    return t.account_id === e;
                  })) == null
                  ? void 0
                  : r.features_eligibility_map;
            if (
              (o == null ? void 0 : o.log_only_default_decisions_enabled) === !0
            ) {
              var a, i;
              t = Array.from(
                (a =
                  (i = o.creative_enrollment_default_on_eligibility) == null
                    ? void 0
                    : i.keys()) != null
                  ? a
                  : [],
              );
            }
          },
        ),
        t
      );
    }
    function d(e, t) {
      return p(e, function (e) {
        var n;
        return (
          ((n =
            e.features_eligibility_map
              .creative_enrollment_default_on_eligibility) == null
            ? void 0
            : n.get(t)) === !1
        );
      });
    }
    function m(e) {
      return (
        o(
          "AdsGovernedCreativeFeaturesMutators",
        ).isCreativeEnrollmentGovernanceEnabled() &&
        p(r("AdsAccountStore").getSelectedAccountID(), e)
      );
    }
    function p(e, t) {
      if (
        !o(
          "AdsGovernedCreativeFeaturesMutators",
        ).isCreativeEnrollmentGovernanceEnabled() ||
        e == null
      )
        return !1;
      var n = !1;
      return (
        r("ifRequired")(
          "AdsCreativeFeaturesEligibilityDataProvider",
          function (r) {
            n = r()
              .getLoadedMap()
              .some(function (n) {
                return n.account_id === e && t(n);
              });
          },
        ),
        n
      );
    }
    ((l.isCreativeEnrollmentDefaultOnVetoedForSelectedAccount = e),
      (l.isFormatEnrollmentDefaultOnVetoedForSelectedAccount = s),
      (l.isEditorDefaultOnSkippedForDuplicationForSelectedAccount = u),
      (l.getLogOnlyDefaultFeatures = c),
      (l.isCreativeEnrollmentDefaultOnVetoedForAccount = d));
  },
  98,
);
