__d(
  "WAWebSmbAppointmentStore",
  ["WALogger", "WAWebUserPrefsStore", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "DELETED",
      u = "smb_appointments_bookings_v1";
    async function c(e) {
      if (e.length === 0) return [];
      var t = new Map(
          d().map(function (e) {
            return [e.appointmentId, e];
          }),
        ),
        n = p(e)
          .filter(function (e) {
            var n = t.get(e.appointmentId);
            return n == null || _(e, n);
          })
          .map(function (e) {
            return m(e) ? f(e) : e;
          });
      if (n.length > 0) {
        for (var o of n) t.set(o.appointmentId, o);
        r("WAWebUserPrefsStore").setUser(
          u,
          JSON.stringify(Array.from(t.values())),
          { shouldWriteToIdb: !1 },
        );
      }
      return n;
    }
    function d() {
      var t = r("WAWebUserPrefsStore").getUser(u);
      if (typeof t != "string") return [];
      try {
        var n = JSON.parse(t);
        return Array.isArray(n) ? n : [];
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "readStoredSmbAppointments: the saved appointments are not JSON",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("smb-appointments-saved-bookings-unreadable"),
          []
        );
      }
    }
    function m(e) {
      return e.status === s;
    }
    function p(e) {
      var t = new Map();
      for (var n of e) {
        var r = t.get(n.appointmentId);
        (r == null || _(n, r)) && t.set(n.appointmentId, n);
      }
      return Array.from(t.values());
    }
    function _(e, t) {
      return e.version != null && t.version != null && e.version !== t.version
        ? e.version > t.version
        : e.updateTimeSec !== t.updateTimeSec
          ? e.updateTimeSec > t.updateTimeSec
          : m(e) || !m(t);
    }
    function f(e) {
      var t = e.appointmentId,
        n = e.endTimeSec,
        r = e.kind,
        o = e.startTimeSec,
        a = e.status,
        i = e.timezoneId,
        l = e.updateTimeSec,
        s = e.version;
      return {
        appointmentId: t,
        kind: r,
        status: a,
        startTimeSec: o,
        endTimeSec: n,
        updateTimeSec: l,
        timezoneId: i,
        version: s,
      };
    }
    ((l.applySmbAppointmentRows = c),
      (l.readStoredSmbAppointments = d),
      (l.isDeletedSmbAppointment = m));
  },
  98,
);
