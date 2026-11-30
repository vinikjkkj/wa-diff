__d(
  "AdsEventsManagerAppCustomConversionEligibilityUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { can_create: !1 };
    function l(t) {
      return t.hasValue()
        ? { eligibility: t.getValueEnforcing(), isLoading: !1 }
        : { eligibility: e, isLoading: !t.hasError() };
    }
    ((i.APP_CUSTOM_CONVERSION_INELIGIBLE = e),
      (i.resolveAppCustomConversionEligibility = l));
  },
  66,
);
