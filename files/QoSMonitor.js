__d(
  "QoSMonitor",
  ["Probers", "StreamAvailabilityState", "uuidv4"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 3e4,
      s = 5e3,
      u = 5e3,
      c = 5e3,
      d = 900 * 1e3,
      m = (function () {
        function t(t, n, a, i, l, m) {
          var p = this;
          ((this.$9 = null),
            (this.$10 = null),
            (this.$11 = !1),
            (this.$1 = i != null ? i : r("uuidv4")().slice(0, 8)),
            (this.$2 = l != null ? l : "unknown"),
            (this.$3 = m),
            (this.$4 = n),
            (this.$5 = new (r("StreamAvailabilityState"))()),
            (this.$6 = o("Probers").createStreamProbe(
              function () {
                return t.ping();
              },
              e,
              function () {
                return p.processEvent({ type: "stream_ping_success" });
              },
              function () {
                return p.processEvent({ type: "stream_ping_timeout" });
              },
            )),
            (this.$7 = o("Probers").createStreamProbe(
              function () {
                return t.ping();
              },
              s,
              function () {
                return p.processEvent({ type: "stream_ping_success" });
              },
              function () {
                return p.processEvent({ type: "stream_ping_timeout" });
              },
            )),
            (this.$8 = o("Probers").createNetworkProbe(
              u,
              a,
              function () {
                return p.processEvent({ type: "network_ping_success" });
              },
              function () {
                return p.processEvent({ type: "network_ping_timeout" });
              },
            )),
            (this.$9 = globalThis.setTimeout(function () {
              return p.$12();
            }, d)),
            (this.$10 = globalThis.setInterval(function () {
              return p.$5.heartbeat();
            }, c)));
        }
        var n = t.prototype;
        return (
          (n.processEvent = function (t) {
            if (!this.$11) {
              var e = this.$5.processEvent(t);
              e.becameTerminated
                ? this.$12()
                : e.streamBecameAvailable
                  ? (this.$7.stop(), this.$8.stop(), this.$6.start())
                  : e.streamBecameUnavailable &&
                    (this.$7.start(), this.$8.start(), this.$6.stop());
            }
          }),
          (n.$12 = function () {
            var e = this;
            this.$11 ||
              ((this.$11 = !0),
              this.$6.stop(),
              this.$7.stop(),
              this.$8.stop(),
              this.$9 != null &&
                (globalThis.clearTimeout(this.$9), (this.$9 = null)),
              this.$10 != null &&
                (globalThis.clearInterval(this.$10), (this.$10 = null)),
              this.$5.heartbeat(),
              this.$5.finalize(),
              this.$4.log(function () {
                var t, n, r;
                return {
                  request_id: e.$1,
                  method: e.$2,
                  user_id: e.$3,
                  domain:
                    (t =
                      (n = globalThis.location) == null
                        ? void 0
                        : n.hostname) != null
                      ? t
                      : "",
                  policy: "foreground_only",
                  ts_start_ms: String((r = e.$5.getStartMs()) != null ? r : 0),
                  duration_ms: String(e.$5.getDurationMs()),
                  total_unavailability_ms: String(
                    e.$5.getTotalUnavailabilityMs(),
                  ),
                  max_unavailability_ms: String(e.$5.getMaxUnavailabilityMs()),
                  sequence_id: "0",
                  unavailabilities: e.$5
                    .getUnavailabilities()
                    .map(function (e) {
                      var t;
                      return {
                        start_ms: String(e.startMs),
                        duration_ms: String((t = e.durationMs) != null ? t : 0),
                        cause: e.cause,
                      };
                    }),
                  events: [],
                  events_compact: JSON.stringify({
                    ev: e.$5.getEvents(),
                    st: e.$5.getStateSegments(),
                  }),
                };
              }));
          }),
          t
        );
      })();
    l.default = m;
  },
  98,
);
