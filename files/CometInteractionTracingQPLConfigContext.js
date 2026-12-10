__d(
  "CometInteractionTracingQPLConfigContext",
  ["qpl", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useMemo,
      m = {
        dialogTraceQPLEvent: r("qpl")._(30605361, "6204"),
        popoverTraceQPLEvent: r("qpl")._(30605361, "6204"),
      },
      p = s.createContext(m);
    function _() {
      return c(p).dialogTraceQPLEvent;
    }
    function f() {
      return c(p).popoverTraceQPLEvent;
    }
    function g(e) {
      var t = e.children,
        n = e.dialogTraceQPLEvent,
        r = e.popoverTraceQPLEvent;
      return s.jsx(p.Provider, {
        value: d(
          function () {
            return { dialogTraceQPLEvent: n, popoverTraceQPLEvent: r };
          },
          [n, r],
        ),
        children: t,
      });
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.defaultInteractionQPLEvents = m),
      (l.useDialogTraceQPLEvent = _),
      (l.usePopoverTraceQPLEvent = f),
      (l.CometInteractionTracingQPLConfigContextProvider = g));
  },
  98,
);
