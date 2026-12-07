__d(
  "WAWebRegisterPassiveTasksForConnect",
  [
    "WAAbortError",
    "WACustomError",
    "WALogger",
    "WAPromiseLoop",
    "WAPromiseTimeout",
    "WAWebBackendEventBus",
    "WAWebClearDanglingReceipts",
    "WAWebGetMessageCache",
    "WAWebMessageQueueImpl",
    "WAWebOffdStorageUtils",
    "WAWebOneQueueWork",
    "WAWebOnlineDanglingReceipts",
    "WAWebPageLoadLogging",
    "WAWebPassiveModeManager",
    "WAWebSchemaDanglingReceipt",
    "WAWebStanzasInFlight",
    "WAWebWamOfflineResumeReporter",
    "WAWebWorkerOnlineMessageAdmission",
    "cr:10195",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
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
      L = 4,
      E = 60 * 1e3,
      k = 5 * 1e3,
      I = 3 * 1e3,
      T = {
        registerPassiveTasksForConnect: D,
        shouldConnectAsPassiveMode: function () {
          return Promise.resolve(
            o(
              "WAWebPassiveModeManager",
            ).PassiveTaskManager.shouldConnectAsPassiveMode(),
          );
        },
      };
    async function D() {
      o("WAWebOnlineDanglingReceipts").hasOnlineDanglingReceipts() &&
        o("WAWebPassiveModeManager").PassiveTaskManager.registerPassiveTask(
          "SendOnlineDanglingReceipts",
          async function () {
            try {
              (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[passive] start sending online dangling receipts",
                  ])),
              ),
                await o(
                  "WAWebOnlineDanglingReceipts",
                ).sendAndClearOnlineDanglingReceipts(),
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[passive] sending online dangling receipts complete",
                    ])),
                ));
            } catch (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "error while sending online dangling receipts, ",
                      "",
                    ])),
                  e,
                )
                .verbose()
                .sendLogs("send-online-dangling-receipts-failed");
            }
          },
        );
      var t = o("WAWebOffdStorageUtils").isStorageCreated();
      if (
        (o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          passive_offd_ready: t,
        }),
        !t)
      ) {
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[passive] offd storage not available, skipping passive tasks",
            ])),
        );
        return;
      }
      var n = await o("WAWebSchemaDanglingReceipt").getTable().all(),
        r = n.length > 0,
        a = n.reduce(function (e, t) {
          return e + t.acks.length;
        }, 0);
      (o(
        "WAWebWamOfflineResumeReporter",
      ).OfflineResumeReporter.logPendingPreackCount(a),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[passive] dangling receipts: ",
              " rows, ",
              " pending pre-acks",
            ])),
          n.length,
          a,
        ));
      var i = $(),
        l =
          i != null ||
          (await o("WAWebGetMessageCache").getMessageCache().size()) > 0 ||
          (await o("WAWebGetMessageCache")
            .getMessageCache()
            .checkpointQueueSize()) > 0;
      (r || l) &&
        o("WAWebPassiveModeManager").PassiveTaskManager.registerPassiveTask(
          "SendDanglingReceipts",
          async function (e) {
            var t = (i == null ? void 0 : i.boundOnIncomplete) === !0,
              n = !0;
            (i != null && (n = await P(i.wait(), i.timeoutMs)),
              !(t && e.aborted) &&
                (await x(e), !(!l || (t && e.aborted)) && (await N(t, n, e))));
          },
        );
    }
    async function x(e) {
      var t = await o("WAWebSchemaDanglingReceipt").getTable().all();
      if (t.length !== 0)
        try {
          (o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[passive] sending dangling receipts",
              ])),
          ),
            await o("WAWebClearDanglingReceipts").sendAndClearDanglingReceipts(
              t,
              e,
            ),
            o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[passive] sending dangling receipts: done",
                ])),
            ));
        } catch (e) {
          if (r("getErrorSafe")(e).name === o("WAAbortError").ABORT_ERROR)
            throw e;
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[passive] sending dangling receipts failed: ",
                  "",
                ])),
              e,
            )
            .verbose()
            .sendLogs("send-and-clear-dangling-receipts-failed");
        }
    }
    function $() {
      if (
        o("WAWebWorkerOnlineMessageAdmission").workerOnlineMessageAdmission
          .queue != null
      ) {
        var e = o("WAWebStanzasInFlight").waitForStanzasInFlight({
          includeOnline: o("WAWebBackendEventBus").BackendEventBus
            .isOfflineDeliveryEnd,
        });
        return e == null
          ? null
          : {
              boundOnIncomplete: !1,
              timeoutMs: o("WAWebStanzasInFlight").STANZA_HANDLING_P99_MS,
              wait: function () {
                return e;
              },
            };
      }
      var t = o("WAWebOneQueueWork").oneQueueWork.current;
      return t != null &&
        t.hasWork() &&
        o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
        ? { boundOnIncomplete: !0, timeoutMs: k, wait: t.waitUntilDrained }
        : null;
    }
    async function P(e, t) {
      try {
        return (await o("WAPromiseTimeout").promiseTimeout(e, t), !0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[passive] stanzas from the closed socket are still in their handlers",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    async function N(e, t, n) {
      if (e && !t) {
        await M(I, n);
        return;
      }
      await A();
    }
    async function M(e, t) {
      try {
        var n = o("WAWebGetMessageCache").getMessageCache(),
          a = await n.size();
        if (t.aborted) return;
        (a > 0 && n.createSnapshot(),
          await o("WAPromiseTimeout").promiseTimeout(
            n.checkpointQueueWait(),
            e,
          ));
      } catch (e) {
        o("WALogger")
          .WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[passive] bounded flush message cache did not finish in time",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    var w = null;
    async function A() {
      if (w)
        return (
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[passive] flush message cache: skip",
              ])),
          ),
          w
        );
      try {
        o("WALogger").LOG(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "[passive] flush message cache",
            ])),
        );
        var e = o("WAPromiseLoop").promiseLoop(async function (e, t, n) {
          (o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[passive] flush msg cache: sz=",
                " qsz=",
                " gen=",
                "",
              ])),
            await o("WAWebGetMessageCache").getMessageCache().size(),
            await o("WAWebGetMessageCache")
              .getMessageCache()
              .checkpointQueueSize(),
            n,
          ),
            (await o("WAWebGetMessageCache").getMessageCache().size()) > 0 &&
              o("WAWebGetMessageCache").getMessageCache().createSnapshot(),
            await o("WAWebGetMessageCache")
              .getMessageCache()
              .checkpointQueueWait(),
            (await o("WAWebGetMessageCache").getMessageCache().size()) === 0 &&
            (await o("WAWebGetMessageCache")
              .getMessageCache()
              .checkpointQueueSize()) === 0
              ? e()
              : n + 1 >= L &&
                (o("WALogger").WARN(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[passive] flush message cache: stop after ",
                      " attempts",
                    ])),
                  L,
                ),
                e()));
        });
        ((w = o("WAPromiseTimeout").promiseTimeout(e, E)),
          await w,
          o("WALogger").LOG(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "[passive] flush message cache: done",
              ])),
          ));
      } catch (e) {
        e instanceof o("WACustomError").TimeoutError
          ? o("WALogger")
              .ERROR(
                S ||
                  (S = babelHelpers.taggedTemplateLiteralLoose([
                    "[passive] flush message cache: timeout",
                  ])),
              )
              .sendLogs("passive-flush-message-cache-timeout", {
                sampling: 0.01,
              })
          : o("WALogger")
              .ERROR(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "[passive] flush message cache failed: ",
                    "",
                  ])),
                e,
              )
              .verbose()
              .sendLogs("passive-flush-message-cache-failed", {
                sampling: 0.01,
              });
      } finally {
        w = null;
      }
    }
    l.registerPassiveTasksForConnectMainThread = T;
  },
  98,
);
