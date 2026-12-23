__d(
  "WAWebAeaEarlyStallSource",
  [
    "WAWebAeaModuleLoadObserver",
    "WAWebBackendEventBus",
    "WAWebCurrentUser",
    "WAWebEnvironment",
    "WAWebMainThreadStallObservers",
    "WAWebODS",
    "WAWebRuntimeEnvironmentUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
        pages: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.pages");
        },
        first: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.first");
        },
        transaction: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.idb_tx");
        },
        request: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.idb_request");
        },
        cache: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.cache");
        },
        file: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.file");
        },
        port: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.port");
        },
        socket: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.websocket");
        },
        input: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.input");
        },
        script: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.script");
        },
        timer: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.timer");
        },
        promise: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.promise");
        },
        other: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.other");
        },
        mixed: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.mixed");
        },
        noScript: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.no_script");
        },
        noFrame: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.no_frame");
        },
        unsupported: function () {
          return r("WAWebODS").incr("web.aea.early.monitored.unsupported");
        },
      },
      s = {
        pages: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.pages");
        },
        first: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.first");
        },
        transaction: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.idb_tx");
        },
        request: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.idb_request");
        },
        cache: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.cache");
        },
        file: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.file");
        },
        port: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.port");
        },
        socket: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.websocket");
        },
        input: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.input");
        },
        script: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.script");
        },
        timer: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.timer");
        },
        promise: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.promise");
        },
        other: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.other");
        },
        mixed: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.mixed");
        },
        noScript: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.no_script");
        },
        noFrame: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.no_frame");
        },
        unsupported: function () {
          return r("WAWebODS").incr("web.aea.early.load_only.unsupported");
        },
      },
      u = 300 * 1e3,
      c = 3e4,
      d = 4e3,
      m = 1e3,
      p = "long-animation-frame",
      _ = !1;
    function f(t, n) {
      if (!_) {
        _ = !0;
        try {
          if (
            n ||
            (!t &&
              !o(
                "WAWebAeaModuleLoadObserver",
              ).isAeaPageLoadProbeRegistered()) ||
            o("WAWebRuntimeEnvironmentUtils").isWorker() ||
            r("WAWebEnvironment").isGuest ||
            o("WAWebCurrentUser").isEmployee() ||
            r("WAWebEnvironment").getSubPlatform() !== "web"
          )
            return;
          g(t ? e : s);
        } catch (e) {}
      }
    }
    function g(e) {
      e.pages();
      var t = self.performance.now();
      if (t >= u) return;
      var n = [],
        r = h(n),
        a,
        i = o("WAWebMainThreadStallObservers").addMainThreadStallObserver(
          function (t, n) {
            t >= u ||
              (i(),
              (a = { start: t, end: n }),
              self.clearTimeout(l),
              (l = self.setTimeout(s, m)),
              e.first());
          },
        ),
        l = self.setTimeout(s, u + c + m - t);
      o("WAWebBackendEventBus").BackendEventBus.onLogout(s);
      function s() {
        (self.clearTimeout(l),
          i(),
          o("WAWebBackendEventBus").BackendEventBus.off(
            o("WAWebBackendEventBus").BackendEvent.LOGOUT,
            s,
          ));
        try {
          if ((r == null || r.disconnect(), a != null)) {
            var t = r == null ? "unsupported" : C(a, n);
            e[t]();
          }
        } catch (e) {}
      }
    }
    function h(e) {
      try {
        var t;
        if (
          !(
            (t = self.PerformanceObserver) != null &&
            (t = t.supportedEntryTypes) != null &&
            t.includes(p)
          )
        )
          return null;
        var n = new self.PerformanceObserver(function (t) {
          try {
            for (var n of t.getEntries()) n.duration >= d && e.push(y(n));
          } catch (e) {}
        });
        return (n.observe({ type: p, buffered: !1 }), n);
      } catch (e) {
        return null;
      }
    }
    function y(e) {
      var t = e.startTime,
        n = [],
        r = e;
      if (r != null && typeof r == "object" && Array.isArray(r.scripts)) {
        for (var o of r.scripts)
          if (!(o == null || typeof o != "object")) {
            var a = o.duration,
              i = o.invoker,
              l = o.invokerType,
              s = o.startTime;
            typeof s == "number" &&
              typeof a == "number" &&
              typeof i == "string" &&
              typeof l == "string" &&
              n.push({ start: s, end: s + a, source: S(l, i) });
          }
      }
      return { start: t, end: t + e.duration, scripts: n };
    }
    function C(e, t) {
      var n = (e.end - e.start) / 2,
        r = 0,
        o = "noFrame";
      for (var a of t)
        if (!(b(e, a) < n)) {
          o === "noFrame" && (o = "noScript");
          for (var i of a.scripts) {
            var l = b(e, i);
            l > r && ((r = l), (o = l >= n ? i.source : "mixed"));
          }
        }
      return o;
    }
    function b(e, t) {
      return Math.min(e.end, t.end) - Math.max(e.start, t.start);
    }
    var v = [
      [/^IDBTransaction\./, "transaction"],
      [/^IDB(OpenDB)?Request\./, "request"],
      [/^Cache(Storage)?\./, "cache"],
      [/^FileReader\./, "file"],
      [/^MessagePort\./, "port"],
      [/^(DOM)?WebSocket\./, "socket"],
      [/^TimerHandler/, "timer"],
      [
        /\.on(mouse\w*|pointer\w*|touch\w*|key\w*|click|dblclick|focus\w*|blur|paste|beforeinput|input|wheel)$/,
        "input",
      ],
    ];
    function S(e, t) {
      var n;
      if (e === "classic-script" || e === "module-script") return "script";
      var r = v.find(function (e) {
        var n = e[0];
        return n.test(t);
      });
      return (n = r == null ? void 0 : r[1]) != null
        ? n
        : e === "resolve-promise" || e === "reject-promise"
          ? "promise"
          : "other";
    }
    l.startAeaEarlyStallSource = f;
  },
  98,
);
