__d(
  "oz-player/networks/OzStreamingTask",
  [
    "oz-player/loggings/OzLoggingUtils",
    "oz-player/shims/OzDeferred",
    "oz-player/shims/OzMaybeNativePromise",
    "oz-player/shims/OzPerformance",
    "oz-player/utils/OzErrorUtils",
    "oz-player/utils/OzNetworkRequestLoggingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(e, t, n) {
        ((this.$3 = new (r("oz-player/shims/OzDeferred"))(
          r("oz-player/shims/OzMaybeNativePromise"),
        )),
          (this.$5 = !1),
          (this.$9 = null),
          (this.$1 = this.$2 =
            new (r("oz-player/shims/OzDeferred"))(
              r("oz-player/shims/OzMaybeNativePromise"),
            )),
          (this.$6 = r("oz-player/shims/OzPerformance").now()),
          (this.$7 = t),
          (this.$8 = e),
          (this.$9 = n));
      }
      var t = e.prototype;
      return (
        (t.run = function () {
          var e = this.$3.getPromise(),
            t = this.$7;
          if (t) {
            var n = r("oz-player/shims/OzPerformance").now() - this.$6;
            o(
              "oz-player/loggings/OzLoggingUtils",
            ).monitorPromiseAndLogOperation(
              e,
              t,
              "streaming_task",
              function () {},
              function (e) {
                e.setTimeToRequestSent(Math.floor(n));
              },
            );
          }
          return (this.$2.resolve(), e);
        }),
        (t.getPromise = function () {
          return this.$3.getPromise();
        }),
        (t.cancel = function () {
          (this.$3.getPromise().catch(function () {}),
            this.$3.reject(
              o("oz-player/utils/OzErrorUtils").createOzError({
                type: "OZ_STREAMING_TASK",
                description: "task cancelled",
                extra: { code: "OZ_ST-1" },
              }),
            ),
            (this.$5 = !0));
        }),
        (t.finish = function () {
          this.$3.resolve();
        }),
        (t.isCancelled = function () {
          return this.$5;
        }),
        (t.addStreamDeferred = function (t, n) {
          var e = new (r("oz-player/shims/OzDeferred"))(
              r("oz-player/shims/OzMaybeNativePromise"),
            ),
            o = new (r("oz-player/shims/OzDeferred"))(
              r("oz-player/shims/OzMaybeNativePromise"),
            );
          this.$10({
            createStreamResult: t,
            changeStatusDeferred: e,
            createStreamDeferred: o,
            loggerProviderWithStreamContext: n,
          });
          var a = function () {
            return o.getPromise();
          };
          return {
            genStream: a,
            cancel: function () {
              if (t) {
                var e = t.pausableStream;
                return e.pauseStream();
              }
            },
            getStatusChangePromise: function () {
              return e.getPromise();
            },
          };
        }),
        (t.$10 = function (t) {
          var e = this,
            n = t.changeStatusDeferred,
            a = t.createStreamDeferred,
            i = t.createStreamResult,
            l = t.loggerProviderWithStreamContext,
            c = t.loggingPayloads,
            d = this.$1.getPromise(),
            m = r("oz-player/shims/OzPerformance").now(),
            p = (this.$1 = new (r("oz-player/shims/OzDeferred"))(
              r("oz-player/shims/OzMaybeNativePromise"),
            ));
          (p.getPromise().catch(function () {}),
            d
              .then(function () {
                if (i) {
                  var t = i.pausableStream;
                  (i.loggingPayloads && (c = i.loggingPayloads),
                    a.resolve(t.getStream()),
                    (e.$4 = t));
                  var n = r("oz-player/shims/OzPerformance").now(),
                    s = e.$11(t.startStream());
                  if (l) {
                    var u = function (a) {
                      var r = c;
                      if (r) {
                        o(
                          "oz-player/utils/OzNetworkRequestLoggingUtils",
                        ).setFetchStreamLoggingAttributes(
                          a,
                          r.getRequestUrl(),
                          r.segments,
                          n - m,
                          t.getBytesStreamed(),
                          r.getResponse(),
                        );
                        var i = e.$9;
                        i && i(a, r.getRequestUrl(), r.getResponse());
                      }
                    };
                    o(
                      "oz-player/loggings/OzLoggingUtils",
                    ).monitorPromiseAndLogOperation(s, l, "fetch_stream", u, u);
                  }
                  return s;
                }
                return null;
              })
              .then(function (t) {
                ((e.$4 = null), p.resolve(), n.resolve(t || "cancelled"));
              })
              .catch(function (t) {
                var r, a, i;
                e.$4 = null;
                var l = o("oz-player/utils/OzErrorUtils").isOzError(t)
                  ? t
                  : o(
                      "oz-player/utils/OzErrorUtils",
                    ).convertPromiseRejectionReasonToOzError(t, {
                      type: "OZ_NETWORK",
                      description: "OzStreamingTask stream rejection",
                      extra: {
                        code: s(t),
                        url:
                          (r =
                            (a = u(t)) != null
                              ? a
                              : (i = c) == null
                                ? void 0
                                : i.getRequestUrl()) != null
                            ? r
                            : void 0,
                      },
                    });
                (e.$3.reject(l), p.reject(l), n.reject(l));
              }));
        }),
        (t.$11 = function (t) {
          return t.then(function (e) {
            var t = e.statusPromise;
            return t.then(function (e) {
              return e === "stream_done" ? "done" : "error";
            });
          });
        }),
        e
      );
    })();
    function s(e) {
      var t = typeof e == "object" && e != null ? e.status : null;
      return t != null && t !== "" ? String(t) : "0";
    }
    function u(e) {
      var t = typeof e == "object" && e != null ? e.url : null;
      return typeof t == "string" ? t : null;
    }
    l.default = e;
  },
  98,
);
