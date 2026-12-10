__d(
  "WAWebEmployeePendingGroupMetadata",
  ["WALogger", "WAWebGroupMetadataCollection", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t, n, r) {
      var o = await Promise.all([e, u(t, n, r)]),
        a = o[0],
        i = o[1];
      return a && i;
    }
    function u(t, n, a) {
      return new Promise(function (i) {
        if (a.aborted) {
          i(!1);
          return;
        }
        var l = function (t) {
            (window.clearTimeout(u),
              a.removeEventListener("abort", s),
              i(t && !a.aborted));
          },
          s = function () {
            return l(!1);
          },
          u = window.setTimeout(function () {
            return l(!1);
          }, n);
        (a.addEventListener("abort", s),
          r("WAWebGroupMetadataCollection")
            .find(t)
            .then(
              function () {
                return l(!0);
              },
              function (t) {
                (o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[employee_pending_actions] group metadata load failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("employee-pending-group-metadata-failed"),
                  l(!1));
              },
            ));
      });
    }
    ((l.withGroupMetadata = s), (l.loadGroupMetadata = u));
  },
  98,
);
