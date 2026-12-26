__d(
  "AdsBusinessConstraintsAccountControlInfoDataLoader",
  ["AdsGraphAPI", "adsObserveRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        o("adsObserveRuntimeType").adsObserveIDKinds(
          "any_type:account_control_info_account_ids",
          [e],
        ),
        o("AdsGraphAPI")
          .get(i.id)
          .adaccount(e)
          .edge("account_controls")
          .get(t == null ? null : { fields: t })
      );
    }
    function s(e, t) {
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e)
        .edge("account_controls")
        .post(t);
    }
    ((l.loadAccountControlInfoForAccount = e),
      (l.updateAccountControlInfoForAccount = s));
  },
  98,
);
