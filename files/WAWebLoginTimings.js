__d(
  "WAWebLoginTimings",
  ["WAWebPageLoadLogging"],
  function (t, n, r, o, a, i, l) {
    var e = 50,
      s = 6e4,
      u = null,
      c = 0,
      d = null,
      m = !1,
      p = !1,
      _ = !1;
    function f() {
      return self.performance.timeOrigin + self.performance.now();
    }
    function g() {
      _ = !0;
    }
    function h(e, t) {
      var n = f();
      return (
        o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          cc_to_worker_ms: Math.round(n - e),
          cc_abprops_ready: t,
        }),
        n
      );
    }
    function y(e) {
      var t = f();
      ((u = t),
        o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          cc_gate_ms: Math.round(t - e),
        }));
    }
    var C = (function () {
        function e() {
          var e = this;
          ((this.$3 = Date.now()),
            (this.$4 = "routing_info"),
            (this.$5 = {}),
            (this.$6 = null),
            (this.$7 = null),
            (this.$8 = null),
            (this.$9 = null),
            (this.$10 = null),
            (this.$11 = null),
            (this.$12 = null),
            (this.$13 = null),
            (this.$14 = null),
            (this.$15 = null),
            (this.$16 = null),
            (this.noiseSent = function () {
              e.$6 = f();
            }));
          var t = f();
          ((this.$2 = t),
            c++,
            (this.$1 = c),
            d == null && (d = t),
            u != null &&
              (o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
                cc_to_attempt_ms: Math.round(t - u),
              }),
              (u = null)),
            _ && !m && (this.$16 = new b()));
        }
        var t = e.prototype;
        return (
          (t.noiseArrived = function (t) {
            var e = f();
            if (((this.$7 = e), this.$17(), t != null)) {
              var n = this.$6;
              this.$18(
                babelHelpers.extends(
                  {},
                  n != null
                    ? { hs_noise_outbox_ms: Math.round(n - this.$2) }
                    : null,
                  {
                    hs_noise_to_main_ms: Math.round(
                      t.mainReceivedAt - (n != null ? n : this.$2),
                    ),
                    hs_noise_main_ms: Math.round(
                      t.mainDoneAt - t.mainReceivedAt,
                    ),
                    hs_noise_to_worker_ms: Math.round(e - t.mainDoneAt),
                  },
                ),
              );
            }
          }),
          (t.socketOpenStarted = function () {
            var e = f();
            ((this.$8 = e),
              (this.$4 = "socket_open"),
              this.$18({ open_pre_ms: Math.round(e - this.$2) }));
          }),
          (t.socketOpened = function () {
            var e = f();
            ((this.$9 = e), (this.$4 = "keys"));
            var t = R(this.$8, e);
            (t != null && this.$18({ ws_connect_ms: t }), this.$17());
          }),
          (t.socketClosed = function (t, n) {
            this.$15 == null && (this.$15 = { event: t, reason: n });
          }),
          (t.keyPairRequested = function () {
            this.$10 = f();
          }),
          (t.keyPairReady = function (t) {
            var e = R(this.$10, f());
            this.$18(
              babelHelpers.extends(
                { hs_key_prefetched: t },
                e != null ? { hs_keygen_ms: e } : null,
              ),
            );
          }),
          (t.handshakeStarted = function () {
            ((this.$12 = f()), (this.$4 = "pre_hello"));
          }),
          (t.payloadRequested = function () {
            this.$11 = f();
          }),
          (t.payloadArrived = function (t) {
            var e = this.$11;
            t == null ||
              e == null ||
              this.$18({
                hs_payload_to_main_ms: Math.round(t.mainReceivedAt - e),
                hs_payload_main_ms: Math.round(t.mainDoneAt - t.mainReceivedAt),
                hs_payload_to_worker_ms: Math.round(f() - t.mainDoneAt),
              });
          }),
          (t.helloSent = function () {
            var e = f();
            ((this.$13 = e), (this.$4 = "server_hello"));
            var t = {},
              n = R(this.$12, e);
            n != null && (t.hs_pre_hello_ms = n);
            var r = R(this.$9, e);
            (r != null && (t.hs_open_to_hello_ms = r), this.$18(t));
          }),
          (t.serverHelloReceived = function () {
            var e = f();
            ((this.$14 = e), (this.$4 = "post_server_hello"));
            var t = R(this.$13, e);
            t != null && this.$18({ hs_server_ms: t });
          }),
          (t.annotateFirstLogin = function () {
            var e = this.$19();
            if (!m) {
              m = !0;
              var t = babelHelpers.extends({}, this.$5, {
                  login_attempt: this.$1,
                  login_clock_jump_ms: e.clockJumpMs,
                }),
                n = R(d, this.$2);
              n != null && (t.login_attempt_wait_ms = n);
              var r = R(this.$14, e.endAt);
              (r != null && (t.hs_after_server_hello_ms = r),
                e.maxLoopDelayMs != null &&
                  (t.login_max_loop_delay_ms = e.maxLoopDelayMs),
                o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow(t));
            }
          }),
          (t.annotateFirstFailure = function (t) {
            var e = this.$19();
            p ||
              ((p = !0),
              o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow(
                babelHelpers.extends(
                  {
                    first_socket_error: t.name,
                    first_socket_error_stage: v(this.$4),
                    first_socket_error_step: this.$4,
                    first_socket_error_clock_jump_ms: e.clockJumpMs,
                  },
                  this.$20(e),
                  S(this.$15),
                ),
              ));
          }),
          (t.$20 = function (t) {
            var e = {},
              n = R(this.$9, t.endAt);
            n != null && (e.first_socket_error_after_open_ms = n);
            var r = R(this.$9, this.$13);
            return (
              r != null && (e.first_socket_error_open_to_hello_ms = r),
              t.maxLoopDelayMs != null &&
                (e.first_socket_error_max_loop_delay_ms = t.maxLoopDelayMs),
              e
            );
          }),
          (t.$19 = function () {
            var e,
              t = f(),
              n = (e = this.$16) == null ? void 0 : e.stop();
            return (
              (this.$16 = null),
              {
                endAt: t,
                clockJumpMs: Math.round(Date.now() - this.$3 - (t - this.$2)),
                maxLoopDelayMs: n,
              }
            );
          }),
          (t.$17 = function () {
            var e = R(this.$9, this.$7);
            e != null && this.$18({ hs_noise_ready_ms: e });
          }),
          (t.$18 = function (t) {
            ((this.$5 = babelHelpers.extends({}, this.$5, t)),
              this.$1 === 1 &&
                !m &&
                o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow(t));
          }),
          e
        );
      })(),
      b = (function () {
        function t() {
          var e = this;
          ((this.$1 = self.performance.now()),
            (this.$2 = 0),
            (this.$3 = 0),
            (this.$4 = null),
            (this.$7 = function () {
              ((e.$4 = null),
                e.$6(),
                self.performance.now() - e.$1 < s && e.$5());
            }),
            this.$5());
        }
        var n = t.prototype;
        return (
          (n.stop = function () {
            var e = this.$4;
            return (
              e != null && (self.clearTimeout(e), (this.$4 = null), this.$6()),
              Math.round(this.$2)
            );
          }),
          (n.$5 = function () {
            ((this.$3 = self.performance.now() + e),
              (this.$4 = self.setTimeout(this.$7, e)));
          }),
          (n.$6 = function () {
            this.$2 = Math.max(this.$2, self.performance.now() - this.$3);
          }),
          t
        );
      })();
    function v(e) {
      return e === "keys" || e === "pre_hello"
        ? "noise_keys"
        : e === "post_server_hello"
          ? "login"
          : e === "routing_info" || e === "socket_open" || e === "server_hello"
            ? e
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function S(e) {
      if (e == null) return {};
      var t = e.event,
        n = e.reason;
      return t == null
        ? {
            first_socket_error_close_reason: n,
            first_socket_error_closed_by: "client",
          }
        : {
            first_socket_error_close_reason: n,
            first_socket_error_closed_by: "websocket",
            first_socket_error_close_code: t.code,
            first_socket_error_close_clean: t.wasClean,
          };
    }
    function R(e, t) {
      return e == null || t == null ? null : Math.round(t - e);
    }
    ((l.crossRealmNow = f),
      (l.measureLoopDelayDuringLoginAttempts = g),
      (l.annotateCreateCommsReceived = h),
      (l.annotateCommsGatePassed = y),
      (l.LoginTimings = C));
  },
  98,
);
