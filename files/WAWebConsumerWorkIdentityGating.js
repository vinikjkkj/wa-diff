__d(
  "WAWebConsumerWorkIdentityGating",
  ["WAWebABProps", "WAWebWorkFeature"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebABProps").getABPropConfigValue(
          "consumer_work_identity_card_enabled",
        )
      );
    }
    l.isConsumerWorkIdentityEnabled = e;
  },
  98,
);
