__d(
  "WAWebVoipThreadPoolManager",
  [
    "Promise",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebNoop",
    "WAWebODS",
    "WAWebPonyfillsIdleCallback",
    "WAWebVoipAudioIoThreadODS",
    "WAWebVoipHiddenPrewarmIdleWork",
    "WAWebVoipPthreadGlueFailureTracker",
    "WAWebVoipPthreadHardening",
    "WAWebVoipPthreadWorkerFields",
    "WAWebVoipQplHelpers",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWebTransportDataChannelThreadManager",
    "WAWebVoipWorkerImportODS",
    "WAWebVoipWorkerOrder",
    "cr:34801",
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
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W = (e = n("cr:34801")) != null ? e : null,
      q = new WeakSet();
    function U(e) {
      var t = e.length - 1;
      if (t < 0) return !1;
      if (o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(e[t]))
        return !0;
      for (var n = t - 1; n >= 0; n--)
        if (o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(e[n])) {
          var r = e[n];
          return ((e[n] = e[t]), (e[t] = r), !0);
        }
      return !1;
    }
    var V = 2,
      H = 4,
      G = 50,
      z = 3e4,
      j = 15e3,
      K = (function () {
        function e(e, t, n) {
          ((this.$3 = !1),
            (this.$4 = null),
            (this.$5 = !1),
            (this.$7 = null),
            (this.$8 = new WeakSet()),
            (this.$9 = 0),
            (this.$10 = 0),
            (this.$11 = !1),
            (this.$1 = e),
            (this.$2 = t),
            (this.$6 = n));
        }
        var t = e.prototype;
        return (
          (t.init = function (t, n, r) {
            (t === void 0 && (t = 0),
              !(!this.$2 || q.has(this.$1.PThread)) &&
                (t !== 0 && n != null && r != null && this.$12(t, n, r),
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: ThreadPoolManager: Initialized (enabled=",
                      ") workerPolicy=",
                      "",
                    ])),
                  String(this.$2),
                  this.$4 == null ? 0 : t,
                ),
                this.$13()));
          }),
          (t.$12 = function (t, n, a) {
            var e = this;
            ((this.$5 = t >= 2),
              (this.$4 = new a.WAWebVoipWorkerDemand(
                {
                  available: function () {
                    return e.getAvailableWorkerCount();
                  },
                  total: function () {
                    return e.getTotalWorkerCount();
                  },
                  usesSharedAudio: function () {
                    return e.$14();
                  },
                  hasTransportWorker: function () {
                    return (
                      o(
                        "WAWebVoipWebTransportDataChannelThreadManager",
                      ).getWebTransportDataChannelThread() != null
                    );
                  },
                  grow: function (n) {
                    return e.$15(Math.min(n, G - e.getTotalWorkerCount()));
                  },
                  prewarm: function () {
                    return o(
                      "WAWebVoipPthreadGlueFailureTracker",
                    ).hasTerminalPthreadGlueFailure() ||
                      !e.$1.PThread.unusedWorkers.some(
                        o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded,
                      )
                      ? (r("WAWebODS").incr(
                          "web.call.voip_workers.intent.no_ready_spare",
                        ),
                        r("WAWebNoop"))
                      : n();
                  },
                  cancelShrink: function () {
                    return e.$16();
                  },
                  scheduleShrink: function () {
                    return e.$17();
                  },
                },
                t,
                a.isWorkerBudgetConstrained(),
              )));
          }),
          (t.onCallIntent = function (t) {
            var e;
            (e = this.$4) == null || e.onIntent(t);
          }),
          (t.onAcceptIntent = function () {
            var e;
            (e = this.$4) == null || e.onAcceptIntent();
          }),
          (t.$13 = function () {
            var e = this,
              t = this,
              n = this.$1.PThread,
              a = n.getNewWorker;
            ((n.getNewWorker = function () {
              var i = t.getAvailableWorkerCount();
              if (i === 0) {
                var l = e.$18();
                (o("WAWebVoipQplHelpers").voipWorkerSetupQplAddPoint(
                  l,
                  o("WAWebVoipQplHelpers").VoipWorkerSetupQplPoint
                    .EMERGENCY_ALLOC,
                ),
                  o("WALogger").LOG(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[ThreadPoolManager] pool empty, sync alloc 1 worker",
                      ])),
                  ));
                try {
                  (n.allocateUnusedWorker(), e.$10++);
                  var s = n.unusedWorkers[n.unusedWorkers.length - 1],
                    d = e.$11
                      ? null
                      : o(
                          "WAWebVoipQplHelpers",
                        ).bindVoipInitQplPointToActiveFlow(
                          o("WAWebVoipQplHelpers").VoipInitQplPoint
                            .FIRST_PTHREAD_LOADED,
                        );
                  ((e.$11 = !0),
                    e.$19(n, s).then(function () {
                      return d == null ? void 0 : d();
                    }),
                    e.$20(s),
                    o("WAWebVoipQplHelpers").endVoipWorkerSetupQplSuccess(l));
                } catch (e) {
                  (o("WALogger")
                    .ERROR(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: ThreadPoolManager: Emergency worker allocation failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e)),
                    o("WAWebVoipQplHelpers").endVoipWorkerSetupQplFail(
                      l,
                      "emergency_alloc_failed",
                    ));
                }
              }
              e.$21(n);
              var m = a.call(n),
                p = e.getAvailableWorkerCount();
              return (
                p <= 1
                  ? window.setTimeout(function () {
                      e.ensurePoolCapacity();
                    }, 0)
                  : p <= V && e.$22(),
                m
              );
            }),
              q.add(n));
            var i = this.getAvailableWorkerCount(),
              l = this.getRunningWorkerCount();
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[ThreadPoolManager] hook installed avail=",
                  " run=",
                  " total=",
                  "",
                ])),
              i,
              l,
              i + l,
            );
          }),
          (t.getAvailableWorkerCount = function () {
            return this.$1.PThread.unusedWorkers.length;
          }),
          (t.getRunningWorkerCount = function () {
            return this.$1.PThread.runningWorkers.length;
          }),
          (t.getTotalWorkerCount = function () {
            return (
              this.getAvailableWorkerCount() + this.getRunningWorkerCount()
            );
          }),
          (t.isEnabled = function () {
            return this.$2;
          }),
          (t.ensurePoolCapacity = function () {
            var e = this;
            if (!this.$2) return (B || (B = n("Promise"))).resolve();
            if (this.$4 != null) return this.$4.replenish();
            var t = this.getAvailableWorkerCount(),
              r = this.getRunningWorkerCount(),
              a = t + r;
            if (t <= V && a < G) {
              var i = Math.min(H, G - a);
              return (
                o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] low capacity avail=",
                      " +",
                      "",
                    ])),
                  t,
                  i,
                ),
                W == null ||
                  W.noteGrowth(
                    function () {
                      return e.$23();
                    },
                    function () {
                      return e.$3;
                    },
                  ),
                this.$15(i)
              );
            }
            return (B || (B = n("Promise"))).resolve();
          }),
          (t.$22 = function () {
            var e = this,
              t = function () {
                e.ensurePoolCapacity();
              };
            o("WAWebVoipHiddenPrewarmIdleWork").requestHiddenPrewarmIdleWork(
              "pool_growth",
              t,
            ) || o("WAWebPonyfillsIdleCallback").requestIdleCallback(t);
          }),
          (t.onCallStateChanged = function (t, n, r) {
            var e;
            (n === void 0 && (n = !1),
              r === void 0 && (r = !1),
              this.$2 &&
                ((e = this.$4) == null || e.onState(t, n, r),
                W == null || W.noteCallState(t),
                this.$16(),
                (t === o("WAWebVoipWaCallEnums").CallState.None ||
                  (this.$4 != null &&
                    t ===
                      o("WAWebVoipWaCallEnums").CallState
                        .CallActiveElseWhere)) &&
                  this.$17()));
          }),
          (t.$17 = function () {
            var e = this;
            (this.$16(),
              o("WALogger").LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] call ended, shrink in ",
                    "ms",
                  ])),
                z,
              ),
              (this.$7 = window.setTimeout(function () {
                if (((e.$7 = null), e.$4 != null && e.$3)) {
                  e.$17();
                  return;
                }
                e.$23();
              }, z)));
          }),
          (t.$16 = function () {
            this.$7 != null &&
              (window.clearTimeout(this.$7),
              (this.$7 = null),
              o("WALogger").LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: ThreadPoolManager: Cancelled pending pool shrink",
                  ])),
              ));
          }),
          (t.$23 = function () {
            var e = this.$1.PThread.unusedWorkers,
              t = this.getRunningWorkerCount(),
              n = this.getTotalWorkerCount(),
              r = this.$24(n);
            if (n <= r) {
              o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] pool=",
                    " <= target=",
                    "",
                  ])),
                n,
                r,
              );
              return;
            }
            var a = n - r,
              i = Math.min(a, e.length);
            if (i <= 0) {
              o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] no unused to release unused=",
                    " run=",
                    "",
                  ])),
                e.length,
                t,
              );
              return;
            }
            o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[ThreadPoolManager] shrink ",
                  "->",
                  " -",
                  "",
                ])),
              n,
              r,
              i,
            );
            var l = this.$18();
            o("WAWebVoipQplHelpers").voipWorkerSetupQplAddPoint(
              l,
              o("WAWebVoipQplHelpers").VoipWorkerSetupQplPoint.POOL_SHRINK,
            );
            for (var s = 0; s < i; s++) {
              var u = e.pop();
              u != null && u.close();
            }
            (o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[ThreadPoolManager] shrink done total=",
                  " unused=",
                  " run=",
                  "",
                ])),
              this.getTotalWorkerCount(),
              this.getAvailableWorkerCount(),
              this.getRunningWorkerCount(),
            ),
              o("WAWebVoipQplHelpers").endVoipWorkerSetupQplSuccess(l));
          }),
          (t.$24 = function (t) {
            return t <= this.$6 || !this.$14()
              ? this.$6
              : this.$6 +
                  Number(
                    o("WAWebVoipAudioIoThreadODS").isAudioIoThreadRunning(
                      this.$1,
                    ),
                  );
          }),
          (t.$15 = function (t) {
            var e = this;
            if (t <= 0) return (B || (B = n("Promise"))).resolve();
            if (this.$3)
              return (
                o("WALogger").LOG(
                  C ||
                    (C = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] grow dropped cnt=",
                      " (busy)",
                    ])),
                  t,
                ),
                (B || (B = n("Promise"))).resolve()
              );
            var a = o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled();
            if (
              a &&
              o(
                "WAWebVoipPthreadGlueFailureTracker",
              ).hasTerminalPthreadGlueFailure()
            )
              return (
                o("WALogger").LOG(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] grow skipped cnt=",
                      " (glue build mismatch latched)",
                    ])),
                  t,
                ),
                (B || (B = n("Promise"))).resolve()
              );
            var i = this.$1.PThread;
            if (!i)
              return (
                o("WALogger").ERROR(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] PThread unavailable, can't grow",
                    ])),
                ),
                (B || (B = n("Promise"))).resolve()
              );
            this.$3 = !0;
            var l = this.$18();
            o("WAWebVoipQplHelpers").voipWorkerSetupQplAddPoint(
              l,
              o("WAWebVoipQplHelpers").VoipWorkerSetupQplPoint
                .POOL_GROWTH_START,
            );
            var s = i.unusedWorkers.length,
              u = i.runningWorkers.length,
              c = Date.now();
            o("WALogger").LOG(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[ThreadPoolManager] grow +",
                  " avail=",
                  " run=",
                  " total=",
                  "",
                ])),
              t,
              s,
              u,
              s + u,
            );
            var d = [];
            try {
              for (var m = 0; m < t; m++)
                (i.allocateUnusedWorker(),
                  this.$10++,
                  d.push(i.unusedWorkers[i.unusedWorkers.length - 1]));
            } catch (e) {
              if (
                (o("WALogger").LOG(
                  R ||
                    (R = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] alloc fail ",
                      "/",
                      ": ",
                      "",
                    ])),
                  d.length,
                  t,
                  String(e),
                ),
                d.length === 0)
              )
                return (
                  (this.$3 = !1),
                  o("WAWebVoipQplHelpers").endVoipWorkerSetupQplFail(
                    l,
                    "alloc_failed",
                  ),
                  (B || (B = n("Promise"))).resolve()
                );
            }
            var p = Date.now() - c,
              _ = i.unusedWorkers.length,
              f = i.runningWorkers.length;
            o("WALogger").LOG(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "[ThreadPoolManager] alloc done ",
                  "ms +",
                  " avail=",
                  " run=",
                  "",
                ])),
              p.toFixed(2),
              d.length,
              _,
              f,
            );
            var g = Date.now(),
              h = [],
              y = d.map(function (t, n) {
                var r = Date.now(),
                  o = a ? e.$25(i, t) : e.$19(i, t);
                return o.then(function () {
                  var e = Date.now() - r;
                  h.length < 3 &&
                    h.push("Worker " + n + ": " + e.toFixed(2) + "ms");
                });
              }),
              D = a
                ? (B || (B = n("Promise"))).allSettled(y).then(function (e) {
                    return e.filter(function (e) {
                      return e.status === "rejected";
                    }).length;
                  })
                : (B || (B = n("Promise"))).all(y).then(function () {
                    return 0;
                  });
            return D.then(function (e) {
              var t = Date.now() - g,
                n = Date.now() - c,
                r = i.unusedWorkers.length,
                a = i.runningWorkers.length;
              if (
                (h.length > 0 &&
                  o("WALogger").LOG(
                    E ||
                      (E = babelHelpers.taggedTemplateLiteralLoose([
                        "[ThreadPoolManager] WASM load ",
                        "w: ",
                        "",
                      ])),
                    d.length,
                    h.join(", "),
                  ),
                o("WALogger").LOG(
                  k ||
                    (k = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] grow done avail=",
                      " run=",
                      " failed=",
                      " wasmT=",
                      "ms totalT=",
                      "ms",
                    ])),
                  r,
                  a,
                  e,
                  t.toFixed(2),
                  n.toFixed(2),
                ),
                o("WAWebVoipQplHelpers").voipWorkerSetupQplAddPoint(
                  l,
                  o("WAWebVoipQplHelpers").VoipWorkerSetupQplPoint
                    .POOL_GROWTH_END,
                ),
                e === y.length)
              ) {
                o("WAWebVoipQplHelpers").endVoipWorkerSetupQplFail(
                  l,
                  "wasm_load_failed",
                );
                return;
              }
              if (e > 0) {
                o("WAWebVoipQplHelpers").endVoipWorkerSetupQplFail(
                  l,
                  "wasm_load_partial",
                );
                return;
              }
              o("WAWebVoipQplHelpers").endVoipWorkerSetupQplSuccess(l);
            })
              .catch(function (e) {
                if (!a) {
                  (o("WALogger").LOG(
                    I ||
                      (I = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: ThreadPoolManager: Pool growth error: ",
                        "",
                      ])),
                    String(e),
                  ),
                    o("WAWebVoipQplHelpers").endVoipWorkerSetupQplFail(
                      l,
                      "wasm_load_failed",
                    ));
                  return;
                }
                (o("WALogger")
                  .ERROR(
                    T ||
                      (T = babelHelpers.taggedTemplateLiteralLoose([
                        "[ThreadPoolManager] grow bookkeeping failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("voip-thread-pool-grow-bookkeeping"),
                  l.isActive() &&
                    o("WAWebVoipQplHelpers").endVoipWorkerSetupQplFail(
                      l,
                      "grow_bookkeeping_error",
                    ));
              })
              .finally(function () {
                e.$3 = !1;
              });
          }),
          (t.$25 = function (t, n) {
            var e = this,
              r = this.$19(t, n),
              a = o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(n);
            return o("WAWebVoipPthreadGlueFailureTracker")
              .failFastOnPthreadGlueFailure(
                o("WAPromiseTimeout").promiseTimeout(
                  r,
                  j,
                  "voip: pool worker " +
                    String(a) +
                    " did not load within " +
                    j +
                    "ms",
                ),
                "pthread_bootstrap",
                { workerID: a },
              )
              .catch(function (r) {
                throw (e.$26(t, n, r), e.$27(t, n), r);
              });
          }),
          (t.$26 = function (t, n, a) {
            var e = a instanceof o("WACustomError").TimeoutError;
            e &&
              r("WAWebODS").incr(
                "web.call.voip_init.thread_pool.worker_load_timeout",
              );
            var i = String(
              o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(n),
            );
            if (!this.$28(t, n)) {
              o("WALogger").LOG(
                D ||
                  (D = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] worker ",
                    " load gave up; already loaded, taken by a pthread or released by the tracker: ",
                    "",
                  ])),
                i,
                String(a),
              );
              return;
            }
            if (
              a instanceof o("WACustomError").TimeoutError &&
              (o("WAWebVoipWorkerImportODS").markTimedOutSpare(n),
              this.$29(n, a),
              !this.$28(t, n))
            ) {
              o("WALogger").LOG(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] worker ",
                    " pinned load timed out; released via the glue failure tracker",
                  ])),
                i,
              );
              return;
            }
            (this.$30(t, n),
              o("WALogger").LOG(
                $ ||
                  ($ = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] released unloaded worker ",
                    " (",
                    "): ",
                    "",
                  ])),
                i,
                e ? "timeout" : "glue refused",
                String(a),
              ));
          }),
          (t.$28 = function (t, n) {
            return (
              t.unusedWorkers.includes(n) &&
              !o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(n) &&
              !o("WAWebVoipPthreadWorkerFields").isPthreadWorkerBound(n)
            );
          }),
          (t.$27 = function (t, n) {
            !t.unusedWorkers.includes(n) &&
              !o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(n) &&
              !o("WAWebVoipPthreadWorkerFields").isPthreadWorkerBound(n) &&
              this.$9++;
          }),
          (t.$19 = function (t, n) {
            return (
              Reflect.get(this.$1, "pinWorkerGlue") === !0 && this.$8.add(n),
              o("WAWebVoipWorkerImportODS").observeWorkerImport(n),
              t.loadWasmModuleToWorker(n)
            );
          }),
          (t.$21 = function (t) {
            !o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled() ||
              U(t.unusedWorkers) ||
              (this.$5 &&
                !o(
                  "WAWebVoipPthreadGlueFailureTracker",
                ).isPinnedWorkerGlueUnpinnedForPage() &&
                o("WAWebVoipWorkerOrder").preferOldestPendingWorker(
                  t.unusedWorkers,
                ),
              this.$31(t));
          }),
          (t.$31 = function (t) {
            var e = t.unusedWorkers.at(-1);
            if (
              !(
                e == null ||
                !o(
                  "WAWebVoipPthreadGlueFailureTracker",
                ).isPinnedWorkerGlueUnpinnedForPage() ||
                !this.$8.has(e)
              )
            ) {
              var n = this.getTotalWorkerCount();
              if (n >= G) {
                o("WALogger").LOG(
                  P ||
                    (P = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] page unpinned and only pinned loads unused, but the pool is full (",
                      "/",
                      "); handing out pinned load ",
                      "",
                    ])),
                  n,
                  G,
                  String(
                    o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(e),
                  ),
                );
                return;
              }
              this.$32(t);
            }
          }),
          (t.$32 = function (t) {
            try {
              (t.allocateUnusedWorker(), this.$10++);
              var e = t.unusedWorkers[t.unusedWorkers.length - 1];
              (this.$19(t, e).catch(function (e) {
                o("WALogger")
                  .ERROR(
                    N ||
                      (N = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: ThreadPoolManager: unpinned hand-out worker load failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e));
              }),
                this.$20(e),
                o("WALogger").LOG(
                  M ||
                    (M = babelHelpers.taggedTemplateLiteralLoose([
                      "[ThreadPoolManager] page unpinned and only pinned loads unused; allocated worker ",
                      " for the new pthread",
                    ])),
                  String(
                    o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(e),
                  ),
                ));
            } catch (e) {
              o("WALogger")
                .ERROR(
                  w ||
                    (w = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: ThreadPoolManager: unpinned worker allocation failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }
          }),
          (t.$20 = function (t) {
            o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled() &&
              window.setTimeout(function () {
                o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(t) ||
                  o(
                    "WAWebVoipPthreadGlueFailureTracker",
                  ).hasTerminalPthreadGlueFailure() ||
                  o(
                    "WAWebVoipPthreadGlueFailureTracker",
                  ).hasPinnedGlueFailedForWorker(
                    o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(t),
                  ) ||
                  (r("WAWebODS").incr(
                    "web.call.voip_init.thread_pool.emergency_worker_load_timeout",
                  ),
                  o("WALogger").LOG(
                    A ||
                      (A = babelHelpers.taggedTemplateLiteralLoose([
                        "[ThreadPoolManager] emergency worker ",
                        " has not loaded after ",
                        "ms",
                      ])),
                    String(
                      o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(t),
                    ),
                    j,
                  ));
              }, j);
          }),
          (t.$29 = function (t, n) {
            if (Reflect.get(this.$1, "pinWorkerGlue") === !0)
              try {
                o(
                  "WAWebVoipPthreadGlueFailureTracker",
                ).recordPthreadGlueFailure({
                  kind: "pinned_load_failed",
                  cause: "timed_out",
                  error: "stage=pool_grow_timeout " + n.message,
                  workerID: o(
                    "WAWebVoipPthreadWorkerFields",
                  ).getPthreadWorkerID(t),
                });
              } catch (e) {
                o("WALogger")
                  .ERROR(
                    F ||
                      (F = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: ThreadPoolManager: recording a pinned load timeout threw",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("voip-thread-pool-pinned-timeout-record");
              }
          }),
          (t.$18 = function () {
            var e = this.$1.PThread;
            return o("WAWebVoipQplHelpers").startVoipWorkerSetupQpl({
              bool: {
                pin_worker_glue: Reflect.get(this.$1, "pinWorkerGlue") === !0,
              },
              int: {
                audio_pipeline_v2: Number(this.$14()),
                pool_available: e.unusedWorkers.length,
                pool_running: e.runningWorkers.length,
                pthread_hardening_level: o(
                  "WAWebVoipPthreadHardening",
                ).getVoipPthreadHardeningLevel(),
                unloaded_workers_released: this.$9,
                workers_allocated: this.$10,
              },
            });
          }),
          (t.$14 = function () {
            try {
              var e, t;
              return (
                ((e = (t = this.$1).isAudioPipelineV2Enabled) == null
                  ? void 0
                  : e.call(t)) === !0
              );
            } catch (e) {
              return !1;
            }
          }),
          (t.$30 = function (t, n) {
            var e = t.unusedWorkers.indexOf(n);
            e >= 0 && t.unusedWorkers.splice(e, 1);
            try {
              n.close();
            } catch (e) {
              o("WALogger").LOG(
                O ||
                  (O = babelHelpers.taggedTemplateLiteralLoose([
                    "[ThreadPoolManager] close() threw for worker ",
                    ": ",
                    "",
                  ])),
                String(o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(n)),
                String(e),
              );
            }
          }),
          e
        );
      })();
    l.default = K;
  },
  98,
);
