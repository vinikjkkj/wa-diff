__d(
  "WAWebSmbAppointmentServicesFetchJob",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebRelayClient",
    "WAWebSmbAppointmentServiceStore",
    "WAWebSmbAppointmentServicesFetchJobQuery.graphql",
    "WAWebSmbAppointmentsGating",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebSmbAppointmentServicesFetchJobQuery.graphql")),
      d = n("$InternalEnum")({
        Skipped: "skipped",
        Fetched: "fetched",
        Failed: "failed",
      }),
      m = "ARCHIVED";
    async function p() {
      if (!o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled())
        return { result: d.Skipped, services: [] };
      try {
        var e,
          t = new Set(
            o("WAWebSmbAppointmentServiceStore")
              .readSmbAppointmentServices()
              .map(function (e) {
                return e.serviceId;
              }),
          ),
          n = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
            async function (e) {
              return (
                await r("WAWebNetworkStatus").waitIfOffline(),
                o("WAWebRelayClient").fetchQuery(
                  c,
                  {},
                  { accessToken: e, environmentType: "facebook" },
                )
              );
            },
          ),
          a =
            n == null || (e = n.xfb_wa_appointment_services) == null
              ? void 0
              : e.services;
        if (a == null)
          throw r("err")(
            "xfb_wa_appointment_services returned no service list",
          );
        return { result: d.Fetched, services: _(a.map(f), t) };
      } catch (e) {
        var i =
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? o("WAWebGraphQLServerError").formatGraphQLServerError(e)
            : "";
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "fetchSmbAppointmentServices failed ",
                  "",
                ])),
              i,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-services-fetch-failed"),
          { result: d.Failed, services: [] }
        );
      }
    }
    function _(e, t) {
      var n = o("WAWebSmbAppointmentServiceStore").readSmbAppointmentServices(),
        a = new Set(
          e.map(function (e) {
            return e.serviceId;
          }),
        ),
        i = n
          .filter(function (e) {
            return t.has(e.serviceId) && !a.has(e.serviceId) && e.state !== m;
          })
          .map(function (e) {
            return babelHelpers.extends({}, e, { state: m });
          }),
        l = new Map(
          n.map(function (e) {
            return [e.serviceId, e];
          }),
        );
      for (var s of [].concat(e, i)) l.set(s.serviceId, s);
      var c = Array.from(l.values());
      try {
        o("WAWebSmbAppointmentServiceStore").saveSmbAppointmentServices(c);
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "fetchSmbAppointmentServices could not store the services",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("smb-appointments-services-store-failed");
      }
      return c;
    }
    function f(e) {
      var t,
        n = e.color;
      return {
        serviceId: g(e.id, "id"),
        title: g(e.title, "title"),
        durationMinutes: g(e.duration_minutes, "duration_minutes"),
        color: n == null ? null : n,
        locationTypes: e.location_types.map(function (e) {
          return e;
        }),
        location: e.location,
        customLocationText: e.custom_location_text,
        availability: e.availability.map(function (e) {
          return {
            dayOfWeek: g(e.day_of_week, "day_of_week"),
            startTimeInMin: g(e.start_time_in_min, "start_time_in_min"),
            endTimeInMin: g(e.end_time_in_min, "end_time_in_min"),
          };
        }),
        timezoneId: g(e.timezone_id, "timezone_id"),
        bookingFormFields: e.booking_form_fields.map(function (e) {
          return {
            label: g(e.label, "label"),
            isEnabled: g(e.is_enabled, "is_enabled"),
            key: e.key,
          };
        }),
        state: g(e.state, "state"),
        acceptMode: g(e.accept_mode, "accept_mode"),
        minNoticeMinutes: g(e.min_notice_minutes, "min_notice_minutes"),
        maxAdvanceDays: g(e.max_advance_days, "max_advance_days"),
        slotCapacity: (t = e.slot_capacity) != null ? t : void 0,
      };
    }
    function g(e, t) {
      if (e == null)
        throw r("err")(
          "xfb_wa_appointment_services sent a service without %s",
          t,
        );
      return e;
    }
    ((l.SmbAppointmentServicesFetchResult = d),
      (l.fetchSmbAppointmentServices = p),
      (l.toServiceRow = f));
  },
  98,
);
