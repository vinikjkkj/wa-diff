__d(
  "WAWebBotInteractionQPLLifecycle",
  [
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotInteractionQPLClock",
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
      u = 512,
      c = new Set(),
      d = new Map();
    function m(e) {
      var t = e.requestKey;
      if (!(d.has(t) || c.has(t))) {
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
          latestActivityTimestamp: null,
          progressReceived: !1,
          responsePhases: o(
            "WAWebBotInteractionQPLResponsePhases",
          ).createBotInteractionQplResponsePhases(),
          responseReceived: !1,
          requestAcked: !1,
          requestSent: !1,
          timeoutDeadline: null,
          timeoutId: null,
          uploads: o(
            "WAWebBotInteractionQPLUploads",
          ).createBotInteractionQplUploads(e.expectedMediaCount),
        };
        (d.set(t, a),
          o("WAWebBotInteractionQPLUploads").rememberCollectionRequestKey({
            collectionKey: e.collectionKey,
            expectedMediaCount: e.expectedMediaCount,
            requestKey: t,
          }),
          A(t, a));
      }
    }
    function p(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = D({ collectionKey: t, uploadRequestKey: n });
      if (r != null) {
        var a = o("WAWebBotInteractionQPLUploads").claimUploadStart(
          r.interaction.uploads,
          r.uploadRequestKey,
        );
        a == null ||
          !A(r.requestKey, r.interaction) ||
          (a.isFirstUpload &&
            r.interaction.flow.addPoint("MEDIA_UPLOAD_START", void 0, {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }));
      }
    }
    function _(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = D({ collectionKey: t, uploadRequestKey: n });
      r == null ||
        !o("WAWebBotInteractionQPLUploads").claimUploadEnd(
          r.interaction.uploads,
          r.uploadRequestKey,
        ) ||
        !A(r.requestKey, r.interaction) ||
        r.interaction.flow.addPoint("MEDIA_UPLOAD_END", void 0, {
          timestamp: o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
        });
    }
    function f(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.requestKey,
        o = D({ collectionKey: t, uploadRequestKey: r });
      if (o != null) {
        var a = o.interaction.requestAcked;
        (a && o.requestKey === r) ||
          (E(o.requestKey, { failReason: n, outcome: "send_failure" }),
          a || c.delete(o.requestKey));
      }
    }
    function g(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.uploadRequestKey;
      E(T({ collectionKey: t, uploadRequestKey: r }), {
        failReason: n,
        outcome: "upload_failure",
      });
    }
    function h(e) {
      var t = e.cancelReason,
        n = e.collectionKey,
        r = e.uploadRequestKey;
      k(T({ collectionKey: n, uploadRequestKey: r }), { cancelReason: t });
    }
    function y(e) {
      var t = d.get(e);
      t == null ||
        t.requestSent ||
        ((t.requestSent = !0),
        A(e, t) &&
          t.flow.addPoint("REQUEST_PREPARED", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function C(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r,
        i = d.get(e);
      i == null ||
        i.requestAcked ||
        ((i.requestAcked = a),
        A(e, i) &&
          i.flow.addPoint("REQUEST_RECV", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function b(e) {
      if (e != null) {
        var t = d.get(e);
        t != null && (A(e, t), (t.progressReceived = !0));
      }
    }
    function v(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.phase;
      if (e != null) {
        var a = d.get(e);
        a != null &&
          (!A(e, a) ||
            a.responseReceived ||
            ((a.responseReceived = !0),
            r != null &&
              $(a, r) &&
              a.flow.addPointLocal("FIRST_RESPONSE", void 0, {
                timestamp: o(
                  "WAWebBotInteractionQPLClock",
                ).getBotInteractionEventTimestamp(),
              })));
      }
    }
    function S(e, t) {
      var n = t.getAnnotations,
        r = t.phase;
      if ((v(e, { phase: r }), !(e == null || r == null))) {
        var a = d.get(e);
        if (a != null) {
          var i = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
            a.responsePhases,
            r,
          );
          i != null &&
            (a.flow.addPointLocal(i.pointName, n(i.point), {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }),
            x(a, i.point, r),
            o(
              "WAWebBotInteractionQPLResponsePhases",
            ).maybeRecordTerminalResponsePhase(a.responsePhases, r));
        }
      }
    }
    function R(e, t) {
      var n = t.responsePhase;
      if (!(e == null || n == null)) {
        var r = d.get(e);
        if (r != null && !F({ interaction: r, requestKey: e })) {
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
            a.isTerminal && P(e));
        }
      }
    }
    function L(e, t) {
      var n = t.getAnnotations,
        r = t.isVisible,
        a = t.reason,
        i = t.responsePhase;
      if ((v(e, { phase: i }), !(e == null || i == null))) {
        var l = d.get(e);
        if (l != null) {
          var s = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
            l.responsePhases,
            i,
          );
          (s != null &&
            l.flow.addPointLocal(s.pointName, n(s.point), {
              timestamp: o(
                "WAWebBotInteractionQPLClock",
              ).getBotInteractionEventTimestamp(),
            }),
            o("WAWebBotInteractionQPLResponsePhases").isTerminalResponsePhase(
              i,
            ) &&
              ((l.responsePhases.terminalResponsePhase = i),
              l.flow.addPointLocal(
                o(
                  "WAWebBotInteractionQPLResponsePhases",
                ).getRenderUnavailablePointName(i),
                { string: { reason: a } },
                {
                  timestamp: o(
                    "WAWebBotInteractionQPLClock",
                  ).getBotInteractionEventTimestamp(),
                },
              ),
              r
                ? M(e, { failReason: a, outcome: "response_without_render" })
                : N(e)));
        }
      }
    }
    function E(e, t) {
      var n = t.failReason,
        r = t.outcome;
      M(e, { failReason: n, outcome: r });
    }
    function k(e, t) {
      var n = t.cancelReason,
        r = B(e);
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
    function I(e) {
      for (var t of d.keys()) k(t, { cancelReason: e });
    }
    function T(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = D({ collectionKey: t, uploadRequestKey: n });
      return r != null &&
        o("WAWebBotInteractionQPLUploads").canFailUpload(
          r.interaction.uploads,
          n,
        )
        ? r.requestKey
        : null;
    }
    function D(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r =
          d.has(n) || t == null
            ? n
            : o("WAWebBotInteractionQPLUploads").getCollectionRequestKey(t);
      if (r == null) return null;
      var a = d.get(r);
      return a == null
        ? null
        : { interaction: a, requestKey: r, uploadRequestKey: n };
    }
    function x(e, t, n) {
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
    function $(e, t) {
      return e.progressReceived
        ? t === o("WAWebBotTypes").BotMsgEditType.INNER
        : o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(t);
    }
    function P(e) {
      var t = W(e);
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
    function N(e) {
      var t = W(e);
      t == null ||
        t.flow.endSuccess(
          { string: { outcome: "received_not_visible" } },
          {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          },
        );
    }
    function M(t, n) {
      var r = n.failReason,
        a = n.outcome,
        i = B(t);
      i != null &&
        (i.flow.addAnnotations({ string: { outcome: a } }),
        i.flow.endFailWithError(e[a], r, void 0, {
          timestamp: o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp(),
        }));
    }
    function w(e, t, n) {
      var r = n.timestamp;
      if (d.get(e) === t) {
        var o = W(e);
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
    function A(e, t) {
      var n, r;
      if (F({ interaction: t, requestKey: e })) return !1;
      t.timeoutId != null && self.clearTimeout(t.timeoutId);
      var a = o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
          .timestamp,
        i =
          (n = o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp()) != null
            ? n
            : a,
        l = Math.max((r = t.latestActivityTimestamp) != null ? r : -1 / 0, i);
      t.latestActivityTimestamp = l;
      var s = l + O(t);
      return (
        (t.timeoutDeadline = s),
        (t.timeoutId = self.setTimeout(
          function () {
            w(e, t, { timestamp: s });
          },
          Math.max(0, s - a),
        )),
        !0
      );
    }
    function F(e) {
      var t,
        n = e.interaction,
        r = e.requestKey,
        a = n.timeoutDeadline,
        i =
          (t = o(
            "WAWebBotInteractionQPLClock",
          ).getBotInteractionEventTimestamp()) != null
            ? t
            : o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
                .timestamp;
      return a == null || i < a ? !1 : (w(r, n, { timestamp: a }), !0);
    }
    function O(e) {
      return o("WAWebBotInteractionQPLUploads").hasPendingUploads(e.uploads)
        ? s
        : o("WAWebBotGenTypingIndicatorMsg").getBotTypingIndicatorTimeout();
    }
    function B(e) {
      var t = e == null ? null : d.get(e);
      return e == null || t == null || F({ interaction: t, requestKey: e })
        ? null
        : W(e);
    }
    function W(e) {
      if (e == null) return null;
      var t = d.get(e);
      return t == null
        ? null
        : (d.delete(e),
          q(e),
          o("WAWebBotInteractionQPLUploads").clearCollectionRequestKey({
            collectionKey: t.collectionKey,
            requestKey: e,
          }),
          t.timeoutId != null && self.clearTimeout(t.timeoutId),
          t);
    }
    function q(e) {
      if (c.size >= u) {
        var t = c.values().next().value;
        t != null && c.delete(t);
      }
      c.add(e);
    }
    ((l.maybeStartBotInteractionQplLifecycle = m),
      (l.markBotInteractionQplUploadStart = p),
      (l.markBotInteractionQplUploadEnd = _),
      (l.failBotInteractionQplRequest = f),
      (l.failBotInteractionQplUpload = g),
      (l.cancelBotInteractionQplUpload = h),
      (l.markBotInteractionQplRequestSent = y),
      (l.markBotInteractionQplRequestAck = C),
      (l.markBotInteractionQplProgressReceived = b),
      (l.markBotInteractionQplResponseReceived = v),
      (l.markBotInteractionQplResponsePoint = S),
      (l.markBotInteractionQplRenderEnd = R),
      (l.markBotInteractionQplRenderUnavailable = L),
      (l.failBotInteractionQpl = E),
      (l.cancelBotInteractionQpl = k),
      (l.cancelAllBotInteractionQplLifecycles = I));
  },
  98,
);
