__d(
  "WAWebUsernameWorkerCompatibleGatingUtils",
  ["WAWebABProps", "WAWebPrimaryFeatures"],
  function (t, n, r, o, a, i, l) {
    var e = 0,
      s = 2;
    function u() {
      return o("WAWebPrimaryFeatures").primaryFeatureEnabled(
        "companion_lid_contact_change_enabled",
      );
    }
    function c() {
      return (
        u() &&
        o("WAWebABProps").getABPropConfigValue("username_contacts_ui_refresh")
      );
    }
    function d() {
      return o("WAWebPrimaryFeatures").primaryFeatureEnabled(
        "username_account_linking_enabled",
      );
    }
    function m() {
      return o("WAWebPrimaryFeatures").primaryFeatureEnabled(
        "username_reservation_only_mode",
      );
    }
    function p() {
      return o("WAWebPrimaryFeatures").primaryFeatureEnabled(
        "username_supported",
      );
    }
    function _() {
      return p() && !m() && !d();
    }
    function f() {
      return (
        p() &&
        o("WAWebABProps").getABPropConfigValue("username_on_companion_mode") !==
          e
      );
    }
    function g(e) {
      return f()
        ? d() || h(e)
          ? "read_only"
          : o("WAWebABProps").getABPropConfigValue(
                "username_on_companion_mode",
              ) === s
            ? "editable"
            : "read_only"
        : "hidden";
    }
    function h(e) {
      return e === "RESERVED" || (e == null && m());
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_username_revocation_client_enabled",
      );
    }
    ((l.usernameContactUIEnabled = u),
      (l.usernameContactsUIRefreshEnabled = c),
      (l.usernameAccountLinkingEnabled = d),
      (l.usernameReservationOnlyMode = m),
      (l.usernameCreationOrReservationEnabled = p),
      (l.isUsernameCreationMode = _),
      (l.usernameShownOnCompanion = f),
      (l.getCompanionUsernameMode = g),
      (l.isUsernameRevocationEnabled = y));
  },
  98,
);
