__d(
  "SecuredActionExteriorFalcoEventLogger",
  ["promiseDone", "react", "requireDeferred", "usePartialViewImpression"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useCallback,
      c = s.useEffect,
      d = s.useRef,
      m = r("requireDeferred")("SecuredActionExteriorFalcoEvent").__setRef(
        "SecuredActionExteriorFalcoEventLogger",
      );
    function p(e) {
      r("promiseDone")(m.load(), function (t) {
        t.log(function () {
          return e;
        });
      });
    }
    function _(e) {
      var t = e.loggingParams,
        n = d(!1);
      c(
        function () {
          n.current && (n.current = !1);
        },
        void 0,
      );
      var o = u(
        function () {
          n.current ||
            (r("promiseDone")(m.load(), function (e) {
              e.log(function () {
                return t;
              });
            }),
            (n.current = !0));
        },
        [t],
      );
      return r("usePartialViewImpression")({ onImpressionStart: o });
    }
    ((l.SecuredActionExteriorFalcoEventLogger = p),
      (l.useSecuredActionExteriorFalcoEventLoggerWithRef = _));
  },
  98,
);
