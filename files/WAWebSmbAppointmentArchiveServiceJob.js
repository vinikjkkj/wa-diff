__d(
  "WAWebSmbAppointmentArchiveServiceJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebRelayClient",
    "WAWebSmbAppointmentArchiveServiceJobMutation.graphql",
    "WAWebSmbAppointmentServiceStore",
    "WAWebSmbAppointmentServicesFetchJob",
    "WAWebSmbAppointmentsGating",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d =
        e !== void 0
          ? e
          : (e = n("WAWebSmbAppointmentArchiveServiceJobMutation.graphql")),
      m = 5259002;
    async function p(e) {
      var t;
      if (
        !o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled() ||
        !r("WAWebNetworkStatus").isOnline()
      )
        return { type: "failed" };
      var n;
      try {
        n = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
          function (t) {
            return o("WAWebRelayClient").commitMutation(
              d,
              { service_id: e },
              { accessToken: t, environmentType: "facebook" },
            );
          },
        );
      } catch (e) {
        if (g(e))
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "archiveSmbAppointmentService: the server has no such service",
                ])),
            ),
            { type: "not_found" }
          );
        var a =
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? o("WAWebGraphQLServerError").formatGraphQLServerError(e)
            : "";
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "archiveSmbAppointmentService failed ",
                  "",
                ])),
              a,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-archive-service-failed"),
          { type: "failed" }
        );
      }
      return {
        type: "archived",
        isStored: f(
          (t = n) == null || (t = t.xfb_wa_archive_appointment_service) == null
            ? void 0
            : t.service,
        ),
      };
    }
    function _(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("archiveSmbAppointmentService", p, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    function f(e) {
      try {
        if (e == null)
          throw r("err")(
            "xfb_wa_archive_appointment_service returned no service",
          );
        return (
          o("WAWebSmbAppointmentServiceStore").saveSmbAppointmentServices([
            o("WAWebSmbAppointmentServicesFetchJob").toServiceRow(e),
          ]),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "archiveSmbAppointmentService could not store the archived service",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-archive-service-store-failed"),
          !1
        );
      }
    }
    function g(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return t === m;
        })
      );
    }
    ((l.archiveSmbAppointmentService = p),
      (l.archiveSmbAppointmentServiceJob = _));
  },
  98,
);
