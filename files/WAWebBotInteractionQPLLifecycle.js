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
      u = 300 * 1e3,
      c = 5e3,
      d = 512,
      m = new Set(),
      p = new Map();
    function _(e) {
      var t = e.requestKey;
      if (!p.has(t)) {
        if (m.has(t)) {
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
        (p.set(t, a),
          o("WAWebBotInteractionQPLUploads").rememberCollectionRequestKey({
            collectionKey: e.collectionKey,
            expectedMediaCount: e.expectedMediaCount,
            requestKey: t,
          }),
          V(t, a));
      }
    }
    function f(e) {
      return p.has(e);
    }
    function g(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = A({ collectionKey: t, uploadRequestKey: n });
      if (r != null) {
        var a = o("WAWebBotInteractionQPLUploads").claimUploadStart(
          r.interaction.uploads,
          r.uploadRequestKey,
        );
        a == null ||
          V(r.requestKey, r.interaction) == null ||
          (a.isFirstUpload &&
            r.interaction.flow.addPoint("MEDIA_UPLOAD_START", void 0, {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }));
      }
    }
    function h(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = A({ collectionKey: t, uploadRequestKey: n });
      r == null ||
        !o("WAWebBotInteractionQPLUploads").claimUploadEnd(
          r.interaction.uploads,
          r.uploadRequestKey,
        ) ||
        V(r.requestKey, r.interaction) == null ||
        r.interaction.flow.addPoint("MEDIA_UPLOAD_END", void 0, {
          timestamp: o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
        });
    }
    function y(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.requestKey,
        o = A({ collectionKey: t, uploadRequestKey: r });
      if (o != null) {
        var a = o.interaction.requestAcked;
        (a && o.requestKey === r) ||
          (D(o.requestKey, { failReason: n, outcome: "send_failure" }),
          a || m.delete(o.requestKey));
      }
    }
    function C(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.uploadRequestKey;
      D(w({ collectionKey: t, uploadRequestKey: r }), {
        failReason: n,
        outcome: "upload_failure",
      });
    }
    function b(e) {
      var t = e.cancelReason,
        n = e.collectionKey,
        r = e.uploadRequestKey;
      x(w({ collectionKey: n, uploadRequestKey: r }), { cancelReason: t });
    }
    function v(e) {
      var t = p.get(e);
      t == null ||
        t.requestSent ||
        ((t.requestSent = !0),
        V(e, t) != null &&
          t.flow.addPoint("REQUEST_PREPARED", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function S(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r,
        i = p.get(e);
      i == null ||
        i.requestAcked ||
        ((i.requestAcked = a),
        V(e, i) != null &&
          i.flow.addPoint("REQUEST_RECV", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function R(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp;
      if (e != null) {
        var o = p.get(e);
        o != null && ((o.progressReceived = !0), V(e, o, { timestamp: r }));
      }
    }
    function L(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.phase,
        o = n.timestamp;
      if (e != null) {
        var a = p.get(e);
        if (a != null) {
          var i = !a.responseReceived;
          a.responseReceived = !0;
          var l = V(e, a, { timestamp: o });
          l == null ||
            !i ||
            (r != null &&
              O(a, r) &&
              a.flow.addPointLocal("FIRST_RESPONSE", void 0, { timestamp: l }));
        }
      }
    }
    function E(e, t) {
      var n = t.getAnnotations,
        r = t.phase,
        a = t.timestamp;
      if ((L(e, { phase: r, timestamp: a }), !(e == null || r == null))) {
        var i = p.get(e);
        if (i != null) {
          var l = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
            i.responsePhases,
            r,
          );
          l != null &&
            (i.flow.addPointLocal(l.pointName, n(l.point), {
              timestamp: z({ interaction: i, timestamp: a }),
            }),
            F(i, l.point, r),
            o(
              "WAWebBotInteractionQPLResponsePhases",
            ).maybeRecordTerminalResponsePhase(i.responsePhases, r));
        }
      }
    }
    function k(e, t) {
      var n = t.responsePhase;
      if (!(e == null || n == null)) {
        var r = p.get(e);
        if (
          r != null &&
          !H({
            eventTimestamp: z({ interaction: r }),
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
            a.isTerminal && B(e));
        }
      }
    }
    function I(e, t) {
      var n = t.stage,
        r = e == null ? null : p.get(e);
      if (
        !(
          e == null ||
          r == null ||
          r.jarvisLoad !== (n === "start" ? "not_started" : "started")
        )
      ) {
        var o = z({ interaction: r });
        H({
          eventTimestamp: o,
          hasArrivalTime: !1,
          interaction: r,
          requestKey: e,
        }) ||
          ((r.jarvisLoad = n === "start" ? "started" : "settled"),
          r.flow.addPointLocal("jarvis_load_" + n, void 0, { timestamp: o }));
      }
    }
    function T(e, t) {
      var n = t.getAnnotations,
        r = t.isVisible,
        a = t.reason,
        i = t.responsePhase,
        l = t.timestamp;
      if ((L(e, { phase: i, timestamp: l }), !(e == null || i == null))) {
        var s = p.get(e);
        if (s != null) {
          var u = z({ interaction: s, timestamp: l }),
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
                ? q(e, {
                    failReason: a,
                    outcome: "response_without_render",
                    timestamp: l,
                  })
                : W(e, { timestamp: l })));
        }
      }
    }
    function D(e, t) {
      var n = t.failReason,
        r = t.outcome,
        o = t.timestamp;
      q(e, { failReason: n, outcome: r, timestamp: o });
    }
    function x(e, t) {
      var n = t.cancelReason,
        r = Q(e);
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
    function $(e) {
      N(function (t) {
        x(t, { cancelReason: e });
      });
    }
    function P() {
      N(M);
    }
    function N(e) {
      for (var t of p.keys()) e(t);
    }
    function M(e) {
      var t = Q(e);
      t != null &&
        t.flow.endCancel(630, void 0, { timestamp: z({ interaction: t }) });
    }
    function w(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = A({ collectionKey: t, uploadRequestKey: n });
      return r != null &&
        o("WAWebBotInteractionQPLUploads").canFailUpload(
          r.interaction.uploads,
          n,
        )
        ? r.requestKey
        : null;
    }
    function A(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r =
          p.has(n) || t == null
            ? n
            : o("WAWebBotInteractionQPLUploads").getCollectionRequestKey(t);
      if (r == null) return null;
      var a = p.get(r);
      return a == null
        ? null
        : { interaction: a, requestKey: r, uploadRequestKey: n };
    }
    function F(e, t, n) {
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
    function O(e, t) {
      return e.progressReceived
        ? t === o("WAWebBotTypes").BotMsgEditType.INNER
        : o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(t);
    }
    function B(e) {
      var t = X(e);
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
    function W(e, t) {
      var n = t.timestamp,
        r = X(e);
      r != null &&
        r.flow.endSuccess(
          { string: { outcome: "received_not_visible" } },
          { timestamp: z({ interaction: r, timestamp: n }) },
        );
    }
    function q(t, n) {
      var r = n.failReason,
        o = n.outcome,
        a = n.timestamp,
        i = Q(t, { timestamp: a });
      i != null &&
        (i.flow.addAnnotations({ string: { outcome: o } }),
        i.flow.endFailWithError(e[o], r, void 0, {
          timestamp: z({ interaction: i, timestamp: a }),
        }));
    }
    function U(e, t, n) {
      var r = n.timestamp;
      if (p.get(e) === t) {
        var o = X(e);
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
    function V(e, t, n) {
      var r,
        a = n === void 0 ? {} : n,
        i = a.timestamp,
        l = o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
          .timestamp,
        s = z({ interaction: t, now: l, timestamp: i });
      if (
        H({
          eventTimestamp: s,
          hasArrivalTime: i != null,
          interaction: t,
          requestKey: e,
        })
      )
        return null;
      t.timeoutId != null && self.clearTimeout(t.timeoutId);
      var u = Math.max((r = t.latestActivityTimestamp) != null ? r : -1 / 0, s);
      t.latestActivityTimestamp = u;
      var d = u + j(t);
      return (
        (t.timeoutDeadline = d),
        (t.isDeadlineFromArrival = i != null),
        (t.timeoutId = self.setTimeout(
          function () {
            U(e, t, { timestamp: d });
          },
          Math.max(0, d + c - l),
        )),
        s
      );
    }
    function H(e) {
      var t = e.eventTimestamp,
        n = e.hasArrivalTime,
        r = e.interaction,
        o = e.requestKey,
        a = r.timeoutDeadline;
      return a == null || t < a + G({ hasArrivalTime: n, interaction: r })
        ? !1
        : (U(o, r, { timestamp: a }), !0);
    }
    function G(e) {
      var t = e.hasArrivalTime,
        n = e.interaction;
      return t || !n.isDeadlineFromArrival ? 0 : c;
    }
    function z(e) {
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
    function j(e) {
      return o("WAWebBotInteractionQPLUploads").hasPendingUploads(e.uploads)
        ? s
        : K(e)
          ? o("WAWebBotGenTypingIndicatorMsg").getBotTypingIndicatorTimeout()
          : u;
    }
    function K(e) {
      var t = e.progressReceived,
        n = e.responseReceived;
      return n || t;
    }
    function Q(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp,
        o = e == null ? null : p.get(e);
      return e == null ||
        o == null ||
        H({
          eventTimestamp: z({ interaction: o, timestamp: r }),
          hasArrivalTime: r != null,
          interaction: o,
          requestKey: e,
        })
        ? null
        : X(e);
    }
    function X(e) {
      if (e == null) return null;
      var t = p.get(e);
      return t == null
        ? null
        : (p.delete(e),
          o("WAWebBotInteractionQPLEvents").markBotInteractionRequestEnded(e),
          Y(e),
          o("WAWebBotInteractionQPLUploads").clearCollectionRequestKey({
            collectionKey: t.collectionKey,
            requestKey: e,
          }),
          t.timeoutId != null && self.clearTimeout(t.timeoutId),
          t);
    }
    function Y(e) {
      if (m.size >= d) {
        var t = m.values().next().value;
        t != null && m.delete(t);
      }
      m.add(e);
    }
    ((l.maybeStartBotInteractionQplLifecycle = _),
      (l.hasBotInteractionQplLifecycle = f),
      (l.markBotInteractionQplUploadStart = g),
      (l.markBotInteractionQplUploadEnd = h),
      (l.failBotInteractionQplRequest = y),
      (l.failBotInteractionQplUpload = C),
      (l.cancelBotInteractionQplUpload = b),
      (l.markBotInteractionQplRequestSent = v),
      (l.markBotInteractionQplRequestAck = S),
      (l.markBotInteractionQplProgressReceived = R),
      (l.markBotInteractionQplResponseReceived = L),
      (l.markBotInteractionQplResponsePoint = E),
      (l.markBotInteractionQplRenderEnd = k),
      (l.markBotInteractionQplJarvisLoadPoint = I),
      (l.markBotInteractionQplRenderUnavailable = T),
      (l.failBotInteractionQpl = D),
      (l.cancelBotInteractionQpl = x),
      (l.cancelAllBotInteractionQplLifecycles = $),
      (l.cancelBotInteractionQplsForHiddenPage = P));
  },
  98,
);
