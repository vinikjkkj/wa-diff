__d(
  "WAWebOrganizationsMexNotificationHandlers",
  ["JSResourceForInteraction", "WAWebLazyLoadedRetriable"],
  function (t, n, r, o, a, i, l) {
    var e = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebMexOrgMemberUpdateNotificationHandler",
        )
          .__setRef("WAWebOrganizationsMexNotificationHandlers")
          .load();
      }, "OrgMemberUpdateNotificationHandler"),
      s = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebMexOrgUpdateNotificationHandler",
        )
          .__setRef("WAWebOrganizationsMexNotificationHandlers")
          .load();
      }, "OrgUpdateNotificationHandler"),
      u = {
        NotificationOrgMemberPnLidChange: c,
        NotificationOrgMemberUpdate: d,
        NotificationOrgUpdate: m,
      };
    async function c(t, n) {
      var r = await e(),
        o = r.mexHandleOrgMemberPnLidChange;
      return o(t, n);
    }
    async function d(t, n) {
      var r = await e(),
        o = r.mexHandleOrgMemberUpdate;
      return o(t, n);
    }
    async function m(e, t) {
      var n = await s(),
        r = n.mexHandleOrgUpdate;
      return r(e, t);
    }
    l.default = u;
  },
  98,
);
