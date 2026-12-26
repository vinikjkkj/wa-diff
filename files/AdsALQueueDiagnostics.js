__d(
  "AdsALQueueDiagnostics",
  [
    "ErrorGuard",
    "ExecutionEnvironment",
    "FBLogger",
    "RSTLogForCrash",
    "Random",
    "justknobx",
    "performanceNow",
    "setTimeoutAcrossTransitions",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 1e3,
      d = [32, 128, 512, 2048, 8192],
      m = 15e3,
      p = "ads_al_async_queue",
      _ = (e || (e = r("ErrorGuard"))).guard(function (e) {
        o("RSTLogForCrash").logForCrash(
          p,
          e,
          o("RSTLogForCrash").RSTLogMode.VALID_UNTIL_NEXT_WRITE,
          { immediateFlush: !0, logForNativeReports: !1 },
        );
      }),
      f = e.guard(function (e, t) {
        (_(e),
          r("FBLogger")("ads_manager_auto_logging_queue")
            .addToCategoryKey(t)
            .addMetadata("AUTO_LOGGING", "RAW_DATA", JSON.stringify(e))
            .info("Ads auto-logging async queue diagnostic"));
      }),
      g = e.guard(function (e) {
        r("FBLogger")("ads_manager_auto_logging_queue")
          .addToCategoryKey("queue_peak")
          .addMetadata("AUTO_LOGGING", "RAW_DATA", JSON.stringify(e))
          .info("Ads auto-logging async queue diagnostic");
      }),
      h = (function () {
        function e(e) {
          (e === void 0 && (e = s || (s = r("performanceNow"))),
            (this.$2 = 0),
            (this.$3 = 0),
            (this.$4 = 0),
            (this.$5 = !1),
            (this.$6 = null),
            (this.$7 = "unknown"),
            (this.$8 = !1),
            (this.$9 = 0),
            (this.$10 = 0),
            (this.$11 = 0),
            (this.$12 = 0),
            (this.$13 = 0),
            (this.$14 = 0),
            (this.$15 = !1),
            (this.$16 = !1),
            (this.$17 = !1),
            (this.$18 = !1),
            (this.$19 = !1),
            (this.$1 = e));
        }
        e.create = function () {
          if (
            (u || (u = r("ExecutionEnvironment"))).canUseDOM &&
            r("justknobx")._("3850") &&
            r("Random").coinflip(c)
          ) {
            var t = new e();
            return (
              window.addEventListener("pagehide", function () {
                return t.$20();
              }),
              t
            );
          }
          return null;
        };
        var t = e.prototype;
        return (
          (t.onEnqueue = function (t) {
            if (!this.$19) {
              this.$21(t);
              var e = d[this.$14];
              e != null &&
                t >= e &&
                (this.$14++, this.$22("growth", "growth_" + e));
            }
          }),
          (t.onScheduled = function (t, n) {
            ((this.$7 = t),
              this.$15 ||
                ((this.$8 = n),
                (this.$15 = !0),
                this.$22("baseline", "baseline")));
          }),
          (t.onIdleCallback = function (t, n, r) {
            (this.$9++,
              (this.$10 += n),
              r && this.$13++,
              n === 0 && t > 0 ? (this.$11++, this.$12++) : (this.$12 = 0),
              this.onDrain(t));
          }),
          (t.onDrain = function (t) {
            if ((this.$21(t), t === 0 && this.$18 && !this.$17)) {
              ((this.$18 = !1), (this.$19 = !0));
              try {
                _(this.$23("drained"));
              } finally {
                this.$19 = !1;
              }
            }
          }),
          (t.onBeforeUnload = function (t) {
            return this.$16
              ? null
              : ((this.$16 = !0),
                (this.$17 = !0),
                this.$21(t),
                this.$22("unload_start", "unload_start"),
                this.$1());
          }),
          (t.onAfterUnload = function (t, n) {
            if (n != null) {
              var e = this.$1() - n;
              ((this.$17 = !1),
                this.$21(t),
                this.$22("unload_end", "unload_end", e));
            }
          }),
          (t.$20 = function () {
            if (!(this.$19 || this.$3 <= this.$4)) {
              ((this.$4 = this.$3), (this.$19 = !0));
              try {
                g({ peak_queue_length: this.$3, scheduler_mode: this.$7 });
              } finally {
                this.$19 = !1;
              }
            }
          }),
          (t.$21 = function (t) {
            var e = this;
            (t > 0 && this.$6 == null
              ? (this.$6 = this.$1())
              : t === 0 && (this.$6 = null),
              (this.$2 = t),
              t > this.$3 &&
                ((this.$3 = t),
                this.$5 ||
                  ((this.$5 = !0),
                  r("setTimeoutAcrossTransitions")(function () {
                    ((e.$5 = !1), e.$20());
                  }, m))));
          }),
          (t.$23 = function (t, n) {
            var e = this.$1();
            return babelHelpers.extends(
              {
                beforeunload_flush_enabled: this.$8,
                consecutive_zero_progress_callbacks: this.$12,
                idle_callbacks: this.$9,
                peak_queue_length: this.$3,
                queue_length: this.$2,
                queue_nonempty_ms: this.$6 == null ? 0 : e - this.$6,
                reason: t,
                sample_denominator: c,
                scheduler_mode: this.$7,
                snapshot_time_ms: e,
                tasks_processed_by_idle: this.$10,
                timed_out_idle_callbacks: this.$13,
              },
              n != null ? { unload_flush_ms: n } : {},
              { zero_progress_callbacks: this.$11 },
            );
          }),
          (t.$22 = function (t, n, r) {
            ((this.$19 = !0), (this.$18 = this.$2 > 0));
            try {
              f(this.$23(t, r), n);
            } finally {
              this.$19 = !1;
            }
          }),
          e
        );
      })();
    l.default = h;
  },
  98,
);
