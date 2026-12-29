__d(
  "WAWebOrgAdminAccessAfterRefusal",
  [
    "WATimeUtils",
    "WAWebGraphQLServerError",
    "WAWebOrgAdminRefusal",
    "WAWebOrgRefreshListAction",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e4,
      s = 1675030,
      u = 0;
    function c(t, n) {
      var r = n === void 0 ? {} : n,
        a = r.orFailedQuery,
        i = a === void 0 ? !1 : a;
      if (!(!o("WAWebOrgAdminRefusal").isOrgAdminRefusal(t) && !(i && m(t)))) {
        var l = o("WATimeUtils").unixTimeMs();
        Math.abs(l - u) >= e &&
          ((u = l),
          o("WAWebOrgRefreshListAction").refreshOrgList({ force: !0 }));
      }
    }
    function d() {
      u = 0;
    }
    function m(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return t === s;
        })
      );
    }
    ((l.checkOrgAdminAccessAfterRefusal = c),
      (l.resetOrgAdminAccessAfterRefusal = d));
  },
  98,
);
