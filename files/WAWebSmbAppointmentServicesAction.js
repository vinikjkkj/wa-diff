__d(
  "WAWebSmbAppointmentServicesAction",
  [
    "WALogger",
    "WAWebSmbAppointmentServiceCollection",
    "WAWebSmbAppointmentServicesFetchJob",
    "WAWebSmbAppointmentServicesJobs",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["serviceId", "state"],
      s,
      u;
    async function c() {
      try {
        p(
          await o(
            "WAWebSmbAppointmentServicesJobs",
          ).getStoredSmbAppointmentServicesJob(),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "getStoredSmbAppointmentServicesJob failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("smb-appointments-stored-read-failed");
      }
      return d();
    }
    async function d() {
      var e;
      try {
        e = await o(
          "WAWebSmbAppointmentServicesJobs",
        ).refreshSmbAppointmentServicesJob();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "refreshSmbAppointmentServicesJob failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-refresh-failed"),
          "failed"
        );
      }
      return e.result !==
        o("WAWebSmbAppointmentServicesFetchJob")
          .SmbAppointmentServicesFetchResult.Fetched
        ? "failed"
        : (p(e.services), "loaded");
    }
    function m(t) {
      var n = t.serviceId,
        r = t.state,
        o = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return babelHelpers.extends({}, o, { id: n });
    }
    function p(e) {
      (o(
        "WAWebSmbAppointmentServiceCollection",
      ).SmbAppointmentServiceCollection.set(e.map(m)),
        o(
          "WAWebSmbAppointmentServiceCollection",
        ).SmbAppointmentServiceCollection.sort());
    }
    ((l.loadSmbAppointmentServices = c),
      (l.reloadSmbAppointmentServicesFromServer = d),
      (l.toServiceModelAttrs = m));
  },
  98,
);
