__d(
  "WAWebSmbAppointmentBookAction",
  [
    "WALogger",
    "WAWebNetworkStatus",
    "WAWebSmbAppointmentBookJob",
    "WAWebSmbAppointmentsAction",
    "WAWebSmbAppointmentsFetchJob",
    "WAWebSmbAppointmentsJobs",
    "getErrorSafe",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = await o("WAWebSmbAppointmentBookJob").bookSmbAppointmentJob(e);
      if (t.type === "booked")
        return (
          t.appointment != null &&
            o("WAWebSmbAppointmentsAction").showSavedSmbAppointment(
              t.appointment,
            ),
          t.isStored ||
            r("promiseDone")(
              o("WAWebSmbAppointmentsAction").refreshShownSmbAppointments(),
            ),
          "booked"
        );
      if (t.type !== "failed" && t.type !== "slot_taken") return t.type;
      var n = await u(e);
      return n == null
        ? t.type
        : (o("WAWebSmbAppointmentsAction").showSavedSmbAppointment(n),
          "booked");
    }
    async function u(t) {
      if (!r("WAWebNetworkStatus").isOnline()) return null;
      try {
        var n = await o("WAWebSmbAppointmentsJobs").syncSmbAppointmentsJob();
        if (
          n !==
          o("WAWebSmbAppointmentsFetchJob").SmbAppointmentsFetchResult.Fetched
        )
          return null;
        var a = await o(
          "WAWebSmbAppointmentsJobs",
        ).getSmbAppointmentsInRangeJob({
          startSec: t.startTimeSec,
          endSec: t.endTimeSec,
        });
        return a.find(function (e) {
          return c(e, t);
        });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "bookSmbAppointmentAction could not look for the booking after a failure",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("smb-appointments-book-lookup-failed"),
          null
        );
      }
    }
    function c(e, t) {
      return (
        e.kind === "BOOKING" &&
        e.status === "CONFIRMED" &&
        e.customerLid === t.customerLid &&
        e.serviceId === t.serviceId &&
        e.startTimeSec === t.startTimeSec &&
        e.endTimeSec === t.endTimeSec
      );
    }
    l.bookSmbAppointmentAction = s;
  },
  98,
);
