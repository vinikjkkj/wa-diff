__d(
  "WAWebRecoverDeletedCompanionDevices",
  [
    "WALogger",
    "WAWebDeviceListPk",
    "WAWebSyncDeviceAdvDeviceListJob",
    "WAWebWidFactory",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t) {
      var n = t.deletedDevices,
        a = t.devices;
      return n.length === 0 || r("justknobx")._("2550")
        ? a
        : (o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Prekey 406: recovering ",
                  " deleted companion devices",
                ])),
              n.length,
            )
            .sendLogs("prekeys-deleted-companion", { sampling: 0.01 }),
          c(n),
          d(a, n));
    }
    function c(e) {
      var t = new Map(
        e.map(function (e) {
          return [
            o("WAWebDeviceListPk").createDeviceListPK(e),
            o("WAWebWidFactory").asUserWidOrThrow(e),
          ];
        }),
      );
      o("WAWebSyncDeviceAdvDeviceListJob")
        .syncDeviceListJob(Array.from(t.values()), "message", null, {
          throwOnFailure: !0,
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Deleted companion device-list recovery failed: ",
                  "",
                ])),
              e,
            )
            .sendLogs("prekeys-deleted-companion-recovery-failed", {
              sampling: 0.01,
            });
        });
    }
    function d(e, t) {
      var n = new Set(t);
      return e.filter(function (e) {
        return !n.has(e);
      });
    }
    l.recoverDeletedCompanionFanout = u;
  },
  98,
);
