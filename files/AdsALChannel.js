__d(
  "AdsALChannel",
  [
    "$InternalEnum",
    "ALChannel",
    "EventListener",
    "ExecutionEnvironment",
    "QueueDataStructure",
    "cancelIdleCallback",
    "hyperionChannel",
    "hyperionTimedTrigger",
    "qex",
    "requestIdleCallback",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("hyperionChannel").Channel),
      u = new s();
    r("ALChannel").pipe(u);
    var c = new s(),
      d = -1,
      m = 6,
      p = 4,
      _ = 2e3,
      f = n("$InternalEnum")({
        Legacy: 0,
        IdleBudgetOnly: 1,
        IdleMax4: 2,
        IdleMax4Timeout2s: 3,
      }),
      g = new (r("QueueDataStructure"))(),
      h = null,
      y = null,
      C = !1,
      b = null;
    function v() {
      return r("qex")._("2206") === !0;
    }
    function S() {
      return f.cast(r("qex")._("3504"));
    }
    function R() {
      var e = S();
      return e != null ? e : v() ? f.IdleBudgetOnly : f.Legacy;
    }
    function L() {
      return S() != null || v();
    }
    function E(e) {
      var t = function (n) {
        ((y = null), (C = !0));
        try {
          for (
            var t = 0;
            !g.isEmpty() &&
            (e === f.IdleBudgetOnly || t < p) &&
            ((e !== f.IdleBudgetOnly && t === 0) || n.timeRemaining() > m);
          ) {
            var r = g.dequeue();
            if (r == null) break;
            (r(), t++);
          }
        } finally {
          ((C = !1), I());
        }
      };
      y =
        e === f.IdleMax4Timeout2s
          ? r("requestIdleCallback")(t, { timeout: _ })
          : r("requestIdleCallback")(t);
    }
    function k() {
      y != null && (r("cancelIdleCallback")(y), (y = null));
      var e = g;
      ((g = new (r("QueueDataStructure"))()), (C = !0));
      try {
        for (; !e.isEmpty(); ) {
          var t = e.dequeue();
          if (t == null) break;
          t();
        }
      } finally {
        C = !1;
      }
    }
    function I() {
      if (!(h != null || y != null || g.isEmpty())) {
        var e = r("qex")._("1902") === !0;
        x(e);
        var t = R();
        if (t !== f.Legacy) {
          E(t);
          return;
        }
        h = new (o("hyperionTimedTrigger").TimedTrigger)(
          function () {
            ((h = null), k());
          },
          d,
          !0,
        );
      }
    }
    function T() {
      if (h != null) {
        h.run();
        return;
      }
      k();
    }
    (u.pipe(c, function (e) {
      if (C) {
        e();
        return;
      }
      (g.enqueue(e), I());
    }),
      u.addListener("al_ui_event_capture", function (e) {
        if (e.event === "click") {
          var t;
          if (
            (e.element != null &&
              e.element.nodeName === "A" &&
              (t = e.element.getAttribute("href")),
            t == null)
          ) {
            var n,
              r = (n = e.domEvent) == null ? void 0 : n.target;
            r instanceof HTMLElement &&
              r.nodeName === "A" &&
              (t = r.getAttribute("href"));
          }
          t != null && ((e.metadata.target_url = t), L() || T());
        }
      }));
    function D() {
      (T(), (C = !0));
    }
    function x(t) {
      !(e || (e = r("ExecutionEnvironment"))).canUseDOM ||
        b != null ||
        (t
          ? (b = r("EventListener").listen(window, "beforeunload", D))
          : (b = r("EventListener").listen(window, "beforeUnload", D)));
    }
    ((l.AdsALChannel = u), (l.AdsALAsyncChannel = c));
  },
  98,
);
