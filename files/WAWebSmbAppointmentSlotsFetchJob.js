__d(
  "WAWebSmbAppointmentSlotsFetchJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebRelayClient",
    "WAWebSmbAppointmentSlotsFetchJobQuery.graphql",
    "WAWebSmbAppointmentsGating",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebSmbAppointmentSlotsFetchJobQuery.graphql")),
      c = new Set([5259002, 5259008]);
    async function d(e) {
      if (
        !o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled() ||
        !r("WAWebNetworkStatus").isOnline()
      )
        return { type: "failed" };
      try {
        var t,
          n = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
            function (t) {
              return o("WAWebRelayClient").fetchQuery(
                u,
                {
                  service_id: e.serviceId,
                  start_date: e.startDate,
                  days: e.days,
                },
                { accessToken: t, environmentType: "facebook" },
              );
            },
          ),
          a =
            n == null || (t = n.xfb_wa_appointment_slots) == null
              ? void 0
              : t.slots_by_date;
        if (a == null)
          throw r("err")("xfb_wa_appointment_slots returned no dates");
        return { type: "loaded", slots: p(a) };
      } catch (e) {
        if (_(e)) return { type: "service_unavailable" };
        var i =
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? o("WAWebGraphQLServerError").formatGraphQLServerError(e)
            : "";
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "fetchSmbAppointmentSlots failed ",
                  "",
                ])),
              i,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-slots-fetch-failed"),
          { type: "failed" }
        );
      }
    }
    function m(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("fetchSmbAppointmentSlots", d, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    function p(e) {
      var t = [];
      for (var n of e)
        for (var r of n.slots) {
          var o = r.end,
            a = r.start;
          a != null &&
            o != null &&
            o > a &&
            t.push({ startTimeSec: a, endTimeSec: o });
        }
      return t.sort(function (e, t) {
        return e.startTimeSec - t.startTimeSec;
      });
    }
    function _(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return c.has(t);
        })
      );
    }
    ((l.fetchSmbAppointmentSlots = d), (l.fetchSmbAppointmentSlotsJob = m));
  },
  98,
);
