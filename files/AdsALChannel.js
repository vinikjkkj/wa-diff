__d(
  "AdsALChannel",
  [
    "$InternalEnum",
    "ALChannel",
    "AdsALQueueDiagnostics",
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
      b = null,
      v = r("AdsALQueueDiagnostics").create();
    function S() {
      return r("qex")._("2206") === !0;
    }
    function R() {
      return f.cast(r("qex")._("3504"));
    }
    function L() {
      var e = R();
      return e != null ? e : S() ? f.IdleBudgetOnly : f.Legacy;
    }
    function E() {
      return R() != null || S();
    }
    function k(e) {
      var t = function (n) {
        ((y = null), (C = !0));
        var t = 0;
        try {
          for (
            ;
            !g.isEmpty() &&
            (e === f.IdleBudgetOnly || t < p) &&
            ((e !== f.IdleBudgetOnly && t === 0) || n.timeRemaining() > m);
          ) {
            var r = g.dequeue();
            if (r == null) break;
            (r(), t++);
          }
        } finally {
          ((C = !1),
            v == null || v.onIdleCallback(g.getLength(), t, n.didTimeout),
            T());
        }
      };
      y =
        e === f.IdleMax4Timeout2s
          ? r("requestIdleCallback")(t, { timeout: _ })
          : r("requestIdleCallback")(t);
    }
    function I() {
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
        ((C = !1), v == null || v.onDrain(g.getLength()));
      }
    }
    function T() {
      if (!(h != null || y != null || g.isEmpty())) {
        var e = r("qex")._("1902") === !0;
        $(e);
        var t = L();
        (t !== f.Legacy
          ? k(t)
          : (h = new (o("hyperionTimedTrigger").TimedTrigger)(
              function () {
                ((h = null), I());
              },
              d,
              !0,
            )),
          v == null || v.onScheduled(f.getName(t), e));
      }
    }
    function D() {
      if (h != null) {
        h.run();
        return;
      }
      I();
    }
    (u.pipe(c, function (e) {
      if (C) {
        e();
        return;
      }
      (g.enqueue(e), v == null || v.onEnqueue(g.getLength()), T());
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
          t != null && ((e.metadata.target_url = t), E() || D());
        }
      }));
    function x() {
      var e = v == null ? void 0 : v.onBeforeUnload(g.getLength());
      (D(), (C = !0), v == null || v.onAfterUnload(g.getLength(), e));
    }
    function $(t) {
      !(e || (e = r("ExecutionEnvironment"))).canUseDOM ||
        b != null ||
        (t
          ? (b = r("EventListener").listen(window, "beforeunload", x))
          : (b = r("EventListener").listen(window, "beforeUnload", x)));
    }
    ((l.AdsALChannel = u), (l.AdsALAsyncChannel = c));
  },
  98,
);
