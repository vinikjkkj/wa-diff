__d(
  "WAWebLoginTimings",
  ["WAWebPageLoadLogging"],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = 0,
      u = null,
      c = !1,
      d = !1;
    function m() {
      return self.performance.timeOrigin + self.performance.now();
    }
    function p(e) {
      var t = m();
      return (
        o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
          cc_to_worker_ms: Math.round(t - e),
        }),
        t
      );
    }
    function _(t) {
      var n = m();
      ((e = n),
        o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
          cc_gate_ms: Math.round(n - t),
        }));
    }
    var f = (function () {
      function t() {
        var t = this;
        ((this.$3 = "routing_info"),
          (this.$4 = null),
          (this.$5 = {}),
          (this.$6 = null),
          (this.$7 = null),
          (this.$8 = null),
          (this.$9 = null),
          (this.$10 = null),
          (this.noiseSent = function () {
            t.$4 = m();
          }));
        var n = m();
        ((this.$2 = n),
          s++,
          (this.$1 = s),
          u == null && (u = n),
          e != null &&
            (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
              cc_to_attempt_ms: Math.round(n - e),
            }),
            (e = null)));
      }
      var n = t.prototype;
      return (
        (n.noiseArrived = function (t) {
          var e = m();
          if (((this.$6 = e), t != null)) {
            var n = this.$4;
            (n != null &&
              (this.$5.hs_noise_outbox_ms = Math.round(n - this.$2)),
              (this.$5.hs_noise_to_main_ms = Math.round(
                t.mainReceivedAt - (n != null ? n : this.$2),
              )),
              (this.$5.hs_noise_main_ms = Math.round(
                t.mainDoneAt - t.mainReceivedAt,
              )),
              (this.$5.hs_noise_to_worker_ms = Math.round(e - t.mainDoneAt)));
          }
        }),
        (n.socketOpenStarted = function () {
          ((this.$7 = m()), (this.$3 = "socket_open"));
        }),
        (n.socketOpened = function () {
          ((this.$8 = m()), (this.$3 = "noise_keys"));
        }),
        (n.helloSent = function () {
          ((this.$9 = m()), (this.$3 = "server_hello"));
        }),
        (n.serverHelloReceived = function () {
          ((this.$10 = m()), (this.$3 = "login"));
        }),
        (n.annotateFirstLogin = function () {
          if (!c) {
            c = !0;
            var e = babelHelpers.extends({}, this.$5, {
                login_attempt: this.$1,
              }),
              t = g(this.$8, this.$6);
            t != null && (e.hs_noise_ready_ms = t);
            var n = g(this.$9, this.$10);
            n != null && (e.hs_server_ms = n);
            var r = g(u, this.$2);
            r != null && (e.login_attempt_wait_ms = r);
            var a = g(this.$2, this.$7);
            a != null && (e.open_pre_ms = a);
            var i = g(this.$7, this.$8);
            (i != null && (e.ws_connect_ms = i),
              o("WAWebPageLoadLogging").addPageLoadQplAnnotation(e));
          }
        }),
        (n.annotateFirstFailure = function (t) {
          if (!d) {
            d = !0;
            var e = {
                first_socket_error: t.name,
                first_socket_error_stage: this.$3,
              },
              n = g(this.$8, m());
            (n != null && (e.first_socket_error_after_open_ms = n),
              o("WAWebPageLoadLogging").addPageLoadQplAnnotation(e));
          }
        }),
        t
      );
    })();
    function g(e, t) {
      return e == null || t == null ? null : Math.round(t - e);
    }
    ((l.crossRealmNow = m),
      (l.annotateCreateCommsReceived = p),
      (l.annotateCommsGatePassed = _),
      (l.LoginTimings = f));
  },
  98,
);
