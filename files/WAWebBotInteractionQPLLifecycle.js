__d(
  "WAWebBotInteractionQPLLifecycle",
  [
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotInteractionQPLClock",
    "WAWebBotInteractionQPLEvents",
    "WAWebBotInteractionQPLResponsePhases",
    "WAWebBotInteractionQPLUploads",
    "WAWebBotTypes",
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
      u = 5e3,
      c = 512,
      d = new Set(),
      m = new Map();
    function p(e) {
      var t = e.requestKey;
      if (!m.has(t)) {
        if (d.has(t)) {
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
          progressReceived: !1,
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
        (m.set(t, a),
          o("WAWebBotInteractionQPLUploads").rememberCollectionRequestKey({
            collectionKey: e.collectionKey,
            expectedMediaCount: e.expectedMediaCount,
            requestKey: t,
          }),
          B(t, a));
      }
    }
    function _(e) {
      return m.has(e);
    }
    function f(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = P({ collectionKey: t, uploadRequestKey: n });
      if (r != null) {
        var a = o("WAWebBotInteractionQPLUploads").claimUploadStart(
          r.interaction.uploads,
          r.uploadRequestKey,
        );
        a == null ||
          B(r.requestKey, r.interaction) == null ||
          (a.isFirstUpload &&
            r.interaction.flow.addPoint("MEDIA_UPLOAD_START", void 0, {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }));
      }
    }
    function g(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = P({ collectionKey: t, uploadRequestKey: n });
      r == null ||
        !o("WAWebBotInteractionQPLUploads").claimUploadEnd(
          r.interaction.uploads,
          r.uploadRequestKey,
        ) ||
        B(r.requestKey, r.interaction) == null ||
        r.interaction.flow.addPoint("MEDIA_UPLOAD_END", void 0, {
          timestamp: o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
        });
    }
    function h(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.requestKey,
        o = P({ collectionKey: t, uploadRequestKey: r });
      if (o != null) {
        var a = o.interaction.requestAcked;
        (a && o.requestKey === r) ||
          (T(o.requestKey, { failReason: n, outcome: "send_failure" }),
          a || d.delete(o.requestKey));
      }
    }
    function y(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.uploadRequestKey;
      T($({ collectionKey: t, uploadRequestKey: r }), {
        failReason: n,
        outcome: "upload_failure",
      });
    }
    function C(e) {
      var t = e.cancelReason,
        n = e.collectionKey,
        r = e.uploadRequestKey;
      D($({ collectionKey: n, uploadRequestKey: r }), { cancelReason: t });
    }
    function b(e) {
      var t = m.get(e);
      t == null ||
        t.requestSent ||
        ((t.requestSent = !0),
        B(e, t) != null &&
          t.flow.addPoint("REQUEST_PREPARED", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function v(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r,
        i = m.get(e);
      i == null ||
        i.requestAcked ||
        ((i.requestAcked = a),
        B(e, i) != null &&
          i.flow.addPoint("REQUEST_RECV", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function S(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp;
      if (e != null) {
        var o = m.get(e);
        o != null && (B(e, o, { timestamp: r }), (o.progressReceived = !0));
      }
    }
    function R(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.phase,
        o = n.timestamp;
      if (e != null) {
        var a = m.get(e);
        if (a != null) {
          var i = B(e, a, { timestamp: o });
          i == null ||
            a.responseReceived ||
            ((a.responseReceived = !0),
            r != null &&
              M(a, r) &&
              a.flow.addPointLocal("FIRST_RESPONSE", void 0, { timestamp: i }));
        }
      }
    }
    function L(e, t) {
      var n = t.getAnnotations,
        r = t.phase,
        a = t.timestamp;
      if ((R(e, { phase: r, timestamp: a }), !(e == null || r == null))) {
        var i = m.get(e);
        if (i != null) {
          var l = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
            i.responsePhases,
            r,
          );
          l != null &&
            (i.flow.addPointLocal(l.pointName, n(l.point), {
              timestamp: U({ interaction: i, timestamp: a }),
            }),
            N(i, l.point, r),
            o(
              "WAWebBotInteractionQPLResponsePhases",
            ).maybeRecordTerminalResponsePhase(i.responsePhases, r));
        }
      }
    }
    function E(e, t) {
      var n = t.responsePhase;
      if (!(e == null || n == null)) {
        var r = m.get(e);
        if (
          r != null &&
          !W({
            eventTimestamp: U({ interaction: r }),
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
            a.isTerminal && w(e));
        }
      }
    }
    function k(e, t) {
      var n = t.stage,
        r = e == null ? null : m.get(e);
      if (
        !(
          e == null ||
          r == null ||
          r.jarvisLoad !== (n === "start" ? "not_started" : "started")
        )
      ) {
        var o = U({ interaction: r });
        W({
          eventTimestamp: o,
          hasArrivalTime: !1,
          interaction: r,
          requestKey: e,
        }) ||
          ((r.jarvisLoad = n === "start" ? "started" : "settled"),
          r.flow.addPointLocal("jarvis_load_" + n, void 0, { timestamp: o }));
      }
    }
    function I(e, t) {
      var n = t.getAnnotations,
        r = t.isVisible,
        a = t.reason,
        i = t.responsePhase,
        l = t.timestamp;
      if ((R(e, { phase: i, timestamp: l }), !(e == null || i == null))) {
        var s = m.get(e);
        if (s != null) {
          var u = U({ interaction: s, timestamp: l }),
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
                ? F(e, {
                    failReason: a,
                    outcome: "response_without_render",
                    timestamp: l,
                  })
                : A(e, { timestamp: l })));
        }
      }
    }
    function T(e, t) {
      var n = t.failReason,
        r = t.outcome,
        o = t.timestamp;
      F(e, { failReason: n, outcome: r, timestamp: o });
    }
    function D(e, t) {
      var n = t.cancelReason,
        r = H(e);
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
    function x(e) {
      for (var t of m.keys()) D(t, { cancelReason: e });
    }
    function $(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = P({ collectionKey: t, uploadRequestKey: n });
      return r != null &&
        o("WAWebBotInteractionQPLUploads").canFailUpload(
          r.interaction.uploads,
          n,
        )
        ? r.requestKey
        : null;
    }
    function P(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r =
          m.has(n) || t == null
            ? n
            : o("WAWebBotInteractionQPLUploads").getCollectionRequestKey(t);
      if (r == null) return null;
      var a = m.get(r);
      return a == null
        ? null
        : { interaction: a, requestKey: r, uploadRequestKey: n };
    }
    function N(e, t, n) {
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
    function M(e, t) {
      return e.progressReceived
        ? t === o("WAWebBotTypes").BotMsgEditType.INNER
        : o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(t);
    }
    function w(e) {
      var t = G(e);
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
    function A(e, t) {
      var n = t.timestamp,
        r = G(e);
      r != null &&
        r.flow.endSuccess(
          { string: { outcome: "received_not_visible" } },
          { timestamp: U({ interaction: r, timestamp: n }) },
        );
    }
    function F(t, n) {
      var r = n.failReason,
        o = n.outcome,
        a = n.timestamp,
        i = H(t, { timestamp: a });
      i != null &&
        (i.flow.addAnnotations({ string: { outcome: o } }),
        i.flow.endFailWithError(e[o], r, void 0, {
          timestamp: U({ interaction: i, timestamp: a }),
        }));
    }
    function O(e, t, n) {
      var r = n.timestamp;
      if (m.get(e) === t) {
        var o = G(e);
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
    function B(e, t, n) {
      var r,
        a = n === void 0 ? {} : n,
        i = a.timestamp,
        l = o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
          .timestamp,
        s = U({ interaction: t, now: l, timestamp: i });
      if (
        W({
          eventTimestamp: s,
          hasArrivalTime: i != null,
          interaction: t,
          requestKey: e,
        })
      )
        return null;
      t.timeoutId != null && self.clearTimeout(t.timeoutId);
      var c = Math.max((r = t.latestActivityTimestamp) != null ? r : -1 / 0, s);
      t.latestActivityTimestamp = c;
      var d = c + V(t);
      return (
        (t.timeoutDeadline = d),
        (t.isDeadlineFromArrival = i != null),
        (t.timeoutId = self.setTimeout(
          function () {
            O(e, t, { timestamp: d });
          },
          Math.max(0, d + u - l),
        )),
        s
      );
    }
    function W(e) {
      var t = e.eventTimestamp,
        n = e.hasArrivalTime,
        r = e.interaction,
        o = e.requestKey,
        a = r.timeoutDeadline;
      return a == null || t < a + q({ hasArrivalTime: n, interaction: r })
        ? !1
        : (O(o, r, { timestamp: a }), !0);
    }
    function q(e) {
      var t = e.hasArrivalTime,
        n = e.interaction;
      return t || !n.isDeadlineFromArrival ? 0 : u;
    }
    function U(e) {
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
    function V(e) {
      return o("WAWebBotInteractionQPLUploads").hasPendingUploads(e.uploads)
        ? s
        : o("WAWebBotGenTypingIndicatorMsg").getBotTypingIndicatorTimeout();
    }
    function H(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp,
        o = e == null ? null : m.get(e);
      return e == null ||
        o == null ||
        W({
          eventTimestamp: U({ interaction: o, timestamp: r }),
          hasArrivalTime: r != null,
          interaction: o,
          requestKey: e,
        })
        ? null
        : G(e);
    }
    function G(e) {
      if (e == null) return null;
      var t = m.get(e);
      return t == null
        ? null
        : (m.delete(e),
          o("WAWebBotInteractionQPLEvents").markBotInteractionRequestEnded(e),
          z(e),
          o("WAWebBotInteractionQPLUploads").clearCollectionRequestKey({
            collectionKey: t.collectionKey,
            requestKey: e,
          }),
          t.timeoutId != null && self.clearTimeout(t.timeoutId),
          t);
    }
    function z(e) {
      if (d.size >= c) {
        var t = d.values().next().value;
        t != null && d.delete(t);
      }
      d.add(e);
    }
    ((l.maybeStartBotInteractionQplLifecycle = p),
      (l.hasBotInteractionQplLifecycle = _),
      (l.markBotInteractionQplUploadStart = f),
      (l.markBotInteractionQplUploadEnd = g),
      (l.failBotInteractionQplRequest = h),
      (l.failBotInteractionQplUpload = y),
      (l.cancelBotInteractionQplUpload = C),
      (l.markBotInteractionQplRequestSent = b),
      (l.markBotInteractionQplRequestAck = v),
      (l.markBotInteractionQplProgressReceived = S),
      (l.markBotInteractionQplResponseReceived = R),
      (l.markBotInteractionQplResponsePoint = L),
      (l.markBotInteractionQplRenderEnd = E),
      (l.markBotInteractionQplJarvisLoadPoint = k),
      (l.markBotInteractionQplRenderUnavailable = I),
      (l.failBotInteractionQpl = T),
      (l.cancelBotInteractionQpl = D),
      (l.cancelAllBotInteractionQplLifecycles = x));
  },
  98,
);
