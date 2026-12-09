__d(
  "WAPullMode",
  [
    "Promise",
    "WAOfflineBatchIb",
    "WAPullModeAdaptiveLowWatermark",
    "WAServerRPCLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c;
    function d(e) {
      throw new TypeError('"' + e + '" is read-only');
    }
    var m = o("WAServerRPCLogger").logger.TAGS(["PullMode"]),
      p = 10,
      _ = (function () {
        function t(t, n) {
          ((this.$1 = 0),
            (this.$2 = 0),
            (this.$3 = 0),
            (this.$4 = 0),
            (this.$5 = !1),
            (this.$1 = t),
            (this.$6 = n),
            m.LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Batch of ",
                  " is created",
                ])),
              this.$1,
            ));
        }
        var n = t.prototype;
        return (
          (n.receiveEntity = function (t) {
            (this.$2++, (this.$3 = Math.max(this.$3, t)));
          }),
          (n.markEntityIsReadyForPersistence = function () {
            return this.$1 > this.$4 ? (this.$4++, !0) : !1;
          }),
          (n.getMaxOffline = function () {
            return this.$3;
          }),
          (n.didReceievAllItems = function () {
            return this.$2 >= this.$1;
          }),
          (n.shouldFlash = function () {
            if (this.$5) return !1;
            var e = this.$4 + this.$6 >= this.$1;
            return (e && (this.$5 = !0), e);
          }),
          (n.isBatchClosed = function () {
            return this.$2 >= this.$1 && this.$4 >= this.$1 && this.$5;
          }),
          (n.getBatchSize = function () {
            return this.$1;
          }),
          (n.clear = function () {
            m.LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Batch of ",
                  " is cleared. Received: ",
                  ". Ready for persistence: ",
                  "",
                ])),
              this.$1,
              this.$2,
              this.$4,
            );
          }),
          t
        );
      })();
    function f(e) {
      return Math.min(Math.max(Math.pow(2, 10 - e), 10), 700);
    }
    var g = (function () {
      function e(e, t) {
        var r = this;
        e === void 0 && (e = f);
        var o = t === void 0 ? {} : t,
          a = o.delayCount,
          i = a === void 0 ? p : a,
          l = o.isAdaptiveLowWatermarkEnabled,
          s =
            l === void 0
              ? function () {
                  return !1;
                }
              : l,
          u = o.onAdaptiveStanzaNotFlushed;
        ((this.$1 = []),
          (this.$6 = null),
          (this.$7 = 0),
          (this.$8 = 0),
          (this.afterStanzaNotFlushed = function () {
            var e = r.$6;
            return e == null || !e.hasRequested() || r.$5 == null
              ? (c || (c = n("Promise"))).resolve()
              : r.$5();
          }),
          (this.$2 = e),
          (this.$3 = i),
          (this.$4 = s),
          (this.$5 = u));
      }
      var t = e.prototype;
      return (
        (t.offlineStart = function () {
          (this.clear(),
            (this.$6 = this.$4()
              ? new (o(
                  "WAPullModeAdaptiveLowWatermark",
                ).WAPullModeAdaptiveLowWatermark)()
              : null));
        }),
        (t.$9 = function (t) {
          var e = this.$1.some(function (e) {
            return e.didReceievAllItems() ? !1 : (e.receiveEntity(t), !0);
          });
          e || (this.$10(t), this.$1[this.$1.length - 1].receiveEntity(t));
        }),
        (t.$11 = function () {
          var e = this.$1.some(function (e) {
            return e.markEntityIsReadyForPersistence();
          });
          e ||
            (this.$10(),
            this.$1[this.$1.length - 1].markEntityIsReadyForPersistence());
        }),
        (t.$10 = function (t) {
          var e =
              this.$1.length === 0
                ? t != null
                  ? t
                  : 0
                : this.$1[this.$1.length - 1].getMaxOffline(),
            n = this.$2(e);
          (this.$1.push(new _(n, this.$3)), this.$12(n));
        }),
        (t.stanzaArrived = function (t) {
          var e = this.$6;
          e != null && (e.hasRequested() || this.$13(e, t), e.stanzaArrived(t));
        }),
        (t.stanzaReceived = function (t) {
          this.$6 == null && this.$9(t);
        }),
        (t.shouldFlash = function () {
          var e = this.$6;
          if (e != null)
            return (
              this.$14(e),
              this.$8 > 0 && this.$7 >= this.$8 ? ((this.$7 = 0), !0) : !1
            );
          var t = !1;
          return (
            (t = this.$1.some(function (e) {
              return e.shouldFlash();
            })),
            t && this.$10(),
            (this.$1 = this.$1.filter(function (e) {
              return e.isBatchClosed() === !1;
            })),
            t
          );
        }),
        (t.$14 = function (t) {
          !t.hasRequested() ||
            t.getOutstanding() > t.get() ||
            this.$13(t, t.getMaxOffline());
        }),
        (t.$13 = function (t, n) {
          var e = this.$2(n);
          (m.LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Requesting a batch of ",
                ": ",
                " stanzas outstanding at low watermark ",
                "",
              ])),
            e,
            t.getOutstanding(),
            t.get(),
          ),
            (this.$8 = e),
            t.batchRequested(e),
            this.$12(e));
        }),
        (t.$12 = function (t) {
          o("WAOfflineBatchIb").sendBatchRequestIb(t);
        }),
        (t.stanzaProcessed = function () {
          var e = this.$6;
          if (e != null) {
            e.hasRequested() && (e.stanzaProcessed(), this.$7++);
            return;
          }
          this.$11();
        }),
        (t.clear = function () {
          ((this.$1 = []), (this.$6 = null), (this.$7 = 0), (this.$8 = 0));
        }),
        e
      );
    })();
    ((l.defaultOfflineBatchSize = f), (l.PullMode = g));
  },
  98,
);
