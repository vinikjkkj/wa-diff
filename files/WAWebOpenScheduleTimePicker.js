__d(
  "WAWebOpenScheduleTimePicker",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadableWDSDialog.react",
    "WAWebModalManager",
    "WAWebNoop",
    "gkx",
    "react",
    "useWAWebOnUnmount",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["onCancel", "onSchedule"],
      s,
      u = s || (s = o("react")),
      c = s.useRef,
      d = r("WAWebLoadable")({
        loader: r("WAWebLazyLoadedRetriable")(function () {
          return r("JSResourceForInteraction")("WAWebScheduleTimePicker.react")
            .__setRef("WAWebOpenScheduleTimePicker")
            .load();
        }, "ScheduleTimePickerEntityDialogLoadable"),
        loading: function (t) {
          return u.jsx(
            o("WAWebLoadableWDSDialog.react").WAWebLoadableWDSDialogLoading,
            { error: !!t.error },
          );
        },
        renderLoadingImmediately: !0,
      });
    function m(e, t) {
      if (r("gkx")("8066")) {
        o("WAWebLoadableWDSDialog.react").openWAWebLoadableWDSDialog(
          u.jsx(p, babelHelpers.extends({}, t)),
        );
        return;
      }
      o("WAWebModalManager").ModalManager.open(e);
    }
    function p(t) {
      var n = t.onCancel,
        o = t.onSchedule,
        a = babelHelpers.objectWithoutPropertiesLoose(t, e),
        i = c(!1);
      return (
        r("useWAWebOnUnmount")(function () {
          i.current || n();
        }),
        u.jsx(
          d,
          babelHelpers.extends({}, a, {
            isEntityDialog: !0,
            onCancel: r("WAWebNoop"),
            onSchedule: function (t) {
              ((i.current = !0), o(t));
            },
          }),
        )
      );
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.openScheduleTimePicker = m));
  },
  98,
);
