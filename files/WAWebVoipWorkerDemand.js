__d(
  "WAWebVoipWorkerDemand",
  [
    "WALogger",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWorkerTargets",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 5,
      c = 6,
      d = 4,
      m = 15e3;
    function p() {
      var e = Reflect.get(self.navigator, "deviceMemory");
      return (
        self.navigator.hardwareConcurrency <= 4 ||
        (typeof e == "number" && e <= 4)
      );
    }
    function _(e) {
      return (
        e === o("WAWebVoipWaCallEnums").CallState.PreacceptReceived ||
        e === o("WAWebVoipWaCallEnums").CallState.AcceptSent ||
        e === o("WAWebVoipWaCallEnums").CallState.AcceptReceived ||
        e === o("WAWebVoipWaCallEnums").CallState.CallActive
      );
    }
    var f = (function () {
      function t(e, t, n) {
        ((this.$4 = "idle"),
          (this.$5 = 0),
          (this.$6 = null),
          (this.$7 = null),
          (this.$8 = null),
          (this.$9 = null),
          (this.$10 = !1),
          (this.$11 = !1),
          (this.$12 = !1),
          (this.$13 = null),
          (this.$1 = e),
          (this.$2 = t >= 2),
          (this.$3 = n));
      }
      var n = t.prototype;
      return (
        (n.onIntent = function (n) {
          var t = this;
          if (
            !(this.$4 !== "idle" || (n == null ? void 0 : n.aborted) === !0)
          ) {
            ((this.$4 = "intent"), this.$1.cancelShrink());
            try {
              this.$7 = this.$1.prewarm();
            } catch (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: skipped worker prewarm on intent",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            }
            var a = function () {
              (t.$14("idle"), t.$1.scheduleShrink());
            };
            ((this.$6 = window.setTimeout(a, m)),
              n != null &&
                (n.addEventListener("abort", a, { once: !0 }),
                (this.$8 = function () {
                  return n.removeEventListener("abort", a);
                })),
              this.$2 &&
                !this.$3 &&
                !document.hidden &&
                this.$15(o("WAWebVoipWorkerTargets").SETUP_TOTAL));
          }
        }),
        (n.onState = function (t, n, r) {
          if (
            t === o("WAWebVoipWaCallEnums").CallState.None ||
            t === o("WAWebVoipWaCallEnums").CallState.CallActiveElseWhere
          ) {
            this.$14("idle");
            return;
          }
          if (t === o("WAWebVoipWaCallEnums").CallState.CallStateEnding) {
            this.$14("ending");
            return;
          }
          (this.$16(), (this.$4 = "call"), (this.$12 = r), this.$17(t, n));
        }),
        (n.$17 = function (t, n) {
          var e = this.$12;
          if (!(!this.$2 || this.$3)) {
            if (
              ((this.$13 =
                t === o("WAWebVoipWaCallEnums").CallState.ReceivedCall && !e
                  ? n
                  : null),
              _(t))
            )
              this.$15(o("WAWebVoipWorkerTargets").mediaTarget(this.$1, n, e));
            else if (this.$5 > 0 && !e && !document.hidden) {
              var r = o("WAWebVoipWorkerTargets").previewTarget(this.$1, t, n);
              r > this.$5 && this.$15(r);
            }
          }
        }),
        (n.onAcceptIntent = function () {
          var e = this.$13;
          e != null &&
            this.$15(o("WAWebVoipWorkerTargets").mediaTarget(this.$1, e, !1));
        }),
        (n.$16 = function () {
          var e;
          (this.$6 != null && (window.clearTimeout(this.$6), (this.$6 = null)),
            (e = this.$8) == null || e.call(this),
            (this.$8 = null));
        }),
        (n.$14 = function (t) {
          var e;
          (this.$16(),
            (this.$4 = t),
            (this.$12 = !1),
            (this.$13 = null),
            (this.$5 = 0),
            (this.$11 = !1),
            this.$9 != null && (window.clearTimeout(this.$9), (this.$9 = null)),
            (e = this.$7) == null || e.call(this),
            (this.$7 = null));
        }),
        (n.$15 = function (t) {
          ((this.$5 = Math.max(t, this.$5)), this.$18());
        }),
        (n.$19 = function () {
          return this.$2 && !this.$3 && !document.hidden ? c : u;
        }),
        (n.$20 = function () {
          var e = this.$1.total();
          if (this.$4 === "ending") return 0;
          if (this.$4 === "idle") return this.$19() - e;
          if (this.$4 === "intent" && this.$5 === 0 && this.$2) return 0;
          var t = this.$5 - e;
          return t > 0
            ? Math.min(d, t)
            : this.$1.available() > 2
              ? 0
              : !this.$2 || this.$12 || this.$5 === 0
                ? d
                : 0;
        }),
        (n.replenish = async function () {
          if (this.$10) {
            this.$11 = !0;
            return;
          }
          var e = this.$20();
          if (!(e <= 0)) {
            var t = this.$1.total();
            this.$10 = !0;
            try {
              await this.$1.grow(e);
            } catch (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: skipped worker replenishment",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            } finally {
              this.$10 = !1;
              var n = this.$11;
              ((this.$11 = !1),
                (n || (this.$5 > 0 && this.$1.total() > t)) && this.$18());
            }
          }
        }),
        (n.$18 = function () {
          var e = this;
          if (this.$10) {
            this.$11 = !0;
            return;
          }
          this.$20() > 0 &&
            this.$9 == null &&
            (this.$9 = window.setTimeout(function () {
              ((e.$9 = null), e.replenish());
            }, 0));
        }),
        t
      );
    })();
    ((l.isWorkerBudgetConstrained = p), (l.WAWebVoipWorkerDemand = f));
  },
  98,
);
