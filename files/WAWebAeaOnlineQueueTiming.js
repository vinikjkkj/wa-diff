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
        sampledPage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.late_sampled_pages",
          );
        },
        recentPage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.late_recent_start_pages",
          );
        },
        noRecentPage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.late_no_recent_start_pages",
          );
        },
        lateMessage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.late_messages",
          );
        },
        overMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.monitored.late_over_ms",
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
        sampledPage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.late_sampled_pages",
          );
        },
        recentPage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.late_recent_start_pages",
          );
        },
        noRecentPage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.late_no_recent_start_pages",
          );
        },
        lateMessage: function () {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.late_messages",
          );
        },
        overMs: function (t) {
          return r("WAWebODS").incr(
            "web.aea.online_queue.load_only.late_over_ms",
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
          : null,
        r = -1 / 0,
        a = p(e);
      (o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryStateReset(
        function () {
          ((t = o("WATimeUtils").unixTimeMs()), (n = null), (r = -1 / 0));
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
          function (i, l) {
            var s = n;
            if (
              i == null ||
              l == null ||
              i < t ||
              l < i ||
              !Number.isFinite(l - i) ||
              l - i >= o("WATimeUtils").DAY_MILLISECONDS
            ) {
              e.excluded();
              return;
            }
            e.message();
            var u = l - r;
            if (((r = Math.max(r, l)), s == null || i < s)) {
              var c = Math.min(l, s != null ? s : l);
              (e.during(), e.beforeMs(c - i), e.drainMs(l - c));
            } else (e.afterMs(l - i), a(l - i, u));
          },
        ),
        e.sampledPage());
    }
    function p(e) {
      var t = !1;
      return function (n, r) {
        n < o("WATimeUtils").MINUTE_MILLISECONDS ||
          (e.lateMessage(),
          e.overMs(n - o("WATimeUtils").MINUTE_MILLISECONDS),
          !t &&
            ((t = !0),
            r > 0 && r < o("WATimeUtils").MINUTE_MILLISECONDS
              ? e.recentPage()
              : e.noRecentPage()));
      };
    }
    l.startAeaOnlineQueueTiming = d;
  },
  98,
);
