__d(
  "WAWebCustomerManagerBenefitGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_contact_manager_benefit_gating_enabled",
        e,
      );
    }
    l.customerManagerBenefitGatingEnabled = e;
  },
  98,
);
