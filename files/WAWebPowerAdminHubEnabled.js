__d(
  "WAWebPowerAdminHubEnabled",
  ["WAWebABProps", "WAWebOrgGatingUtils", "WAWebWorkFeature"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebOrgGatingUtils").isOrgsEnabled() ||
        (!o("WAWebWorkFeature").isWork() &&
          o("WAWebABProps").getABPropConfigValue("web_admin_hub"))
      );
    }
    l.isPersonalOrOrgAdminHubEnabled = e;
  },
  98,
);
