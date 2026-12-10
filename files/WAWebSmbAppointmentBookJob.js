__d(
  "WAWebSmbAppointmentBookJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebRelayClient",
    "WAWebSmbAppointmentBookJobMutation.graphql",
    "WAWebSmbAppointmentStore",
    "WAWebSmbAppointmentsFetchJob",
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
          : (e = n("WAWebSmbAppointmentBookJobMutation.graphql")),
      m = new Map([
        [5259004, "slot_taken"],
        [5259002, "service_unavailable"],
        [5259008, "service_unavailable"],
        [5259003, "invalid_input"],
      ]);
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
              { input: g(e) },
              { accessToken: t, environmentType: "facebook" },
            );
          },
        );
      } catch (e) {
        var a = h(e);
        if (a != null)
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "bookSmbAppointment: the server refused the booking: ",
                  "",
                ])),
              a,
            ),
            { type: a }
          );
        var i =
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? o("WAWebGraphQLServerError").formatGraphQLServerError(e)
            : "";
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "bookSmbAppointment failed ",
                  "",
                ])),
              i,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-book-failed"),
          { type: "failed" }
        );
      }
      var l = await f(
          (t = n) == null || (t = t.xfb_wa_create_appointment) == null
            ? void 0
            : t.appointment,
        ),
        c = l.appointment,
        m = l.isStored;
      return { type: "booked", appointment: c, isStored: m };
    }
    function _(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("bookSmbAppointment", p, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    async function f(e) {
      var t = null;
      try {
        if (
          ((t =
            e == null
              ? null
              : o("WAWebSmbAppointmentsFetchJob").toAppointmentRow(e)),
          t == null)
        )
          throw r("err")(
            "xfb_wa_create_appointment returned no complete appointment",
          );
        return (
          await o("WAWebSmbAppointmentStore").applySmbAppointmentRows([t]),
          { appointment: t, isStored: !0 }
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "bookSmbAppointment could not store the booked appointment",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-book-store-failed"),
          { appointment: t, isStored: !1 }
        );
      }
    }
    function g(e) {
      return {
        kind: "BOOKING",
        start: e.startTimeSec,
        end: e.endTimeSec,
        timezone_id: e.timezoneId,
        service_id: e.serviceId,
        customer_lid: e.customerLid,
        business_note: e.businessNote,
      };
    }
    function h(e) {
      if (!(e instanceof o("WAWebGraphQLServerError").GraphQLServerError))
        return null;
      for (var t of e.source.errors) {
        var n = t.code,
          r = m.get(n);
        if (r != null) return r;
      }
      return null;
    }
    ((l.bookSmbAppointment = p), (l.bookSmbAppointmentJob = _));
  },
  98,
);
