__d(
  "SignalCollectionManager",
  [
    "BDBiometricSignalCollectorBase",
    "BDClientConfig",
    "BDLoggingConstants",
    "BDOperationLogHelper",
    "BDSignalBuffer",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "SignalCollectionManager",
      s = (function () {
        function t() {
          var e = this;
          ((this.$1 = !1),
            (this.$6 = function (t) {
              if (
                t instanceof CustomEvent &&
                t.detail != null &&
                t.detail.data != null
              ) {
                var n = r("BDClientConfig")
                  .get()
                  .getBiometricSignalsMap()
                  .get(t.detail.signalId);
                n != null && e.$4(t.detail.data, n);
              }
            }));
        }
        var n = t.prototype;
        return (
          (n.collectSignals = async function (t) {
            var e = this,
              n = [];
            (t.forEach(function (t) {
              t.signalFlags.includes(4) ? e.$2(t) : n.push(e.$3(t));
            }),
              await Promise.all(n));
          }),
          (n.addSignalToBuffer = function (t, n) {
            this.$4(t, n);
          }),
          (n.isEqualToLastCollectedSignal = function (t, n) {
            var e = o("BDSignalBuffer").getLastSignalFormatBySignalId(
              n.signalType,
            );
            return e.valueOrError == null
              ? !1
              : t.isEqual(e.valueOrError, new Set(n.signalFlags));
          }),
          (n.getCircularBufferSize = function (t) {
            var e = r("BDClientConfig").get(),
              n = e.getBufferSizeBySignalId(t.signalType);
            return n != null && e.getBufferSizeBySignalId(t.signalType) > 0
              ? n
              : t.signalFlags.includes(2)
                ? t.signalFlags.includes(4)
                  ? e.getBiometricSignalBufferSize()
                  : e.getDynamicSignalBufferSize()
                : e.getStaticSignalBufferSize();
          }),
          (n.$3 = async function (n) {
            var t = n.getSignalCollector();
            if (t != null)
              try {
                var a = await t.executeAsyncSignalCollection();
                this.$4(a, n);
              } catch (t) {
                o("BDOperationLogHelper").logError(
                  e,
                  o("BDLoggingConstants").OPERATIONS.BD_EXCEPTION,
                  { error: r("getErrorSafe")(t).message },
                );
              }
          }),
          (n.$2 = function (t) {
            this.$5();
            var e = t.getSignalCollector();
            e != null &&
              e instanceof
                o("BDBiometricSignalCollectorBase")
                  .BDBiometricSignalCollectorBase &&
              e.listenForSignals();
          }),
          (n.$5 = function () {
            this.$1 ||
              (window.addEventListener(
                o("BDBiometricSignalCollectorBase")
                  .BIOMETRIC_SIGNAL_COLLECTED_EVENT_NAME,
                this.$6,
              ),
              (this.$1 = !0));
          }),
          (n.$4 = function (t, n) {
            (n.getBufferConfig() == null &&
              o("BDSignalBuffer").initialize(
                n.signalType,
                this.getCircularBufferSize(n),
                n.signalFlags,
              ),
              t.valueOrError &&
                !this.isEqualToLastCollectedSignal(t.valueOrError, n) &&
                o("BDSignalBuffer").appendSignal(n.signalType, t));
          }),
          t
        );
      })(),
      u = null,
      c = {
        get: function () {
          return (u == null && (u = new s()), u);
        },
      },
      d = c;
    l.default = d;
  },
  98,
);
