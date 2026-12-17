__d(
  "WAWebSmbAppointmentUpdateServiceJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebRelayClient",
    "WAWebSmbAppointmentServiceStore",
    "WAWebSmbAppointmentServicesFetchJob",
    "WAWebSmbAppointmentUpdateServiceJobMutation.graphql",
    "WAWebSmbAppointmentsGating",
    "XFBWAAppointmentBookingAcceptMode.facebook",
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
          : (e = n("WAWebSmbAppointmentUpdateServiceJobMutation.graphql")),
      m = new Map([
        [5259002, "not_found"],
        [5259003, "invalid_input"],
      ]);
    async function p(e) {
      var t,
        n = e.changes,
        a = e.serviceId;
      if (
        !o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled() ||
        !r("WAWebNetworkStatus").isOnline()
      )
        return { type: "failed" };
      var i;
      try {
        i = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
          function (e) {
            return o("WAWebRelayClient").commitMutation(
              d,
              { input: g(a, n) },
              { accessToken: e, environmentType: "facebook" },
            );
          },
        );
      } catch (e) {
        var l = y(e);
        if (l != null)
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "updateSmbAppointmentService: the server refused the change: ",
                  "",
                ])),
              l,
            ),
            { type: l }
          );
        var c =
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? o("WAWebGraphQLServerError").formatGraphQLServerError(e)
            : "";
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "updateSmbAppointmentService failed ",
                  "",
                ])),
              c,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-update-service-failed"),
          { type: "failed" }
        );
      }
      var m = f(
          (t = i) == null || (t = t.xfb_wa_update_appointment_service) == null
            ? void 0
            : t.service,
        ),
        p = m.isStored,
        _ = m.service;
      return { type: "updated", service: _, isStored: p };
    }
    function _(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("updateSmbAppointmentService", p, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    function f(e) {
      var t = null;
      try {
        if (e == null)
          throw r("err")(
            "xfb_wa_update_appointment_service returned no service",
          );
        var n = o("WAWebSmbAppointmentServicesFetchJob").toServiceRow(e);
        return (
          (t = n),
          o("WAWebSmbAppointmentServiceStore").saveSmbAppointmentServices([n]),
          { service: n, isStored: !0 }
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "updateSmbAppointmentService could not store the updated service",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-update-service-store-failed"),
          { service: t, isStored: !1 }
        );
      }
    }
    function g(e, t) {
      var n = t.acceptMode,
        r = t.availability,
        o = t.bookingFormFields;
      return {
        service_id: e,
        availability:
          r == null
            ? void 0
            : r.map(function (e) {
                return {
                  day_of_week: e.dayOfWeek,
                  start_time_in_min: e.startTimeInMin,
                  end_time_in_min: e.endTimeInMin,
                };
              }),
        booking_form_fields:
          o == null
            ? void 0
            : o.map(function (e) {
                return { label: e.label, is_enabled: e.isEnabled, key: e.key };
              }),
        accept_mode: n == null ? void 0 : h(n),
        min_notice_minutes: t.minNoticeMinutes,
        max_advance_days: t.maxAdvanceDays,
        slot_capacity: t.slotCapacity,
      };
    }
    function h(e) {
      var t = r("XFBWAAppointmentBookingAcceptMode.facebook").cast(e);
      if (t == null)
        throw r("err")("Unknown accept_mode for an appointment service change");
      return t;
    }
    function y(e) {
      if (!(e instanceof o("WAWebGraphQLServerError").GraphQLServerError))
        return null;
      for (var t of e.source.errors) {
        var n = t.code,
          r = m.get(n);
        if (r != null) return r;
      }
      return null;
    }
    ((l.updateSmbAppointmentService = p),
      (l.updateSmbAppointmentServiceJob = _));
  },
  98,
);
