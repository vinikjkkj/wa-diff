__d(
  "WAWebMessageProcessDBPipeline",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebDrainOrphansAfterOfflineDelivery",
    "WAWebGetMessageCache",
    "WAWebHandleOrphansForNewMsg",
    "WAWebMessageProcessorCache",
    "WAWebWamWorkerOfflineProcessReporter",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 1e4;
    function m(e, t) {
      t === void 0 &&
        (t = o("WAWebMessageProcessorCache").messageProcessorCache);
      var n;
      try {
        n = t.addMessages(
          e.msgData.map(function (e) {
            return { msg: e };
          }),
          e.flushImmediatly,
        );
      } catch (e) {
        var r = Promise.reject(e);
        return { done: r, written: r };
      }
      return { done: p(e, n), written: n };
    }
    async function p(e, t) {
      var n = await _(t);
      if (n) {
        if (e.flushImmediatly) {
          f(e.msgData, e.uiNotified);
          return;
        }
        if (!e.callerReplaysOrphans && r("justknobx")._("8690")) {
          if (e.offlineDeliveryEnded) {
            f(e.msgData, e.uiNotified);
            return;
          }
          o(
            "WAWebDrainOrphansAfterOfflineDelivery",
          ).drainOrphansAfterOfflineDelivery(e.msgData, e.uiNotified.promise);
        }
      }
    }
    function _(t) {
      return t
        .then(function () {
          return (
            o(
              "WAWebWamWorkerOfflineProcessReporter",
            ).WorkerOfflineResumeReporter.updateProcessedMessageCount(),
            !0
          );
        })
        .catch(function (t) {
          return (
            t instanceof o("WAWebGetMessageCache").MessageCacheClosedError ||
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[processRenderableMessages] cache->DB write failed: ",
                      "",
                    ])),
                  t,
                )
                .tags("messaging")
                .sendLogs(
                  "processRenderableMessages write to DB from cache, failed",
                ),
            !1
          );
        });
    }
    async function f(e, t) {
      try {
        (t.isSettled || (await g(t.promise)),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "process msgs orphans ",
                "",
              ])),
            e.length,
          ),
          await Promise.all(
            e.map(function (e) {
              return o("WAWebHandleOrphansForNewMsg").handleOrphansForNewMsg(e);
            }),
          ));
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "processMsgDataDBPipeline: draining orphans failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging")
          .sendLogs("orphan-drain-failed", { sampling: 0.01 });
      }
    }
    async function g(e) {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          e,
          d,
          "orphan drain waiting on UI notification",
        );
      } catch (e) {
        var t =
          e instanceof o("WACustomError").TimeoutError
            ? "timed out"
            : "rejected";
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "processMsgDataDBPipeline: UI notification ",
                ", draining anyway",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging")
          .sendLogs("orphan-drain-ui-notification-unsettled", {
            sampling: 0.1,
          });
      }
    }
    l.processMsgDataDBPipeline = m;
  },
  98,
);
