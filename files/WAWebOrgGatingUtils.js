__d(
  "WAWebOrgGatingUtils",
  ["WAWebABProps", "WAWebWorkFeature"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebABProps").getABPropConfigValue("whatsapp_orgs_enabled") &&
        !o("WAWebWorkFeature").isWork()
      );
    }
    function s() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue("wa_orgs_status_receiver_web")
      );
    }
    ((l.isOrgsEnabled = e), (l.isOrgStatusReceiverEnabled = s));
  },
  98,
);
