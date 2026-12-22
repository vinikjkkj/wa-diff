__d(
  "WAWebAeaOnlineQueueTiming",
  [
    "InsecureRandom",
    "WATimeUtils",
    "WAWebAeaModuleLoadObserver",
    "WAWebBackendEventBus",
    "WAWebCurrentUser",
    "WAWebMessageReceiveFlow",
    "WAWebODS",
    "WAWebRuntimeEnvironmentUtils",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
        page: function () {
          return r("WAWebODS").incr("web.aea.online_queue.monitored.pages");
        },
        excluded: function () {
          return r("WAWebODS").incr("web.aea.online_queue.monitored.excluded");
        },
        message: function () {
          return r("WAWebODS").incr("web.aea.online_queue.monitored.messages");
        },
        during: function () {
          return r("WAWebODS").incr("web.aea.online_queue.monitored.during");
        },
        beforeMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.before_ms",
            t,
          );
        },
        drainMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.drain_ms",
            t,
          );
        },
        afterMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.after_ms",
            t,
          );
        },
      },
      s = {
        page: function () {
          return r("WAWebODS").incr("web.aea.online_queue.load_only.pages");
        },
        excluded: function () {
          return r("WAWebODS").incr("web.aea.online_queue.load_only.excluded");
        },
        message: function () {
          return r("WAWebODS").incr("web.aea.online_queue.load_only.messages");
        },
        during: function () {
          return r("WAWebODS").incr("web.aea.online_queue.load_only.during");
        },
        beforeMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.before_ms",
            t,
          );
        },
        drainMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.drain_ms",
            t,
          );
        },
        afterMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.after_ms",
            t,
          );
        },
      },
      u = !1,
      c = 100;
    function d(t, n) {
      if (!u) {
        u = !0;
        try {
          if (
            n ||
            (!t &&
              !o(
                "WAWebAeaModuleLoadObserver",
              ).isAeaPageLoadProbeRegistered()) ||
            o("WAWebRuntimeEnvironmentUtils").isWorker() ||
            r("gkx")("10314") ||
            o("WAWebCurrentUser").isEmployee()
          )
            return;
          r("InsecureRandom").random() * c < r("justknobx")._("4070") &&
            m(t ? e : s);
        } catch (e) {}
      }
    }
    function m(e) {
      var t = o("WATimeUtils").unixTimeMs(),
        n = o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
          ? t
          : null;
      (o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryStateReset(
        function () {
          ((t = o("WATimeUtils").unixTimeMs()), (n = null));
        },
      ),
        o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
          function () {
            n != null || (n = o("WATimeUtils").unixTimeMs());
          },
        ),
        o("WAWebBackendEventBus").BackendEventBus.onLogout(function () {
          return o("WAWebMessageReceiveFlow").setOnlineMessageQueueObserver(
            null,
          );
        }),
        e.page(),
        o("WAWebMessageReceiveFlow").setOnlineMessageQueueObserver(
          function (r, a) {
            var i = n;
            if (
              r == null ||
              a == null ||
              r < t ||
              a < r ||
              !Number.isFinite(a - r) ||
              a - r >= o("WATimeUtils").DAY_MILLISECONDS
            ) {
              e.excluded();
              return;
            }
            if ((e.message(), i == null || r < i)) {
              var l = Math.min(a, i != null ? i : a);
              (e.during(), e.beforeMs(l - r), e.drainMs(a - l));
            } else e.afterMs(a - r);
          },
        ));
    }
    l.startAeaOnlineQueueTiming = d;
  },
  98,
);
