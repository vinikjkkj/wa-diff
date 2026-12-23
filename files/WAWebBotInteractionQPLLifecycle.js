__d(
  "WAWebBotInteractionQPLLifecycle",
  [
    "WAWebBotInteractionQPLClock",
    "WAWebBotInteractionQPLEvents",
    "WAWebBotInteractionQPLRequestAck",
    "WAWebBotInteractionQPLResponsePhases",
    "WAWebBotInteractionQPLUploads",
    "WAWebQplFlow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        parse_failure: "RESPONSE_PARSE_FAILED",
        render_failure: "RESPONSE_RENDER_FAILED",
        response_without_render: "RESPONSE_WITHOUT_RENDER",
        send_failure: "SEND_FAILED",
        upload_failure: "MEDIA_UPLOAD_FAILED",
      },
      s = 600 * 1e3,
      u = 300 * 1e3,
      c = 3e4,
      d = 5e3,
      m = 512,
      p = new Set(),
      _ = new Map();
    function f(e) {
      var t = e.requestKey;
      if (!_.has(t)) {
        if (p.has(t)) {
          o("WAWebBotInteractionQPLEvents").markBotInteractionRequestEnded(t);
          return;
        }
        var n = o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
          r = o("WAWebQplFlow").startQplFlow(e.event, {
            annotations: e.annotations,
            timestamp: n,
          });
        r.addPoint("REQUEST_SENT", void 0, { timestamp: n });
        var a = {
          collectionKey: e.collectionKey,
          flow: r,
          isDeadlineFromArrival: !1,
          jarvisLoad: "not_started",
          latestActivityTimestamp: null,
          responsePhases: o(
            "WAWebBotInteractionQPLResponsePhases",
          ).createBotInteractionQplResponsePhases(),
          responseReceived: !1,
          requestAcked: !1,
          requestSent: !1,
          startTimestamp:
            n != null
              ? n
              : o(
                  "WAWebBotInteractionQPLClock",
                ).captureBotInteractionEventTime().timestamp,
          timeoutDeadline: null,
          timeoutId: null,
          uploads: o(
            "WAWebBotInteractionQPLUploads",
          ).createBotInteractionQplUploads(e.expectedMediaCount),
        };
        (_.set(t, a),
          o("WAWebBotInteractionQPLUploads").rememberCollectionRequestKey({
            collectionKey: e.collectionKey,
            expectedMediaCount: e.expectedMediaCount,
            requestKey: t,
          }),
          z(t, a));
      }
    }
    function g(e) {
      return _.has(e);
    }
    function h(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = O({ collectionKey: t, uploadRequestKey: n });
      if (r != null) {
        var a = o("WAWebBotInteractionQPLUploads").claimUploadStart(
          r.interaction.uploads,
          r.uploadRequestKey,
        );
        a == null ||
          z(r.requestKey, r.interaction) == null ||
          (a.isFirstUpload &&
            r.interaction.flow.addPoint("MEDIA_UPLOAD_START", void 0, {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }));
      }
    }
    function y(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = O({ collectionKey: t, uploadRequestKey: n });
      r == null ||
        !o("WAWebBotInteractionQPLUploads").claimUploadEnd(
          r.interaction.uploads,
          r.uploadRequestKey,
        ) ||
        z(r.requestKey, r.interaction) == null ||
        r.interaction.flow.addPoint("MEDIA_UPLOAD_END", void 0, {
          timestamp: o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
        });
    }
    function C(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.requestKey,
        o = O({ collectionKey: t, uploadRequestKey: r });
      if (o != null) {
        var a = o.interaction.requestAcked;
        (a && o.requestKey === r) ||
          ($(o.requestKey, { failReason: n, outcome: "send_failure" }),
          a || p.delete(o.requestKey));
      }
    }
    function b(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.uploadRequestKey;
      $(F({ collectionKey: t, uploadRequestKey: r }), {
        failReason: n,
        outcome: "upload_failure",
      });
    }
    function v(e) {
      var t = e.cancelReason,
        n = e.collectionKey,
        r = e.uploadRequestKey;
      P(F({ collectionKey: n, uploadRequestKey: r }), { cancelReason: t });
    }
    function S(e) {
      var t = _.get(e);
      t == null ||
        t.requestSent ||
        ((t.requestSent = !0),
        z(e, t) != null &&
          t.flow.addPoint("REQUEST_PREPARED", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function R(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.errorCode,
        a = n.isAccepted,
        i = a === void 0 ? !0 : a,
        l = _.get(e);
      l == null ||
        l.requestAcked ||
        ((l.requestAcked = i),
        z(e, l) != null &&
          (l.flow.addPoint("REQUEST_RECV", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }),
          l.flow.addAnnotations(
            o(
              "WAWebBotInteractionQPLRequestAck",
            ).getBotInteractionRequestAckAnnotations({
              errorCode: r,
              isAccepted: i,
            }),
          )));
    }
    function L(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isRenderReported,
        o = r === void 0 ? !1 : r,
        a = n.timestamp,
        i = e == null ? null : _.get(e);
      if (!(e == null || i == null)) {
        var l = z(e, i, { timestamp: a });
        q(i, {
          eventTimestamp: l,
          hasArrivalTime: a != null,
          isRenderReported: o,
        });
      }
    }
    function E(e) {
      var t = e == null ? null : _.get(e);
      if (!(e == null || t == null) && z(e, t) != null) {
        var n = o(
          "WAWebBotInteractionQPLResponsePhases",
        ).claimFirstProgressRenderEndPointName(t.responsePhases);
        n != null &&
          t.flow.addPointLocal(n, void 0, { timestamp: Q({ interaction: t }) });
      }
    }
    function k(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.phase,
        a = n.timestamp;
      if (e != null) {
        var i = _.get(e);
        if (i != null) {
          var l = !i.responseReceived;
          i.responseReceived = !0;
          var s = z(e, i, { responsePhase: r, timestamp: a });
          s == null ||
            !l ||
            (r != null &&
              o(
                "WAWebBotInteractionQPLResponsePhases",
              ).isStreamingResponsePhase(r) &&
              i.flow.addPointLocal("FIRST_RESPONSE", void 0, { timestamp: s }));
        }
      }
    }
    function I(e, t) {
      var n = t.editProcessing,
        r = t.getAnnotations,
        a = t.phase,
        i = t.timestamp;
      if ((k(e, { phase: a, timestamp: i }), !(e == null || a == null))) {
        var l = _.get(e);
        if (l != null) {
          var s = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
            l.responsePhases,
            a,
          );
          s != null &&
            (l.flow.addPointLocal(s.pointName, r(s.point), {
              timestamp: Q({ interaction: l, timestamp: i }),
            }),
            B(l, {
              arrivalTimestamp: i,
              editProcessing: n,
              phase: a,
              responsePointName: s.pointName,
            }),
            W(l, s.point, a),
            o(
              "WAWebBotInteractionQPLResponsePhases",
            ).maybeRecordTerminalResponsePhase(l.responsePhases, a));
        }
      }
    }
    function T(e, t) {
      var n = t.responsePhase;
      if (!(e == null || n == null)) {
        var r = _.get(e);
        if (
          r != null &&
          !j({
            eventTimestamp: Q({ interaction: r }),
            hasArrivalTime: !1,
            interaction: r,
            requestKey: e,
          })
        ) {
          var a = o("WAWebBotInteractionQPLResponsePhases").claimRenderEnd(
            r.responsePhases,
            n,
          );
          a != null &&
            (r.flow.addPointLocal(a.pointName, void 0, {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }),
            a.isTerminal && U(e));
        }
      }
    }
    function D(e, t) {
      var n = t.stage,
        r = e == null ? null : _.get(e);
      if (
        !(
          e == null ||
          r == null ||
          r.jarvisLoad !== (n === "start" ? "not_started" : "started")
        )
      ) {
        var o = Q({ interaction: r });
        j({
          eventTimestamp: o,
          hasArrivalTime: !1,
          interaction: r,
          requestKey: e,
        }) ||
          ((r.jarvisLoad = n === "start" ? "started" : "settled"),
          r.flow.addPointLocal("jarvis_load_" + n, void 0, { timestamp: o }));
      }
    }
    function x(e, t) {
      var n = t.getAnnotations,
        r = t.isVisible,
        a = t.reason,
        i = t.responsePhase,
        l = t.timestamp;
      if ((k(e, { phase: i, timestamp: l }), !(e == null || i == null))) {
        var s = _.get(e);
        if (s != null) {
          var u = Q({ interaction: s, timestamp: l }),
            c = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
              s.responsePhases,
              i,
            );
          (c != null &&
            s.flow.addPointLocal(c.pointName, n(c.point), { timestamp: u }),
            o("WAWebBotInteractionQPLResponsePhases").isTerminalResponsePhase(
              i,
            ) &&
              ((s.responsePhases.terminalResponsePhase = i),
              s.flow.addPointLocal(
                o(
                  "WAWebBotInteractionQPLResponsePhases",
                ).getRenderUnavailablePointName(i),
                { string: { reason: a } },
                { timestamp: u },
              ),
              r
                ? H(e, {
                    failReason: a,
                    outcome: "response_without_render",
                    timestamp: l,
                  })
                : V(e, { timestamp: l })));
        }
      }
    }
    function $(e, t) {
      var n = t.failReason,
        r = t.outcome,
        o = t.timestamp;
      H(e, { failReason: n, outcome: r, timestamp: o });
    }
    function P(e, t) {
      var n = t.cancelReason,
        r = J(e);
      r == null ||
        r.flow.endCancel(
          void 0,
          { string: { cancel_reason: n, outcome: "cancel" } },
          {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          },
        );
    }
    function N(e) {
      w(function (t) {
        P(t, { cancelReason: e });
      });
    }
    function M() {
      w(A);
    }
    function w(e) {
      for (var t of _.keys()) e(t);
    }
    function A(e) {
      var t = J(e);
      t != null &&
        t.flow.endCancel(630, void 0, { timestamp: Q({ interaction: t }) });
    }
    function F(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = O({ collectionKey: t, uploadRequestKey: n });
      return r != null &&
        o("WAWebBotInteractionQPLUploads").canFailUpload(
          r.interaction.uploads,
          n,
        )
        ? r.requestKey
        : null;
    }
    function O(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r =
          _.has(n) || t == null
            ? n
            : o("WAWebBotInteractionQPLUploads").getCollectionRequestKey(t);
      if (r == null) return null;
      var a = _.get(r);
      return a == null
        ? null
        : { interaction: a, requestKey: r, uploadRequestKey: n };
    }
    function B(e, t) {
      var n = t.arrivalTimestamp,
        r = t.editProcessing,
        a = t.phase,
        i = t.responsePointName;
      if (
        !(
          n == null ||
          r == null ||
          !o("WAWebBotInteractionQPLResponsePhases").isTerminalResponsePhase(a)
        )
      ) {
        var l = [
          ["EDIT_READY", r.editReadyTimestamp],
          ["APPLY_BEGAN", r.applyBeganTimestamp],
          ["MODEL_UPDATED", r.modelUpdatedTimestamp],
        ];
        for (var s of l) {
          var u = s[0],
            c = s[1];
          c != null &&
            e.flow.addPointLocal(i + "_" + u, void 0, {
              timestamp: Q({ interaction: e, timestamp: c }),
            });
        }
      }
    }
    function W(e, t, n) {
      var r = o(
        "WAWebBotInteractionQPLResponsePhases",
      ).claimRenderStartPointName(e.responsePhases, t, n);
      r != null &&
        e.flow.addPointLocal(r, void 0, {
          timestamp: o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
        });
    }
    function q(e, t) {
      var n = t.eventTimestamp,
        r = t.hasArrivalTime,
        a = t.isRenderReported;
      if (!(!r || n == null || e.responseReceived)) {
        var i = o(
          "WAWebBotInteractionQPLResponsePhases",
        ).claimFirstProgressPointNames(e.responsePhases, {
          isRenderReported: a,
        });
        i != null &&
          (e.flow.addPointLocal(i.responsePointName, void 0, { timestamp: n }),
          i.renderStartPointName != null &&
            e.flow.addPointLocal(i.renderStartPointName, void 0, {
              timestamp: Q({ interaction: e }),
            }));
      }
    }
    function U(e) {
      var t = Z(e);
      t == null ||
        t.flow.endSuccess(
          { string: { outcome: "rendered_success" } },
          {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          },
        );
    }
    function V(e, t) {
      var n = t.timestamp,
        r = Z(e);
      r != null &&
        r.flow.endSuccess(
          { string: { outcome: "received_not_visible" } },
          { timestamp: Q({ interaction: r, timestamp: n }) },
        );
    }
    function H(t, n) {
      var r = n.failReason,
        o = n.outcome,
        a = n.timestamp,
        i = J(t, { timestamp: a });
      i != null &&
        (i.flow.addAnnotations({ string: { outcome: o } }),
        i.flow.endFailWithError(e[o], r, void 0, {
          timestamp: Q({ interaction: i, timestamp: a }),
        }));
    }
    function G(e, t, n) {
      var r = n.timestamp;
      if (_.get(e) === t) {
        var o = Z(e);
        o != null &&
          (o.flow.addPoint(
            o.responsePhases.terminalResponsePhase == null
              ? "RESPONSE_TIMEOUT"
              : "RENDERING_TIMEOUT",
            void 0,
            { timestamp: r },
          ),
          o.flow.endTimeout(
            { string: { outcome: "timeout" } },
            { timestamp: r },
          ));
      }
    }
    function z(e, t, n) {
      var r,
        a = n === void 0 ? {} : n,
        i = a.responsePhase,
        l = a.timestamp,
        s = o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
          .timestamp,
        u = Q({ interaction: t, now: s, timestamp: l });
      if (
        j({
          eventTimestamp: u,
          hasArrivalTime: l != null,
          interaction: t,
          requestKey: e,
        })
      )
        return null;
      t.timeoutId != null && self.clearTimeout(t.timeoutId);
      var c = Math.max((r = t.latestActivityTimestamp) != null ? r : -1 / 0, u);
      t.latestActivityTimestamp = c;
      var m = c + X({ interaction: t, responsePhase: i });
      return (
        (t.timeoutDeadline = m),
        (t.isDeadlineFromArrival = l != null),
        (t.timeoutId = self.setTimeout(
          function () {
            G(e, t, { timestamp: m });
          },
          Math.max(0, m + d - s),
        )),
        u
      );
    }
    function j(e) {
      var t = e.eventTimestamp,
        n = e.hasArrivalTime,
        r = e.interaction,
        o = e.requestKey,
        a = r.timeoutDeadline;
      return a == null || t < a + K({ hasArrivalTime: n, interaction: r })
        ? !1
        : (G(o, r, { timestamp: a }), !0);
    }
    function K(e) {
      var t = e.hasArrivalTime,
        n = e.interaction;
      return t || !n.isDeadlineFromArrival ? 0 : d;
    }
    function Q(e) {
      var t,
        n = e.interaction,
        r = e.now,
        a =
          r === void 0
            ? o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
                .timestamp
            : r,
        i = e.timestamp,
        l =
          (t = o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp()) != null
            ? t
            : a;
      return i == null ? l : Math.min(Math.max(i, n.startTimestamp), l);
    }
    function X(e) {
      var t = e.interaction,
        n = e.responsePhase;
      return o("WAWebBotInteractionQPLUploads").hasPendingUploads(t.uploads)
        ? s
        : Y({ interaction: t, responsePhase: n })
          ? c
          : u;
    }
    function Y(e) {
      var t = e.interaction,
        n = e.responsePhase;
      return (
        t.responsePhases.terminalResponsePhase != null ||
        (n != null &&
          o("WAWebBotInteractionQPLResponsePhases").isTerminalResponsePhase(n))
      );
    }
    function J(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp,
        o = e == null ? null : _.get(e);
      return e == null ||
        o == null ||
        j({
          eventTimestamp: Q({ interaction: o, timestamp: r }),
          hasArrivalTime: r != null,
          interaction: o,
          requestKey: e,
        })
        ? null
        : Z(e);
    }
    function Z(e) {
      if (e == null) return null;
      var t = _.get(e);
      return t == null
        ? null
        : (_.delete(e),
          o("WAWebBotInteractionQPLEvents").markBotInteractionRequestEnded(e),
          ee(e),
          o("WAWebBotInteractionQPLUploads").clearCollectionRequestKey({
            collectionKey: t.collectionKey,
            requestKey: e,
          }),
          t.timeoutId != null && self.clearTimeout(t.timeoutId),
          t);
    }
    function ee(e) {
      if (p.size >= m) {
        var t = p.values().next().value;
        t != null && p.delete(t);
      }
      p.add(e);
    }
    ((l.maybeStartBotInteractionQplLifecycle = f),
      (l.hasBotInteractionQplLifecycle = g),
      (l.markBotInteractionQplUploadStart = h),
      (l.markBotInteractionQplUploadEnd = y),
      (l.failBotInteractionQplRequest = C),
      (l.failBotInteractionQplUpload = b),
      (l.cancelBotInteractionQplUpload = v),
      (l.markBotInteractionQplRequestSent = S),
      (l.markBotInteractionQplRequestAck = R),
      (l.markBotInteractionQplProgressReceived = L),
      (l.markBotInteractionQplProgressRenderEnd = E),
      (l.markBotInteractionQplResponseReceived = k),
      (l.markBotInteractionQplResponsePoint = I),
      (l.markBotInteractionQplRenderEnd = T),
      (l.markBotInteractionQplJarvisLoadPoint = D),
      (l.markBotInteractionQplRenderUnavailable = x),
      (l.failBotInteractionQpl = $),
      (l.cancelBotInteractionQpl = P),
      (l.cancelAllBotInteractionQplLifecycles = N),
      (l.cancelBotInteractionQplsForHiddenPage = M));
  },
  98,
);
