__d(
  "MAWMessageSendReporter",
  [
    "FBLogger",
    "JSResourceForInteraction",
    "MAWMarkMessageSendAsFailedLSDB",
    "MAWReportSendMessageSuccessResult",
    "MAWSetupWorkerAuxStateForLogging",
    "MWLogSendToSentFailedError",
    "QPLUserFlow",
    "WAJids",
    "WmiMessengerOffMsysGating.entrypointutils",
    "getErrorSafe",
    "getSafeQplErrorMessage",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResourceForInteraction")("MWMpsRelayOptimisticSends").__setRef(
        "MAWMessageSendReporter",
      ),
      s = new Map();
    function u(e) {
      var t;
      if (e == null) return null;
      var n = ((t = s.get(e)) != null ? t : 0) + 1;
      return (s.set(e, n), n);
    }
    function c(e) {
      if (e != null) {
        var t = s.get(e);
        if (t == null || t <= 1) {
          s.delete(e);
          return;
        }
        s.set(e, t - 1);
      }
    }
    async function d(e, t, n, a, i, l) {
      var s = n.qplEventType,
        d = n.qplInstanceKey,
        p = u(l);
      try {
        (r("QPLUserFlow").addPoint(s, "send_to_worker_start", {
          instanceKey: d,
        }),
          e != null &&
            r("QPLUserFlow").addAnnotations(
              s,
              {
                bool: {
                  is_group_thread:
                    o("WAJids").validateGroupJid(e.chatJid) != null,
                },
              },
              { instanceKey: d },
            ),
          p != null &&
            r("QPLUserFlow").addAnnotations(
              s,
              { int: { in_flight_attachment_type_send_count: p } },
              { instanceKey: d },
            ));
        var _ = await t;
        if (_ == null) return;
        if (_.success)
          (_.value != null
            ? o(
                "MAWReportSendMessageSuccessResult",
              ).reportSendMessageSuccessResultFn(_.value, i)
            : r("QPLUserFlow").addPoint(s, "no-op", { instanceKey: d }),
            r("QPLUserFlow").endSuccess(s, { instanceKey: d }));
        else {
          var f,
            g,
            h,
            y = _.error.isRetriable === !0;
          (r("MWLogSendToSentFailedError")(
            { qplEventType: s, qplInstanceKey: d },
            _.error.type,
            void 0,
            _.error.errorCode,
            _.error.applicationErrorCode,
          ),
            r("QPLUserFlow").endFailure(s, _.error.type, {
              annotations: {
                bool: {
                  isRetriable: (f = _.error.isRetriable) != null ? f : !1,
                  workerTerminatedPermanently: o(
                    "MAWSetupWorkerAuxStateForLogging",
                  ).WorkerLifeCycleState.workerTerminatedPermanently,
                },
                int: { errorCode: (g = _.error.errorCode) != null ? g : 0 },
                string: { details: (h = _.error.details) != null ? h : "" },
                string_array: {
                  worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging")
                    .WorkerLifeCycleState.restartMessageTypes,
                  worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging")
                    .WorkerLifeCycleState.restartReasons,
                },
              },
              instanceKey: d,
            }),
            m(e, y, a));
        }
      } catch (t) {
        var C = r("getErrorSafe")(t);
        if (
          (r("MWLogSendToSentFailedError")(
            { qplEventType: s, qplInstanceKey: d },
            "runtime-failure",
            C,
          ),
          r("QPLUserFlow").endFailure(s, "runtime-failure", {
            annotations: {
              bool: {
                workerTerminatedPermanently: o(
                  "MAWSetupWorkerAuxStateForLogging",
                ).WorkerLifeCycleState.workerTerminatedPermanently,
              },
              string: {
                errorDescription: o(
                  "getSafeQplErrorMessage",
                ).getSafeQPLErrorMessage(C),
              },
              string_array: {
                worker_restart_msgs: o("MAWSetupWorkerAuxStateForLogging")
                  .WorkerLifeCycleState.restartMessageTypes,
                worker_restart_reasons: o("MAWSetupWorkerAuxStateForLogging")
                  .WorkerLifeCycleState.restartReasons,
              },
            },
            instanceKey: d,
          }),
          m(e, !1, a, C),
          r("FBLogger")("messenger_web")
            .catching(C)
            .mustfix("MAWMessageSendReporter"),
          typeof C == "object")
        ) {
          var b = String(C == null ? void 0 : C.message),
            v = String(C == null ? void 0 : C.messageParams),
            S = String(C == null ? void 0 : C.stack);
          r("FBLogger")("messenger_web").mustfix(
            "Failed to send, e: %s. error params: %s. call stack: %s",
            b,
            v,
            S,
          );
        }
      } finally {
        c(l);
      }
    }
    function m(t, n, a, i) {
      if (t != null) {
        var l = t.chatJid,
          s = t.externalId;
        (o(
          "WmiMessengerOffMsysGating.entrypointutils",
        ).isOffMsysRelayEnabled() &&
          r("promiseDone")(
            e.load().then(function (e) {
              return e.handleOptimisticTextFailed(l, s);
            }),
          ),
          r("promiseDone")(
            o("MAWMarkMessageSendAsFailedLSDB").markMessageSendAsFailed(
              s,
              l,
              o("getSafeQplErrorMessage").getSafeQPLErrorMessage(i),
              a,
              n,
            ),
          ));
      }
    }
    l.MAWMessageSendReporter = d;
  },
  98,
);
