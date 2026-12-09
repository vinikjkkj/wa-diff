__d(
  "WAWebSmbAppointmentServiceStore",
  ["WALogger", "WAWebUserPrefsStore", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "smb_appointments_services_v1";
    function u() {
      var t = r("WAWebUserPrefsStore").getUser(s);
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
                  "readSmbAppointmentServices: the saved services are not JSON",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("smb-appointments-saved-services-unreadable"),
          []
        );
      }
    }
    function c(e) {
      if (e.length !== 0) {
        var t = new Map(
          u().map(function (e) {
            return [e.serviceId, e];
          }),
        );
        for (var n of e) t.set(n.serviceId, n);
        r("WAWebUserPrefsStore").setUser(
          s,
          JSON.stringify(Array.from(t.values())),
          { shouldWriteToIdb: !1 },
        );
      }
    }
    ((l.readSmbAppointmentServices = u), (l.saveSmbAppointmentServices = c));
  },
  98,
);
