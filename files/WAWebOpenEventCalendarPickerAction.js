__d(
  "WAWebOpenEventCalendarPickerAction",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebLazyLoadedRetriable",
    "WAWebToast.react",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebOpenEventCalendarPickerModalAction",
        )
          .__setRef("WAWebOpenEventCalendarPickerAction")
          .load();
      }, "WAWebOpenEventCalendarPickerModalAction");
    async function c(t, n) {
      if (d())
        try {
          var a = await u(),
            i = a.openEventCalendarPickerModal;
          i(t, n);
        } catch (t) {
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[events][calendar] loading the calendar picker failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("event-calendar-picker-load-failed"),
            o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "error",
              message: s._(/*BTDS*/ ""),
              dedupId: o("WAWebToast.react").genId(),
            }));
        }
    }
    function d() {
      return r("gkx")("9092");
    }
    ((l.openEventCalendarPicker = c), (l.isEventCalendarPickerEnabled = d));
  },
  226,
);
