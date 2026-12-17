__d(
  "WAWebSmbAppointmentsFetchJob",
  [
    "$InternalEnum",
    "WAJids",
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "WAWebRelayClient",
    "WAWebSmbAppointmentStore",
    "WAWebSmbAppointmentSyncStateStore",
    "WAWebSmbAppointmentsFetchJobQuery.graphql",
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
        e !== void 0 ? e : (e = n("WAWebSmbAppointmentsFetchJobQuery.graphql")),
      m = n("$InternalEnum")({
        Skipped: "skipped",
        Fetched: "fetched",
        Failed: "failed",
      }),
      p = 200,
      _ = 60;
    async function f() {
      if (!o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled())
        return m.Skipped;
      try {
        var e = await o(
            "WAWebSmbAppointmentSyncStateStore",
          ).getSmbAppointmentSyncState(),
          t = e.latestAppointmentUpdateTimeSec,
          n = e.participantsRead,
          a = t == null || n !== !0 ? null : Math.max(0, t - _),
          i = await g(a, null, {
            latestApplied: t,
            earliestSkipped: null,
            skippedWithoutTime: !1,
          });
        return (
          await o(
            "WAWebSmbAppointmentSyncStateStore",
          ).saveSmbAppointmentsFetched(h(i), Date.now()),
          m.Fetched
        );
      } catch (e) {
        var l =
          e instanceof o("WAWebGraphQLServerError").GraphQLServerError
            ? o("WAWebGraphQLServerError").formatGraphQLServerError(e)
            : "";
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "fetchSmbAppointments failed ",
                  "",
                ])),
              l,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-fetch-failed"),
          m.Failed
        );
      }
    }
    async function g(e, t, n) {
      var r = await y(e, t),
        a = C(r.appointments),
        i = a.rows,
        l = a.skipped;
      await o("WAWebSmbAppointmentStore").applySmbAppointmentRows(i);
      var s = {
        latestApplied: i.reduce(function (e, t) {
          return Math.max(e != null ? e : 0, t.updateTimeSec);
        }, n.latestApplied),
        earliestSkipped: l.reduce(function (e, t) {
          var n = t.update_time;
          return n == null ? e : Math.min(e != null ? e : n, n);
        }, n.earliestSkipped),
        skippedWithoutTime:
          n.skippedWithoutTime ||
          l.some(function (e) {
            var t = e.update_time;
            return t == null;
          }),
      };
      return r.next_cursor == null ? s : g(e, r.next_cursor, s);
    }
    function h(e) {
      var t = e.earliestSkipped,
        n = e.latestApplied,
        r = e.skippedWithoutTime;
      return r ? null : t == null ? n : Math.min(n != null ? n : t, t);
    }
    async function y(e, t) {
      var n = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
          async function (n) {
            return (
              await r("WAWebNetworkStatus").waitIfOffline(),
              o("WAWebRelayClient").fetchQuery(
                d,
                { input: { first: p, updated_since: e, after: t } },
                { accessToken: n, environmentType: "facebook" },
              )
            );
          },
        ),
        a = n == null ? void 0 : n.xfb_wa_appointments;
      if (a == null) throw r("err")("xfb_wa_appointments returned no page");
      return a;
    }
    function C(e) {
      var t = [],
        n = [];
      for (var r of e) {
        var a = b(r);
        a != null ? t.push(a) : n.push(r);
      }
      n.length > 0 &&
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "xfb_wa_appointments sent ",
                " appointments without a required field",
              ])),
            n.length,
          )
          .sendLogs("smb-appointments-fetch-incomplete-item");
      var i = e.filter(function (e) {
        var t = e.customer_lid;
        return t != null && o("WAJids").validateLidUserJid(t) == null;
      }).length;
      return (
        i > 0 &&
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "xfb_wa_appointments sent ",
                  " appointments whose customer_lid is not a LID",
                ])),
              i,
            )
            .sendLogs("smb-appointments-fetch-invalid-customer-lid"),
        { rows: t, skipped: n }
      );
    }
    function b(e) {
      var t,
        n = S(e);
      if (n == null) return null;
      var r = e.booked_by,
        a = e.capacity,
        i = e.customer_lid,
        l = e.participants,
        s = e.version;
      return babelHelpers.extends(
        {},
        n,
        {
          customerLid:
            i == null
              ? void 0
              : (t = o("WAJids").validateLidUserJid(i)) != null
                ? t
                : void 0,
          bookedBy: r == null ? void 0 : r,
        },
        R(e.service),
        L(e),
        E(e),
        {
          capacity: a != null ? a : void 0,
          version: s != null ? s : void 0,
          participants: v(l),
        },
      );
    }
    function v(e) {
      return e.flatMap(function (e) {
        var t,
          n = e.booking_form_answers_json,
          r = e.customer_lid,
          a = e.customer_note,
          i = e.id;
        if (i == null || e.status == null) return [];
        var l = e.status;
        return l === "DECLINED"
          ? [{ participantId: i, status: l }]
          : [
              {
                participantId: i,
                status: l,
                customerLid:
                  r == null
                    ? void 0
                    : (t = o("WAJids").validateLidUserJid(r)) != null
                      ? t
                      : void 0,
                customerNote: a != null ? a : void 0,
                bookingFormAnswersJson: n != null ? n : void 0,
              },
            ];
      });
    }
    function S(e) {
      var t = e.end,
        n = e.id,
        r = e.kind,
        o = e.start,
        a = e.status,
        i = e.timezone_id,
        l = e.update_time;
      return n == null ||
        r == null ||
        a == null ||
        o == null ||
        t == null ||
        l == null ||
        i == null
        ? null
        : {
            appointmentId: n,
            kind: r,
            status: a,
            startTimeSec: o,
            endTimeSec: t,
            updateTimeSec: l,
            timezoneId: i,
          };
    }
    function R(e) {
      if (e == null) return {};
      var t = e.color,
        n = e.id,
        r = e.title;
      return {
        serviceId: n != null ? n : void 0,
        serviceTitle: r != null ? r : void 0,
        serviceColor: t == null ? void 0 : t,
      };
    }
    function L(e) {
      var t = e.custom_location_text,
        n = e.location,
        r = e.location_type;
      return {
        locationType: r == null ? void 0 : r,
        location: n != null ? n : void 0,
        customLocationText: t != null ? t : void 0,
      };
    }
    function E(e) {
      var t = e.booking_form_answers_json,
        n = e.business_note,
        r = e.customer_note,
        o = e.title;
      return {
        title: o != null ? o : void 0,
        businessNote: n != null ? n : void 0,
        customerNote: r != null ? r : void 0,
        bookingFormAnswersJson: t != null ? t : void 0,
      };
    }
    ((l.SmbAppointmentsFetchResult = m),
      (l.fetchSmbAppointments = f),
      (l.toAppointmentRow = b));
  },
  98,
);
