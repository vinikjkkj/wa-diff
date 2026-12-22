__d(
  "WAWebGroupMuseMemberGating",
  ["WAWebABProps", "WAWebBotGroupGatingUtils", "WAWebGroupMuseDisplayGating"],
  function (t, n, r, o, a, i, l) {
    var e = !1,
      s = new Set();
    function u(e) {
      return (
        o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled(e) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_companion_enabled",
          e,
        ) === !0 &&
        o("WAWebGroupMuseDisplayGating").isGroupMuseDisplayEnabled(e) &&
        o("WAWebABProps").getABPropConfigValue("ai_group_muse_enabled", e) ===
          !0 &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_member_connectors_enabled",
          e,
        ) === !0
      );
    }
    function c() {
      return u({ suppressExposure: !0 });
    }
    function d() {
      return e;
    }
    function m() {
      ((e = !0),
        s.forEach(function (e) {
          return e();
        }));
    }
    function p(e) {
      return (
        s.add(e),
        function () {
          s.delete(e);
        }
      );
    }
    ((l.isGroupMuseMemberAccessEnabled = u),
      (l.isGroupMuseMemberAccessEnabledWithoutExposure = c),
      (l.areGroupMuseMemberEntryPointsHidden = d),
      (l.hideGroupMuseMemberEntryPoints = m),
      (l.subscribeToGroupMuseMemberEntryPointsHidden = p));
  },
  98,
);
