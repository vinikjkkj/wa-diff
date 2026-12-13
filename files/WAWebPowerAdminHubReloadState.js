__d(
  "WAWebPowerAdminHubReloadState",
  [
    "WAWebPowerAdminHubChannelsAvailable",
    "WAWebPowerAdminHubEventsGating",
    "WAWebTemporaryStorage",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "wa_power_admin_hub_reload_state";
    function s(e) {
      p(babelHelpers.extends({}, m(), { page: e }));
    }
    function u(e) {
      p(babelHelpers.extends({}, m(), { groupsView: e }));
    }
    function c() {
      r("WAWebTemporaryStorage").removeItem(e);
    }
    function d() {
      var e = m(),
        t = e.groupsView,
        n = e.page;
      return (
        c(),
        n == null ? null : { groupsView: n === "groups" ? t : void 0, page: n }
      );
    }
    function m() {
      var t = r("WAWebTemporaryStorage").getItem(e);
      if (t == null) return {};
      var n = null;
      try {
        n = JSON.parse(t);
      } catch (e) {
        return {};
      }
      return { groupsView: g(_(n, "groupsView")), page: f(_(n, "page")) };
    }
    function p(t) {
      r("WAWebTemporaryStorage").setItem(e, JSON.stringify(t));
    }
    function _(e, t) {
      return e != null && typeof e == "object" ? e[t] : void 0;
    }
    function f(e) {
      return (function (e) {
        if (e === "home" || e === "people" || e === "groups") {
          var t = e;
          return t;
        }
        if (
          e === "channels" &&
          o(
            "WAWebPowerAdminHubChannelsAvailable",
          ).isPowerAdminHubChannelsAvailable()
        )
          return "channels";
        if (e === "events")
          return o(
            "WAWebPowerAdminHubEventsGating",
          ).isPowerAdminHubEventsEnabled()
            ? "events"
            : "home";
      })(e);
    }
    function g(e) {
      return (function (e) {
        if (e === "invites" || e === "join_requests" || e === "list") {
          var t = e;
          return t;
        }
      })(e);
    }
    ((l.savePowerAdminHubReloadPage = s),
      (l.savePowerAdminHubReloadGroupsView = u),
      (l.clearPowerAdminHubReloadState = c),
      (l.takePowerAdminHubReloadState = d));
  },
  98,
);
