__d(
  "WAWebSmbAppointmentsAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebSmbAppointmentCollection",
    "WAWebSmbAppointmentsFetchJob",
    "WAWebSmbAppointmentsJobs",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = null;
    async function d(e) {
      return (
        y(e) ||
          o("WAWebSmbAppointmentCollection").SmbAppointmentCollection.reset(),
        (c = e),
        await f(e),
        m(e)
      );
    }
    async function m(t) {
      var n;
      try {
        n = await o("WAWebSmbAppointmentsJobs").syncSmbAppointmentsJob();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "syncSmbAppointmentsJob failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("smb-appointments-sync-failed"),
          "failed"
        );
      }
      return n !==
        o("WAWebSmbAppointmentsFetchJob").SmbAppointmentsFetchResult.Fetched
        ? "failed"
        : (await f(t))
          ? "loaded"
          : "failed";
    }
    function p(e) {
      c == null ||
        !C(e, c) ||
        (o("WAWebSmbAppointmentCollection").SmbAppointmentCollection.add(b(e), {
          merge: !0,
        }),
        o("WAWebSmbAppointmentCollection").SmbAppointmentCollection.sort());
    }
    async function _() {
      c != null && (await m(c));
    }
    async function f(e) {
      var t = await Promise.all([g(e), h()]),
        n = t[0],
        r = t[1];
      return (
        y(e) &&
          (n != null &&
            (o("WAWebSmbAppointmentCollection").SmbAppointmentCollection.set(
              n.map(function (e) {
                return b(
                  e,
                  o(
                    "WAWebSmbAppointmentCollection",
                  ).SmbAppointmentCollection.get(e.appointmentId),
                );
              }),
            ),
            o("WAWebSmbAppointmentCollection").SmbAppointmentCollection.sort()),
          r != null &&
            (o(
              "WAWebSmbAppointmentCollection",
            ).SmbAppointmentRequestCollection.set(
              r.map(function (e) {
                return b(
                  e,
                  o(
                    "WAWebSmbAppointmentCollection",
                  ).SmbAppointmentRequestCollection.get(e.appointmentId),
                );
              }),
            ),
            o(
              "WAWebSmbAppointmentCollection",
            ).SmbAppointmentRequestCollection.sort())),
        n != null && r != null
      );
    }
    async function g(e) {
      try {
        return await o("WAWebSmbAppointmentsJobs").getSmbAppointmentsInRangeJob(
          e,
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "getSmbAppointmentsInRangeJob failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-bookings-read-failed"),
          null
        );
      }
    }
    async function h() {
      try {
        return await o("WAWebSmbAppointmentsJobs").getSmbAppointmentRequestsJob(
          o("WATimeUtils").unixTime(),
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "getSmbAppointmentRequestsJob failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("smb-appointments-requests-read-failed"),
          null
        );
      }
    }
    function y(e) {
      var t, n;
      return (
        e.startSec === ((t = c) == null ? void 0 : t.startSec) &&
        e.endSec === ((n = c) == null ? void 0 : n.endSec)
      );
    }
    function C(e, t) {
      var n = t.endSec,
        r = t.startSec;
      return e.startTimeSec < n && (e.endTimeSec > r || e.startTimeSec === r);
    }
    function b(e, t) {
      return {
        id: e.appointmentId,
        kind: e.kind,
        status: e.status,
        startTimeSec: e.startTimeSec,
        endTimeSec: e.endTimeSec,
        updateTimeSec: e.updateTimeSec,
        timezoneId: e.timezoneId,
        customerLid: S(e.customerLid),
        serviceId: S(e.serviceId),
        serviceTitle: S(e.serviceTitle),
        serviceColor: S(e.serviceColor),
        locationType: S(e.locationType),
        location: S(e.location),
        customLocationText: S(e.customLocationText),
        bookedBy: S(e.bookedBy),
        title: S(e.title),
        businessNote: S(e.businessNote),
        customerNote: S(e.customerNote),
        bookingFormAnswersJson: S(e.bookingFormAnswersJson),
        capacity: S(e.capacity),
        version: S(e.version),
        participants: v(e, t),
      };
    }
    function v(e, t) {
      return t != null &&
        e.version != null &&
        e.version === t.version &&
        e.updateTimeSec === t.updateTimeSec
        ? t.participants
        : S(e.participants);
    }
    function S(e) {
      return e != null ? e : null;
    }
    ((l.loadSmbAppointments = d),
      (l.reloadSmbAppointmentsFromServer = m),
      (l.showSavedSmbAppointment = p),
      (l.refreshShownSmbAppointments = _));
  },
  98,
);
