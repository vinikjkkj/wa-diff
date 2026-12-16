__d(
  "WAWebSenderKeyRotationGating",
  ["WAWebABProps", "gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      try {
        return r("justknobx")._("3384");
      } catch (e) {
        return !1;
      }
    }
    function s() {
      return c() && r("gkx")("30695");
    }
    function u() {
      return c() && r("gkx")("30696");
    }
    function c() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue(
          "web_sender_key_rotation_fix_enabled",
        )
      );
    }
    ((l.isSenderKeyDistributionRecordEnabled = e),
      (l.isSenderKeyStaleHolderRotationEnabled = s),
      (l.isSenderKeyIdentityChangeRotationEnabled = u));
  },
  98,
);
