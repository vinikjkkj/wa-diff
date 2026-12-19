__d(
  "WAWebCustomerManagerSavedBenefitGate",
  [
    "WAWebCmd",
    "WAWebCustomerManagerBenefitGating",
    "WAWebCustomerManagerGating",
    "WAWebFeatureFlagCollection",
    "WAWebFeatureFlagName",
    "WAWebMetaOneGating",
    "WAWebMetaOneSubscriptionActions",
    "WAWebNoop",
    "WAWebSubscriptionCollection",
    "WAWebSubscriptionFeatureFlagActions",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["add", "remove", "reset", "change:enabled"],
      s = ["add", "remove", "reset", "change:isDeactivated", "change:source"];
    function u(e, t) {
      return (
        e === void 0 && (e = o("WAWebMetaOneGating").getMetaOneEligibility()),
        o("WAWebCustomerManagerGating").customerManagerPanelEnabled(e) && c(t)
      );
    }
    function c(e) {
      return !o(
        "WAWebCustomerManagerBenefitGating",
      ).customerManagerBenefitGatingEnabled(e) ||
        !o("WAWebMetaOneSubscriptionActions").hasActiveMetaOneSubscription()
        ? !0
        : h();
    }
    function d() {
      return _()
        ? c({ suppressExposure: !0 })
          ? "ALLOWED"
          : "BLOCKED"
        : "GATING_OFF";
    }
    function m(e, t) {
      return (
        !o(
          "WAWebCustomerManagerBenefitGating",
        ).customerManagerBenefitGatingEnabled(t) || e !== "BLOCKED"
      );
    }
    function p() {
      return (
        _() &&
        o("WAWebMetaOneSubscriptionActions").hasActiveMetaOneSubscription() &&
        h()
      );
    }
    function _() {
      return o(
        "WAWebCustomerManagerBenefitGating",
      ).customerManagerBenefitGatingEnabled({ suppressExposure: !0 });
    }
    function f(e) {
      if (!_()) return r("WAWebNoop");
      var t = g(function () {
        (e(), _() || t());
      });
      return t;
    }
    function g(t) {
      return (
        o("WAWebFeatureFlagCollection").FeatureFlagCollection.on(e, t),
        o("WAWebSubscriptionCollection").SubscriptionCollection.on(s, t),
        o("WAWebCmd").Cmd.on("on_ab_props_update_from_bridge", t),
        function () {
          (o("WAWebFeatureFlagCollection").FeatureFlagCollection.off(e, t),
            o("WAWebSubscriptionCollection").SubscriptionCollection.off(s, t),
            o("WAWebCmd").Cmd.off("on_ab_props_update_from_bridge", t));
        }
      );
    }
    function h() {
      return o(
        "WAWebSubscriptionFeatureFlagActions",
      ).isSubscriptionFeatureFlagEnabled(
        o("WAWebFeatureFlagName").FeatureFlagName.BIZ_WA_CONTACT_MANAGER,
      );
    }
    ((l.customerManagerEntryEnabled = u),
      (l.allowsCustomerManagerEntry = c),
      (l.getCustomerManagerSavedBenefitEntry = d),
      (l.allowsCustomerManagerSavedBenefitEntry = m),
      (l.grantsCustomerManagerPaidAccess = p),
      (l.isCustomerManagerSavedBenefitGatingOn = _),
      (l.subscribeToCustomerManagerSavedBenefitWhileOn = f),
      (l.subscribeToCustomerManagerSavedBenefitInputs = g));
  },
  98,
);
