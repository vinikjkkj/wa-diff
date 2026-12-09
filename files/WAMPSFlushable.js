__d(
  "WAMPSFlushable",
  [
    "MpsTypes",
    "NativeSchedulerTickStrategy",
    "TaskSchedulerPriority",
    "WebMps",
    "cr:19391",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(t) {
        (t === void 0 && (t = e.$1),
          (this.$2 = []),
          (this.$3 = new Map()),
          (this.$4 = new Set()),
          (this.$5 = null),
          (this.$6 = t));
      }
      var t = e.prototype;
      return (
        (t.enqueue = function (t, n, r) {
          t != null &&
            (this.$2.push(t), this.$3.set(t.messageId, n), this.$4.add(r));
        }),
        (t.maybeFlushOffline = function () {
          return (
            this.$5 == null && this.$2.length >= this.$6 && this.$7(),
            this.$5 != null ? this.$8() : Promise.resolve()
          );
        }),
        (t.$8 = function () {
          var e = o(
            "NativeSchedulerTickStrategy",
          ).makeNativeSchedulerTickStrategy();
          return e instanceof
            o("NativeSchedulerTickStrategy").NativeSchedulerTickStrategy
            ? e.tick(o("TaskSchedulerPriority").HIGH_PRIORITY)
            : Promise.resolve();
        }),
        (t.flush = async function (t, n, r, o) {
          this.$2.length > 0
            ? await this.$7()
            : this.$5 != null && (await this.$5);
        }),
        (t.$7 = function () {
          var e = this,
            t = this.$2,
            n = Array.from(this.$4).join(", "),
            r = this.$3;
          ((this.$2 = []), (this.$3 = new Map()), (this.$4 = new Set()));
          var o = this.$5,
            a = function () {
              return e.$9(t, n, r);
            },
            i = o != null ? o.then(a, a) : a();
          this.$5 = i;
          var l = function () {
            e.$5 === i && (e.$5 = null);
          };
          return (i.then(l, l), i);
        }),
        (t.$9 = async function (t, a, i) {
          try {
            var e = new Map(),
              l = t.map(function (e) {
                return {
                  message: e,
                  insertionSource: o("MpsTypes").InsertionSource.Receive,
                };
              }),
              s = n("cr:19391");
            (s == null
              ? await o("WebMps")
                  .mps()
                  .saveNewMessages(l, { source: a }, function (t) {
                    e = t;
                  })
              : (e = (
                  await s.runMps(
                    { boundary: "save", code: "write_failed", subject: a },
                    function (e) {
                      return s.saveMessages(e, l, "wa-delivery", { source: a });
                    },
                  )
                ).getOrThrow()),
              i.forEach(function (t, n) {
                t(e.get(n));
              }));
          } catch (e) {
            var u = r("getErrorSafe")(e);
            i.forEach(function (e) {
              e(u);
            });
          }
        }),
        e
      );
    })();
    e.$1 = 100;
    var s = new e();
    ((l.MPSFlushable = e), (l.mpsFlushable = s));
  },
  98,
);
