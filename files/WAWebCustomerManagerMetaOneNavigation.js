__d(
  "WAWebCustomerManagerMetaOneNavigation",
  ["WAWebCmd", "WAWebCustomerManagerSavedBenefitGate"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o(
        "WAWebCustomerManagerSavedBenefitGate",
      ).customerManagerEntryEnabled()
        ? s
        : null;
    }
    function s() {
      o("WAWebCmd").Cmd.openCustomerManager();
    }
    l.getCustomerManagerOpenerForMetaOne = e;
  },
  98,
);
