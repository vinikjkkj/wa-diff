__d(
  "WAWebCustomerManagerQplGating",
  ["WAWebABProps", "WAWebCustomerManagerGating"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebCustomerManagerGating").customerManagerEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_contact_manager_qpl_enabled",
          { suppressExposure: !0 },
        )
      );
    }
    l.customerManagerQplEnabled = e;
  },
  98,
);
