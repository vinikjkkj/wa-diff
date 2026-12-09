__d(
  "WAWebWorkHoursSaveJob",
  [
    "WALogger",
    "WAWebRelayClient",
    "WAWebWorkHoursSaveJobMutation.graphql",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = e !== void 0 ? e : (e = n("WAWebWorkHoursSaveJobMutation.graphql")),
      d = [
        "SUNDAY",
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
      ];
    function m(e) {
      var t = e.silenceOutsideWorkHours;
      return _({
        is_work_hours_public: !0,
        work_hours: {
          timezone: e.timeZone,
          intervals: e.intervals.map(function (e) {
            var t = e.day,
              n = e.endMinute,
              r = e.startMinute;
            return { day_of_week: d[t], start_minute: r, end_minute: n };
          }),
        },
        silence_outside_work_hours: { messages: t, calls: t },
      });
    }
    function p() {
      return _({
        is_work_hours_public: !0,
        work_hours: null,
        silence_outside_work_hours: { messages: !1, calls: !1 },
      });
    }
    async function _(e) {
      try {
        var t,
          n = await o("WAWebRelayClient").commitMutation(
            c,
            { input: e },
            { environmentType: "whatsapp_web" },
          );
        return (n == null ||
        (t = n.xwa_whatsapp_for_work_update_profile) == null
          ? void 0
          : t.success) !== !0
          ? (o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[work-hours] the server did not save the work hours",
                  ])),
              )
              .sendLogs("work-hours-save-rejected"),
            !1)
          : !0;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[work-hours] saving the work hours failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("work-hours-save-failed"),
          !1
        );
      }
    }
    ((l.saveWorkHours = m), (l.clearWorkHours = p));
  },
  98,
);
