__d(
  "WAWebSmbAppointmentSlotsAction",
  [
    "WALogger",
    "WAWebSmbAppointmentSlotDays",
    "WAWebSmbAppointmentSlotsFetchJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var a;
      try {
        a = await Promise.all(
          o("WAWebSmbAppointmentSlotDays")
            .getSmbAppointmentSlotsRequests(t.id, t.timezoneId, n)
            .map(function (e) {
              return o(
                "WAWebSmbAppointmentSlotsFetchJob",
              ).fetchSmbAppointmentSlotsJob(e);
            }),
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "loadSmbAppointmentSlotDays failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("smb-appointments-slots-load-failed"),
          { type: "failed" }
        );
      }
      var i = [];
      for (var l of a) {
        if (l.type !== "loaded") return l;
        i.push.apply(i, l.slots);
      }
      return {
        type: "loaded",
        slotsByDay: o(
          "WAWebSmbAppointmentSlotDays",
        ).groupSmbAppointmentSlotsByDay(i, n),
      };
    }
    l.loadSmbAppointmentSlotDays = s;
  },
  98,
);
