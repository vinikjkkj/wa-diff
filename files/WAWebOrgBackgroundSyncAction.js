__d(
  "WAWebOrgBackgroundSyncAction",
  [
    "WALogger",
    "WAWebOrgCollection",
    "WAWebOrgFetchDirectoryAction",
    "WAWebOrgRefreshListAction",
    "WAWebOrgViewerRoleUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      var n = t.forceDirectories,
        r = t.forceList;
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[org-sync] background sync force_list=",
            " force_directories=",
            "",
          ])),
        String(r),
        String(n),
      ),
        await o("WAWebOrgRefreshListAction").restoreCachedOrgList());
      var a = await o("WAWebOrgRefreshListAction").refreshOrgList({ force: r });
      if (a.status === "failed")
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-sync] stopped: the org list refresh failed",
              ])),
          ),
          !1
        );
      var i = o("WAWebOrgCollection").OrgCollection.getViewerPrimaryOrgId(),
        l = await Promise.all(
          c(n, i).map(function (e) {
            return o("WAWebOrgFetchDirectoryAction").fetchOrgDirectory(e, {
              createModels: e === i,
              force: n,
            });
          }),
        );
      return (
        a.status === "refreshed" &&
        l.every(function (e) {
          return e.status !== "failed";
        })
      );
    }
    function c(e, t) {
      return e
        ? o("WAWebOrgCollection")
            .OrgCollection.getOrderedOrgs()
            .filter(function (e) {
              return o("WAWebOrgViewerRoleUtils").canReadOrgDirectory(e);
            })
            .map(function (e) {
              return e.id;
            })
        : t == null
          ? []
          : [t];
    }
    l.syncOrgsInBackground = u;
  },
  98,
);
