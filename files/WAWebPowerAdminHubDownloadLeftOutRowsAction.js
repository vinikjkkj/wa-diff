__d(
  "WAWebPowerAdminHubDownloadLeftOutRowsAction",
  ["fbt", "WALogger", "WAWebOrgAdminRosterUploadCsv", "getErrorSafe"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = "contacts",
      c = /\.(c[s\u017F]v|txt)$/i;
    function d(t, n) {
      if (t.length !== 0) {
        var a = (n == null ? void 0 : n.replace(c, "")) || u;
        o("WAWebOrgAdminRosterUploadCsv")
          .downloadOrgAdminRosterUploadCsv(a, m(t))
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[power-admin-hub] Add contacts left-out rows download failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t));
          });
      }
    }
    function m(e) {
      return o("WAWebOrgAdminRosterUploadCsv").getOrgAdminRosterUploadCsv(
        [s._(/*BTDS*/ "").toString(), s._(/*BTDS*/ "").toString()],
        e.map(function (e) {
          return [e.sourceName, e.phone];
        }),
      );
    }
    ((l.downloadLeftOutRows = d), (l.getLeftOutRowsCsv = m));
  },
  226,
);
