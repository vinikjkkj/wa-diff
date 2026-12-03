__d(
  "WAWebMexContactSyncGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_mex_contact_discovery_enabled",
        ) === !0
      );
    }
    function s() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_mex_contact_discovery_bulk_import_enabled",
        ) === !0
      );
    }
    function u() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_mex_contacts_delta_sync_enabled",
        ) === !0
      );
    }
    ((l.isMexContactDiscoveryEnabled = e),
      (l.isMexContactDiscoveryBulkImportEnabled = s),
      (l.isMexContactsDeltaSyncEnabled = u));
  },
  98,
);
