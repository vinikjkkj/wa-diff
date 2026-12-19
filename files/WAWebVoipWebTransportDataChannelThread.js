__d(
  "WAWebVoipWebTransportDataChannelThread",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAResolvable",
    "WAWebVoipJsWorkerCreation",
    "WAWebVoipPerfOptimizations",
    "WAWebVoipPthreadWorkerFields",
    "WAWebVoipWebTransportSendRingBuffer",
    "WAWebVoipWebTransportSessionEndODS",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 1e4,
      d = 0,
      m = {
        incomingMaxBufferedDatagrams: 512,
        outgoingMaxBufferedDatagrams: 64,
        outgoingMaxAgeMs: 0,
      },
      p = (function () {
        function t(e) {
          var t = this;
          ((this.$3 = o("WAWebVoipPerfOptimizations").isPerfOptimizationEnabled(
            o("WAWebVoipPerfOptimizations").PerfOptimizationFlag
              .WEBTRANSPORT_SEND_RING,
          )),
            (this.$4 = !0),
            (this.$5 = null),
            (this.$6 = !0),
            (this.$7 = new Map()),
            (this.$8 = new Map()),
            (this.$9 = new Map()),
            (this.$10 = null),
            (this.$11 = new Map()),
            (this.$1 = function (e) {
              var n = e.attemptId,
                r = e.connectionId;
              if (t.$6) {
                var a = e.event === "closed" || e.event === "error";
                if (
                  (a &&
                    e.closedWaitTimedOut === !0 &&
                    o(
                      "WAWebVoipWebTransportSessionEndODS",
                    ).logCallWebtransportSessionEndClosedWaitTimeout(),
                  n != null)
                ) {
                  var i = t.$9.get(r) === n;
                  if (a) {
                    if ((t.$12(r, n), t.$13(r, n), !i || t.$14(e))) return;
                  } else if (!t.$15(e, n, i)) return;
                  t.$10 == null ||
                    t.$10(
                      babelHelpers.extends(
                        {
                          connectionId: e.connectionId,
                          attemptId: e.attemptId,
                          event: e.event,
                          relayGeneration: e.relayGeneration,
                          error: e.error,
                          stats: e.stats,
                        },
                        e.closeCode != null ? { closeCode: e.closeCode } : null,
                      ),
                    );
                }
              }
            }),
            (this.$2 = e));
        }
        t.create = async function (a, i) {
          var n = await o("WAWebVoipJsWorkerCreation").createJsWorkerThread(
              a,
              i,
            ),
            l;
          try {
            return (
              (l = new t(n)),
              n.worker.addMessageListener("webTransportState", l.$1),
              l
            );
          } catch (t) {
            try {
              l == null ? await n.shutdown() : await l.shutdown();
            } catch (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: WebTransport creation cleanup failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            }
            throw t;
          }
        };
        var n = t.prototype;
        return (
          (n.$15 = function (t, n, r) {
            return !r || !this.$4 || this.$8.has(n)
              ? !1
              : t.event !== "open" || !this.$16(t);
          }),
          (n.$13 = function (t, n) {
            var e = this.$11.get(t);
            e != null && e.attemptId === n && this.$11.delete(t);
          }),
          (n.$16 = function (t) {
            var e = this.$7.get(t.connectionId);
            return e == null || e.attemptId !== t.attemptId
              ? !1
              : (this.$7.delete(t.connectionId),
                this.$11.delete(t.connectionId),
                e.sendRing != null &&
                  t.sendRingReady === !0 &&
                  this.$11.set(t.connectionId, {
                    attemptId: e.attemptId,
                    producer: e.sendRing,
                  }),
                e.resolve(),
                !0);
          }),
          (n.$14 = function (t) {
            var e,
              n = this.$7.get(t.connectionId);
            return n == null || n.attemptId !== t.attemptId
              ? !1
              : (this.$7.delete(t.connectionId),
                n.reject(
                  (e = t.error) != null
                    ? e
                    : r("err")("WebTransport worker connect failed"),
                ),
                !0);
          }),
          (n.$12 = function (t, n) {
            this.$9.get(t) === n && this.$9.delete(t);
            var e = this.$8.get(n);
            e != null &&
              e.connectionId === t &&
              (this.$8.delete(n), e.done.resolve());
          }),
          (n.registerStateHandler = function (t) {
            this.$4 && (this.$10 = t);
          }),
          (n.connect = function (t, n, a, i, l, s) {
            var e = this;
            return (
              s === void 0 && (s = m),
              this.$4
                ? this.$7.has(t)
                  ? Promise.reject(
                      r("err")("WebTransport connection already pending: " + t),
                    )
                  : new Promise(function (r, u) {
                      var c = ++d,
                        m = e.$3
                          ? o(
                              "WAWebVoipWebTransportSendRingBuffer",
                            ).createWebTransportSendRing()
                          : null,
                        p = {
                          attemptId: c,
                          reject: u,
                          resolve: r,
                          sendRing: m == null ? void 0 : m.producer,
                        };
                      (e.$7.set(t, p), e.$9.set(t, c));
                      try {
                        e.$17(
                          t,
                          n,
                          a,
                          i,
                          l,
                          c,
                          s,
                          m == null ? void 0 : m.ringBuffer,
                        );
                        return;
                      } catch (n) {
                        if (m == null) {
                          e.$18(t, c, u, n);
                          return;
                        }
                        ((e.$3 = !1), (p.sendRing = null));
                      }
                      try {
                        e.$17(t, n, a, i, l, c, s);
                      } catch (n) {
                        e.$18(t, c, u, n);
                      }
                    })
                : Promise.reject(r("err")("WebTransport worker is not active"))
            );
          }),
          (n.$17 = function (t, n, r, o, a, i, l, s) {
            this.$2.worker.postMessage({
              type: "cmd",
              cmd: "jsWorkerCmd",
              jsWorkerCmd: "openWebTransport",
              connectionId: t,
              url: n,
              ip: r,
              port: o,
              relayGeneration: a,
              attemptId: i,
              datagramConfig: l,
              sendRing: s,
            });
          }),
          (n.$18 = function (t, n, o, a) {
            (this.$7.delete(t),
              this.$9.get(t) === n && this.$9.delete(t),
              o(r("err")(String(a))));
          }),
          (n.resetDatagramHealth = function (t) {
            this.$4 &&
              this.$2.worker.postMessage({
                type: "cmd",
                cmd: "jsWorkerCmd",
                jsWorkerCmd: "resetWebTransportDatagramHealth",
                relayGeneration: t,
              });
          }),
          (n.send = function (t, n) {
            if (!this.$4 || this.$7.has(t)) return !1;
            var e = this.$11.get(t);
            if (e != null) return e.producer.write(n);
            try {
              return (
                this.$2.worker.postMessage(
                  {
                    type: "cmd",
                    cmd: "jsWorkerCmd",
                    jsWorkerCmd: "sendWebTransportDatagram",
                    connectionId: t,
                    data: n,
                  },
                  [n],
                ),
                !0
              );
            } catch (e) {
              return !1;
            }
          }),
          (n.close = async function (t) {
            var e = this;
            if (t != null) return this.$19(t);
            await Promise.all(
              Array.from(this.$9.keys(), function (t) {
                return e.$19(t);
              }),
            );
          }),
          (n.$19 = function (t) {
            this.$11.delete(t);
            var e = this.$9.get(t);
            if (e == null) return Promise.resolve();
            var n = this.$8.get(e);
            if (n != null) return n.done.promise;
            var a = this.$7.get(t);
            a != null &&
              (this.$7.delete(t),
              a.reject(r("err")("WebTransport connect aborted")));
            var i = new (o("WAResolvable").Resolvable)();
            this.$8.set(e, { connectionId: t, done: i });
            try {
              this.$2.worker.postMessage({
                type: "cmd",
                cmd: "jsWorkerCmd",
                jsWorkerCmd: "closeWebTransport",
                connectionId: t,
              });
            } catch (t) {
              (this.$8.delete(e),
                i.resolve(),
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: WebTransport close post failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)));
            }
            return i.promise;
          }),
          (n.isPthreadLoaded = function () {
            return o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(
              this.$2.worker,
            );
          }),
          (n.isActive = function () {
            return this.$4;
          }),
          (n.shutdown = function () {
            if (this.$5 != null) return this.$5;
            ((this.$4 = !1), (this.$10 = null));
            var e = new (o("WAResolvable").Resolvable)();
            return ((this.$5 = e.promise), e.resolve(this.$20()), e.promise);
          }),
          (n.$20 = async function () {
            try {
              for (var e of Array.from(this.$9.keys())) this.$19(e);
              var t = Array.from(this.$8.values(), function (e) {
                var t = e.done;
                return t.promise;
              });
              t.length > 0 &&
                (await o("WAPromiseTimeout").promiseTimeout(Promise.all(t), c));
            } catch (e) {
              if (!(e instanceof o("WACustomError").TimeoutError)) throw e;
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: WebTransport shutdown timed out waiting for close",
                    ])),
                )
                .catching(e);
            } finally {
              ((this.$6 = !1),
                this.$9.clear(),
                this.$8.forEach(function (e) {
                  var t = e.done;
                  return t.resolve();
                }),
                this.$8.clear(),
                this.$11.clear());
              try {
                this.$2.worker.removeMessageListener(
                  "webTransportState",
                  this.$1,
                );
              } finally {
                await this.$2.shutdown();
              }
            }
          }),
          t
        );
      })();
    l.default = p;
  },
  98,
);
