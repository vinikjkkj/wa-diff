__d(
  "WAWebLabelsDropdownLabelSharing",
  [
    "WASmaxInBizSettingsEnums",
    "WAWebCTWADataSharingModel",
    "WAWebDataSharingUpsellModel",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      e && o("WAWebDataSharingUpsellModel").enableUpsell();
    }
    function s(e, t, n) {
      return e
        ? t &&
            o("WAWebCTWADataSharingModel").CTWADataSharingModel.getValue() ===
              o("WASmaxInBizSettingsEnums").ENUM_FALSE_NOTSET_TRUE.true
        : n;
    }
    function u(e, t) {
      return e ? s(e, t, !1) : void 0;
    }
    function c(e, t) {
      return e ? null : t;
    }
    ((l.enableUpsellForChooseListRows = e),
      (l.getLabelSharing = s),
      (l.getLeadSignalSharing = u),
      (l.getCloseTimeDataSharing = c));
  },
  98,
);
