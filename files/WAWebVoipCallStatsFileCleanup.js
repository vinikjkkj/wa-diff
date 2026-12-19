__d(
  "WAWebVoipCallStatsFileCleanup",
  [
    "WACustomError",
    "WALogger",
    "WAWebBackendApi",
    "WAWebODS",
    "WAWebVoipCleanupExperiment",
    "WAWebVoipCleanupHandoff",
    "WAWebVoipCleanupHealth",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipMainThreadLockMarker",
    "WAWebVoipMainThreadLockODS",
    "WAWebVoipOffloadedCleanupQueue",
    "WAWebVoipPersistentFS",
    "WAWebVoipRecentRpcMethods",
    "WAWebVoipWaCallEnums",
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
      f = 5e3,
      g = 3e4;
    async function h(e) {
      var t = o("WAWebVoipCleanupExperiment").getCleanupAssignment(e);
      if ((o("WAWebVoipCleanupHandoff").recordCleanupHandoff(t), t.offload)) {
        C(e, t.arm);
        return;
      }
      await y(t.arm);
    }
    async function y(t) {
      try {
        var n =
            await o("WAWebBackendApi").frontendSendAndReceive(
              "initializeVoipWasm",
            ),
          a = o("WAWebVoipMainThreadLockMarker").startMainThreadLockMarker(
            "fs_cleanup",
            "main",
            { arm: t },
          );
        try {
          n.cleanupUnfinishedCallStats();
        } finally {
          o("WAWebVoipMainThreadLockODS").logMainThreadLockCallDuration(
            "fs_cleanup",
            o("WAWebVoipMainThreadLockMarker").finishMainThreadLockMarker(a),
            t,
          );
        }
        (await o("WAWebVoipPersistentFS").syncPersistentFS(n),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] cleaned up persisted fieldstats after WAM handoff",
              ])),
          ));
      } catch (e) {
        (r("WAWebODS").incr("web.call.fieldstats.persistence_cleanup_failed"),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] failed to clean up persisted fieldstats after WAM handoff",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-fieldstats-persistence-cleanup-failed", {
              employeeSampling: 1,
              sampling: 0.01,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            }));
      }
    }
    async function C(e, t) {
      var n = window.setTimeout(v, f),
        a = o(
          "WAWebVoipOffloadedCleanupQueue",
        ).startOffloadedCleanupQueueTracking(),
        i = null,
        l = window.setTimeout(function () {
          i = b(a);
        }, g),
        s = !0;
      try {
        var p = await e.cleanupUnfinishedCallStats(t);
        if (
          ((s = !1),
          window.clearTimeout(l),
          i != null &&
            o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
              "late_reply",
            ),
          o("WAWebVoipOffloadedCleanupQueue").reportOffloadedCleanupReply(a),
          !p)
        ) {
          (o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
            "no_worker",
          ),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] VoIP stack skipped the persisted fieldstats cleanup, leaving the file",
                ])),
            ));
          return;
        }
        var _ =
          await o("WAWebBackendApi").frontendSendAndReceive(
            "initializeVoipWasm",
          );
        (await o("WAWebVoipPersistentFS").syncPersistentFS(_),
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] cleaned up persisted fieldstats through the VoIP stack after WAM handoff",
              ])),
          ));
      } catch (e) {
        if (s && e instanceof o("WACustomError").TimeoutError) {
          var h;
          o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
            "no_reply",
          );
          var y = o(
            "WAWebVoipOffloadedCleanupQueue",
          ).reportOffloadedCleanupNoReply(i);
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] VoIP stack never answered the offloaded persisted fieldstats cleanup, dropping it as lost workerStarted=",
                " progress=",
                "",
              ])),
            y,
            o("WAWebVoipCleanupHealth").readCleanupProgress(
              (h = i) == null ? void 0 : h.cleanupPosition,
            ),
          );
          return;
        }
        (s &&
          i != null &&
          o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
            "late_reply",
          ),
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] offloaded persisted fieldstats cleanup failed, leaving the file",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("non-sad")
            .sendLogs("voip-fieldstats-offloaded-cleanup-failed", {
              employeeSampling: 1,
              sampling: 0.01,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            }));
      } finally {
        (window.clearTimeout(n), window.clearTimeout(l));
      }
    }
    function b(e) {
      o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent("timeout");
      var t = o(
        "WAWebVoipOffloadedCleanupQueue",
      ).reportOffloadedCleanupQueueAtTimeout(e);
      return (
        o("WALogger")
          .WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] offloaded persisted fieldstats cleanup timed out callState=",
                " recentRpcMethods=",
                " queue=",
                " rpcsBehind=",
                " offerBehind=",
                " workerStarted=",
                " progress=",
                "",
              ])),
            o("WAWebVoipWaCallEnums").CallState.getName(
              o("WAWebVoipLocalCallStateStore").getLocalCallState(),
            ),
            o("WAWebVoipRecentRpcMethods").getRecentRpcMethods().join(","),
            t.state,
            t.rpcsBehind,
            t.isOfferBehind,
            t.isStarted,
            o("WAWebVoipCleanupHealth").readCleanupProgress(t.cleanupPosition),
          )
          .tags("non-sad")
          .sendLogs("voip-fieldstats-offloaded-cleanup-timeout", {
            employeeSampling: 1,
            sampling: 0.01,
            sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
          }),
        t
      );
    }
    function v() {
      (o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent("slow_5s"),
        o("WALogger")
          .WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] offloaded persisted fieldstats cleanup still running after ",
                "ms callState=",
                " recentRpcMethods=",
                "",
              ])),
            f,
            o("WAWebVoipWaCallEnums").CallState.getName(
              o("WAWebVoipLocalCallStateStore").getLocalCallState(),
            ),
            o("WAWebVoipRecentRpcMethods").getRecentRpcMethods().join(","),
          )
          .tags("non-sad")
          .sendLogs("voip-fieldstats-offloaded-cleanup-slow", {
            employeeSampling: 1,
            sampling: 0.01,
            sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
          }));
    }
    l.cleanupPersistedFieldstats = h;
  },
  98,
);
