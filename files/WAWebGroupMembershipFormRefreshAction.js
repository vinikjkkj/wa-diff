__d(
  "WAWebGroupMembershipFormRefreshAction",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMetadataCollection",
    "WAWebGroupQueryJob",
    "WAWebGroupQueryService",
    "WAWebUIListener",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map(),
      u = new Set();
    function c(e) {
      return s.has(e);
    }
    function d(e) {
      s.has(e) ||
        u.has(e) ||
        (u.add(e),
        p(e).then(function (t) {
          var n;
          u.delete(e);
          var a =
            (n = r("WAWebGroupMetadataCollection").get(e)) == null
              ? void 0
              : n.participants;
          if (!(!t || a == null || !a.iAmAdmin())) {
            var i = new (o("WAWebUIListener").Listener)(
              a,
              "change:isAdmin remove bulk_remove reset",
              function () {
                if (!a.iAmAdmin()) {
                  var t;
                  ((t = s.get(e)) == null || t.disengage(), s.delete(e));
                }
              },
            );
            (i.engage(), s.set(e, i));
          }
        }));
    }
    function m(e) {
      o(
        "WAWebGroupMembershipFormGating",
      ).isGroupMembershipFormSettingEnabled() && d(e);
    }
    async function p(t) {
      try {
        return await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupQueryService").GroupQueryService,
              ).tryQueryAndUpdateGroupMetadataById
            : o("WAWebGroupQueryJob").tryQueryAndUpdateGroupMetadataById
        )({ id: t, request: "interactive" });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[gmf] group query for the membership form failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    ((l.isGroupMembershipFormRefreshed = c),
      (l.refreshGroupMembershipForm = d),
      (l.refreshGroupMembershipFormAfterPromotion = m));
  },
  98,
);
