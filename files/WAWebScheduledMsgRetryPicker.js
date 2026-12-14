__d(
  "WAWebScheduledMsgRetryPicker",
  [
    "WALogger",
    "WAWebModalManager",
    "WAWebNoop",
    "WAWebOpenScheduleTimePicker",
    "WAWebScheduleTimePickerLoadable",
    "getErrorSafe",
    "once",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    function c(t) {
      var n = t.isGroup,
        a = t.onSchedule,
        i = t.scheduledTimestampS,
        l = function (n) {
          a(n).catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[scheduled_msg] Retried schedule failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("scheduled-msg-retry-send-fail");
          });
        },
        s = r("once")(function (e) {
          (o("WAWebModalManager").closeModalManager(), l(e));
        });
      o("WAWebOpenScheduleTimePicker").openScheduleTimePicker(
        u.jsx(
          o("WAWebScheduleTimePickerLoadable").WAWebScheduleTimePickerLoadable,
          {
            initialScheduledTimestampS: i,
            isGroup: n,
            onCancel: o("WAWebModalManager").closeModalManager,
            onSchedule: s,
          },
        ),
        {
          initialScheduledTimestampS: i,
          isGroup: n,
          onCancel: r("WAWebNoop"),
          onSchedule: r("once")(l),
        },
      );
    }
    l.openScheduledMsgRetryPicker = c;
  },
  98,
);
