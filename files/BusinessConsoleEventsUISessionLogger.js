__d(
  "BusinessConsoleEventsUISessionLogger",
  ["BusinessConsoleEventsUILogger", "last", "uuidv4"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [];
    function s(t, n, o) {
      r("BusinessConsoleEventsUILogger").log(
        t,
        n,
        babelHelpers.extends({}, o, {
          flow_session_id: r("last")(e),
          flow_session_ids: e,
        }),
      );
    }
    function u(t, n, o) {
      (e.push(r("uuidv4")()), s(t, n, o));
    }
    function c(t, n, r) {
      (s(t, n, r), e.pop());
    }
    function d() {
      return r("last")(e);
    }
    ((l.logFlowEvent = s),
      (l.logFlowStartEvent = u),
      (l.logFlowEndEvent = c),
      (l.getCurrentFlowSessionID = d));
  },
  98,
);
