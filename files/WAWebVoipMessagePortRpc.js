__d(
  "WAWebVoipMessagePortRpc",
  [
    "Promise",
    "WACustomError",
    "WALogger",
    "WAWebVisibilityAwareTimeout",
    "WAWebVoipCleanupHealth",
    "WAWebVoipDeferredBootLogging",
    "WAWebVoipRecentRpcMethods",
    "WAWebVoipRpcProgress",
    "WAWebVoipTeardownProgress",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = -1,
      f = 3e4,
      g = (function () {
        function t(e, t) {
          ((this.$1 = !1),
            (this.$2 = 0),
            (this.$3 = new Map()),
            (this.$5 = null),
            (this.$7 = null),
            (this.$8 = null),
            (this.$4 = e),
            (this.$6 = t));
        }
        var a = t.prototype;
        return (
          (a.start = function () {
            var t = this;
            ((this.$4.onmessage = function (n) {
              var a = n.data;
              if (!(a == null || typeof a != "object") && !t.$9(a)) {
                var i = Number(a.id);
                if (i === _) {
                  a.error != null &&
                    o("WALogger").ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [RPC] fire-and-forget call failed: ",
                          "",
                        ])),
                      String(a.error),
                    );
                  return;
                }
                t.$10(i);
                var l = t.$3.get(i);
                if (l == null) {
                  if (i < t.$2) {
                    var c;
                    o("WALogger").WARN(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [RPC] late response for settled id=",
                          ", error=",
                          "",
                        ])),
                      i,
                      String((c = a.error) != null ? c : "none"),
                    );
                  } else
                    o("WALogger").ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [RPC] Response for unknown id=",
                          "",
                        ])),
                      i,
                    );
                  return;
                }
                (t.$3.delete(i),
                  a.error != null
                    ? l.reject(r("err")(String(a.error)))
                    : l.resolve(a.result));
              }
            }),
              this.$4.start());
          }),
          (a.invoke = function (t) {
            var e = this,
              r = t.args,
              a = t.method,
              i = t.timeoutMs,
              l = i === void 0 ? f : i,
              s = t.transferList,
              u = this.$2++;
            return new (p || (p = n("Promise")))(function (t, n) {
              var i = window.setTimeout(function () {
                  (e.$3.delete(u),
                    n(
                      new (o("WACustomError").TimeoutError)(
                        "voip: [RPC] timeout for " + a + " (id=" + u + ")",
                      ),
                    ));
                }, l),
                c = {
                  resolve: function (n) {
                    (window.clearTimeout(i), t(n));
                  },
                  reject: function (t) {
                    (window.clearTimeout(i), n(t));
                  },
                };
              (e.$3.set(u, c), e.$11(c, { id: u, method: a, args: r }, s));
            });
          }),
          (a.invokeWithVisibilityAwareTimeout = function (t, a, i, l) {
            var e = this,
              s = i.absoluteMs,
              u = i.foregroundMs,
              m = i.onBackgroundPauseSuccess,
              _ = i.onTimeout,
              f = this.$2++;
            return new (p || (p = n("Promise")))(function (n, i) {
              var p = o(
                  "WAWebVisibilityAwareTimeout",
                ).startVisibilityAwareTimeout({
                  foregroundMs: u,
                  absoluteMs: s,
                  onTimeout: function (o, a) {
                    (e.$3.delete(f), _(o));
                    var n =
                      o === "foreground"
                        ? "foreground timeout"
                        : "absolute timeout";
                    i(
                      r("err")(
                        "voip: [RPC] timeout for " +
                          t +
                          " (id=" +
                          f +
                          ", reason=" +
                          n +
                          ", wallElapsed=" +
                          a.wallMs.toFixed(1) +
                          "ms, visibleElapsed=" +
                          a.visibleMs.toFixed(1) +
                          "ms)",
                      ),
                    );
                  },
                  onPause: function (n) {
                    o("WALogger").LOG(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [RPC] wait paused for ",
                          " (id=",
                          ", visibleElapsed=",
                          "ms)",
                        ])),
                      t,
                      f,
                      n.visibleMs.toFixed(1),
                    );
                  },
                  onResume: function (n) {
                    o("WALogger").LOG(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [RPC] wait resumed for ",
                          " (id=",
                          ", visibleElapsed=",
                          "ms)",
                        ])),
                      t,
                      f,
                      n.visibleMs.toFixed(1),
                    );
                  },
                }),
                g = {
                  resolve: function (t) {
                    var e = p.cancel();
                    (e.wasBackgroundPaused && m(), n(t));
                  },
                  reject: function (t) {
                    (p.cancel(), i(t));
                  },
                };
              (e.$3.set(f, g), e.$11(g, { id: f, method: t, args: a }, l));
            });
          }),
          (a.fire = function (t) {
            var e = t.args,
              n = t.method,
              r = t.transferList;
            (this.$4.postMessage(
              { id: _, method: n, args: e },
              r != null ? r : [],
            ),
              o("WAWebVoipRecentRpcMethods").recordSentRpcMethod(n));
          }),
          (a.clearPending = function (t) {
            for (var e of this.$3) {
              var n = e[0],
                o = e[1];
              o.reject(r("err")("voip: [RPC] " + t + " (id=" + n + ")"));
            }
            this.$3.clear();
          }),
          (a.close = function (t) {
            var e;
            this.$1 ||
              ((this.$1 = !0),
              (e = this.$8) == null || e.finish("close"),
              (this.$8 = null),
              this.clearPending(t),
              this.$4.close());
          }),
          (a.$10 = function (t) {
            var e = this.$8;
            e != null &&
              t >= e.id &&
              t < this.$2 &&
              (e.finish("reply"), (this.$8 = null));
          }),
          (a.$9 = function (t) {
            return t.type === o("WAWebVoipRpcProgress").PROGRESS_MESSAGE
              ? (t.word instanceof Int32Array &&
                  t.word.length === 1 &&
                  ((this.$5 = t.word), this.$12(t.teardownAddress)),
                !0)
              : t.started === !0 && t.id !== _
                ? (this.$13(Number(t.id)), !0)
                : !1;
          }),
          (a.$12 = function (t) {
            try {
              this.$7 = o("WAWebVoipTeardownProgress").getTeardownWord(
                this.$6,
                t,
              );
            } catch (e) {
              o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
                function () {
                  return o("WALogger")
                    .WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: cannot attach teardown diagnostics",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
                },
              );
            }
          }),
          (a.$14 = function () {
            var e = this,
              t = this.$7,
              n = o("WAWebVoipTeardownProgress").captureTeardownGeneration(t);
            return function () {
              var r =
                e.$5 == null
                  ? "unknown"
                  : o("WAWebVoipRpcProgress").readRpcProgress(e.$5);
              return t == null
                ? r
                : r +
                    "|" +
                    o("WAWebVoipTeardownProgress").readTeardownProgress(t, n);
            };
          }),
          (a.$13 = function (t) {
            var e,
              n = (e = this.$3.get(t)) == null ? void 0 : e.sentRpc;
            n != null &&
              o("WAWebVoipRecentRpcMethods").recordStartedRpc(
                n.method,
                n.position,
              );
          }),
          (a.$11 = function (t, n, r) {
            var e = this,
              a = o("WAWebVoipRecentRpcMethods").shouldReportRpcStart(n.method);
            if (
              (this.$4.postMessage(
                a ? babelHelpers.extends({}, n, { notifyStart: a }) : n,
                r != null ? r : [],
              ),
              n.method !== "checkCleanupWorker")
            ) {
              var i = o("WAWebVoipRecentRpcMethods").recordSentRpcMethod(
                n.method,
              );
              (n.method === "cleanupUnfinishedCallStats" &&
                !this.$1 &&
                (this.$8 = {
                  id: n.id,
                  finish: o("WAWebVoipCleanupHealth").trackVoipCleanup(
                    function (t) {
                      return e.invoke({
                        method: "checkCleanupWorker",
                        args: {},
                        timeoutMs: t,
                      });
                    },
                    { position: i, read: this.$14() },
                  ),
                }),
                a && (t.sentRpc = { method: n.method, position: i }));
            }
          }),
          t
        );
      })();
    l.MessagePortRpc = g;
  },
  98,
);
