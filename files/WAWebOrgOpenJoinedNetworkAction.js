__d(
  "WAWebOrgOpenJoinedNetworkAction",
  [
    "WALogger",
    "WAWebOpenOrgNetworkHomeGridAction",
    "WAWebOrgCollection",
    "WAWebOrgRefreshListAction",
    "WAWebOrgViewerRoleUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      (await o("WAWebOrgRefreshListAction").whenOrgListRefreshSettles(),
        o("WAWebOrgCollection").OrgCollection.get(t) == null &&
          (await o("WAWebOrgRefreshListAction").refreshOrgList({
            bypassCooldown: !0,
          })));
      var n = o("WAWebOrgCollection").OrgCollection.get(t),
        r = n != null && o("WAWebOrgViewerRoleUtils").canReadOrgDirectory(n);
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-join] open joined network: found=",
              " opened=",
              "",
            ])),
          String(n != null),
          String(r),
        ),
        r && o("WAWebOpenOrgNetworkHomeGridAction").openOrgNetworkHomeGrid(t),
        r
      );
    }
    l.openJoinedOrgNetwork = s;
  },
  98,
);
