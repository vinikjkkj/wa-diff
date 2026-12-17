__d(
  "WAWebSmbAppointmentCreateServiceJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebRelayClient",
    "WAWebSmbAppointmentCreateServiceJobMutation.graphql",
    "WAWebSmbAppointmentServiceStore",
    "WAWebSmbAppointmentServicesFetchJob",
    "WAWebSmbAppointmentsGating",
    "XFBWAAppointmentBookingAcceptMode.facebook",
    "XFBWAAppointmentLocationType.facebook",
    "XFBWAAppointmentServiceColor.facebook",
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
          : (e = n("WAWebSmbAppointmentCreateServiceJobMutation.graphql")),
      m = 5259003;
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
        if (h(e))
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "createSmbAppointmentService: the server refused the service as invalid input",
                ])),
            ),
            { type: "invalid_input" }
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
                  "createSmbAppointmentService failed ",
                  "",
                ])),
              a,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-create-service-failed"),
          { type: "failed" }
        );
      }
      var i = await f(
          (t = n) == null || (t = t.xfb_wa_create_appointment_service) == null
            ? void 0
            : t.service,
        ),
        l = i.isStored,
        c = i.service;
      return { type: "created", service: c, isStored: l };
    }
    function _(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("createSmbAppointmentService", p, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    async function f(e) {
      var t = null;
      try {
        if (e == null)
          throw r("err")(
            "xfb_wa_create_appointment_service returned no service",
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
                  "createSmbAppointmentService could not store the created service",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-create-service-store-failed"),
          { service: t, isStored: !1 }
        );
      }
    }
    function g(e) {
      var t = e.color;
      return {
        title: e.title,
        duration_minutes: e.durationMinutes,
        color:
          t == null
            ? null
            : y(r("XFBWAAppointmentServiceColor.facebook").cast(t), "color"),
        location_types: e.locationTypes.map(function (e) {
          return y(
            r("XFBWAAppointmentLocationType.facebook").cast(e),
            "location_types",
          );
        }),
        location: e.location,
        custom_location_text: e.customLocationText,
        availability: e.availability.map(function (e) {
          return {
            day_of_week: e.dayOfWeek,
            start_time_in_min: e.startTimeInMin,
            end_time_in_min: e.endTimeInMin,
          };
        }),
        timezone_id: e.timezoneId,
        booking_form_fields: e.bookingFormFields.map(function (e) {
          return { label: e.label, is_enabled: e.isEnabled, key: e.key };
        }),
        accept_mode: y(
          r("XFBWAAppointmentBookingAcceptMode.facebook").cast(e.acceptMode),
          "accept_mode",
        ),
        min_notice_minutes: e.minNoticeMinutes,
        max_advance_days: e.maxAdvanceDays,
        slot_capacity: e.slotCapacity,
      };
    }
    function h(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return t === m;
        })
      );
    }
    function y(e, t) {
      if (e == null)
        throw r("err")("Unknown %s for a new appointment service", t);
      return e;
    }
    ((l.createSmbAppointmentService = p),
      (l.createSmbAppointmentServiceJob = _));
  },
  98,
);
