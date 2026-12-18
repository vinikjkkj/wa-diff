__d(
  "WAWebBotInteractionQPLLifecycle",
  [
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
        (_.set(t, a),
          o("WAWebBotInteractionQPLUploads").rememberCollectionRequestKey({
            collectionKey: e.collectionKey,
            expectedMediaCount: e.expectedMediaCount,
            requestKey: t,
          }),
          H(t, a));
      }
    }
    function g(e) {
      return _.has(e);
    }
    function h(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = F({ collectionKey: t, uploadRequestKey: n });
      if (r != null) {
        var a = o("WAWebBotInteractionQPLUploads").claimUploadStart(
          r.interaction.uploads,
          r.uploadRequestKey,
        );
        a == null ||
          H(r.requestKey, r.interaction) == null ||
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
        r = F({ collectionKey: t, uploadRequestKey: n });
      r == null ||
        !o("WAWebBotInteractionQPLUploads").claimUploadEnd(
          r.interaction.uploads,
          r.uploadRequestKey,
        ) ||
        H(r.requestKey, r.interaction) == null ||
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
        o = F({ collectionKey: t, uploadRequestKey: r });
      if (o != null) {
        var a = o.interaction.requestAcked;
        (a && o.requestKey === r) ||
          (x(o.requestKey, { failReason: n, outcome: "send_failure" }),
          a || p.delete(o.requestKey));
      }
    }
    function b(e) {
      var t = e.collectionKey,
        n = e.failReason,
        r = e.uploadRequestKey;
      x(A({ collectionKey: t, uploadRequestKey: r }), {
        failReason: n,
        outcome: "upload_failure",
      });
    }
    function v(e) {
      var t = e.cancelReason,
        n = e.collectionKey,
        r = e.uploadRequestKey;
      $(A({ collectionKey: n, uploadRequestKey: r }), { cancelReason: t });
    }
    function S(e) {
      var t = _.get(e);
      t == null ||
        t.requestSent ||
        ((t.requestSent = !0),
        H(e, t) != null &&
          t.flow.addPoint("REQUEST_PREPARED", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function R(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r,
        i = _.get(e);
      i == null ||
        i.requestAcked ||
        ((i.requestAcked = a),
        H(e, i) != null &&
          i.flow.addPoint("REQUEST_RECV", void 0, {
            timestamp: o(
              "WAWebBotInteractionQPLClock",
            ).getBotInteractionEventTimestamp(),
          }));
    }
    function L(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp;
      if (e != null) {
        var o = _.get(e);
        o != null && ((o.progressReceived = !0), H(e, o, { timestamp: r }));
      }
    }
    function E(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.phase,
        o = n.timestamp;
      if (e != null) {
        var a = _.get(e);
        if (a != null) {
          var i = !a.responseReceived;
          a.responseReceived = !0;
          var l = H(e, a, { responsePhase: r, timestamp: o });
          l == null ||
            !i ||
            (r != null &&
              B(a, r) &&
              a.flow.addPointLocal("FIRST_RESPONSE", void 0, { timestamp: l }));
        }
      }
    }
    function k(e, t) {
      var n = t.getAnnotations,
        r = t.phase,
        a = t.timestamp;
      if ((E(e, { phase: r, timestamp: a }), !(e == null || r == null))) {
        var i = _.get(e);
        if (i != null) {
          var l = o("WAWebBotInteractionQPLResponsePhases").claimResponsePoint(
            i.responsePhases,
            r,
          );
          l != null &&
            (i.flow.addPointLocal(l.pointName, n(l.point), {
              timestamp: j({ interaction: i, timestamp: a }),
            }),
            O(i, l.point, r),
            o(
              "WAWebBotInteractionQPLResponsePhases",
            ).maybeRecordTerminalResponsePhase(i.responsePhases, r));
        }
      }
    }
    function I(e, t) {
      var n = t.responsePhase;
      if (!(e == null || n == null)) {
        var r = _.get(e);
        if (
          r != null &&
          !G({
            eventTimestamp: j({ interaction: r }),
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
            a.isTerminal && W(e));
        }
      }
    }
    function T(e, t) {
      var n = t.stage,
        r = e == null ? null : _.get(e);
      if (
        !(
          e == null ||
          r == null ||
          r.jarvisLoad !== (n === "start" ? "not_started" : "started")
        )
      ) {
        var o = j({ interaction: r });
        G({
          eventTimestamp: o,
          hasArrivalTime: !1,
          interaction: r,
          requestKey: e,
        }) ||
          ((r.jarvisLoad = n === "start" ? "started" : "settled"),
          r.flow.addPointLocal("jarvis_load_" + n, void 0, { timestamp: o }));
      }
    }
    function D(e, t) {
      var n = t.getAnnotations,
        r = t.isVisible,
        a = t.reason,
        i = t.responsePhase,
        l = t.timestamp;
      if ((E(e, { phase: i, timestamp: l }), !(e == null || i == null))) {
        var s = _.get(e);
        if (s != null) {
          var u = j({ interaction: s, timestamp: l }),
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
                ? U(e, {
                    failReason: a,
                    outcome: "response_without_render",
                    timestamp: l,
                  })
                : q(e, { timestamp: l })));
        }
      }
    }
    function x(e, t) {
      var n = t.failReason,
        r = t.outcome,
        o = t.timestamp;
      U(e, { failReason: n, outcome: r, timestamp: o });
    }
    function $(e, t) {
      var n = t.cancelReason,
        r = X(e);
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
    function P(e) {
      M(function (t) {
        $(t, { cancelReason: e });
      });
    }
    function N() {
      M(w);
    }
    function M(e) {
      for (var t of _.keys()) e(t);
    }
    function w(e) {
      var t = X(e);
      t != null &&
        t.flow.endCancel(630, void 0, { timestamp: j({ interaction: t }) });
    }
    function A(e) {
      var t = e.collectionKey,
        n = e.uploadRequestKey,
        r = F({ collectionKey: t, uploadRequestKey: n });
      return r != null &&
        o("WAWebBotInteractionQPLUploads").canFailUpload(
          r.interaction.uploads,
          n,
        )
        ? r.requestKey
        : null;
    }
    function F(e) {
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
    function O(e, t, n) {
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
    function B(e, t) {
      return e.progressReceived
        ? t === o("WAWebBotTypes").BotMsgEditType.INNER
        : o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(t);
    }
    function W(e) {
      var t = Y(e);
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
    function q(e, t) {
      var n = t.timestamp,
        r = Y(e);
      r != null &&
        r.flow.endSuccess(
          { string: { outcome: "received_not_visible" } },
          { timestamp: j({ interaction: r, timestamp: n }) },
        );
    }
    function U(t, n) {
      var r = n.failReason,
        o = n.outcome,
        a = n.timestamp,
        i = X(t, { timestamp: a });
      i != null &&
        (i.flow.addAnnotations({ string: { outcome: o } }),
        i.flow.endFailWithError(e[o], r, void 0, {
          timestamp: j({ interaction: i, timestamp: a }),
        }));
    }
    function V(e, t, n) {
      var r = n.timestamp;
      if (_.get(e) === t) {
        var o = Y(e);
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
    function H(e, t, n) {
      var r,
        a = n === void 0 ? {} : n,
        i = a.responsePhase,
        l = a.timestamp,
        s = o("WAWebBotInteractionQPLClock").captureBotInteractionEventTime()
          .timestamp,
        u = j({ interaction: t, now: s, timestamp: l });
      if (
        G({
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
      var m = c + K({ interaction: t, responsePhase: i });
      return (
        (t.timeoutDeadline = m),
        (t.isDeadlineFromArrival = l != null),
        (t.timeoutId = self.setTimeout(
          function () {
            V(e, t, { timestamp: m });
          },
          Math.max(0, m + d - s),
        )),
        u
      );
    }
    function G(e) {
      var t = e.eventTimestamp,
        n = e.hasArrivalTime,
        r = e.interaction,
        o = e.requestKey,
        a = r.timeoutDeadline;
      return a == null || t < a + z({ hasArrivalTime: n, interaction: r })
        ? !1
        : (V(o, r, { timestamp: a }), !0);
    }
    function z(e) {
      var t = e.hasArrivalTime,
        n = e.interaction;
      return t || !n.isDeadlineFromArrival ? 0 : d;
    }
    function j(e) {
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
    function K(e) {
      var t = e.interaction,
        n = e.responsePhase;
      return o("WAWebBotInteractionQPLUploads").hasPendingUploads(t.uploads)
        ? s
        : Q({ interaction: t, responsePhase: n })
          ? c
          : u;
    }
    function Q(e) {
      var t = e.interaction,
        n = e.responsePhase;
      return (
        t.responsePhases.terminalResponsePhase != null ||
        (n != null &&
          o("WAWebBotInteractionQPLResponsePhases").isTerminalResponsePhase(n))
      );
    }
    function X(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.timestamp,
        o = e == null ? null : _.get(e);
      return e == null ||
        o == null ||
        G({
          eventTimestamp: j({ interaction: o, timestamp: r }),
          hasArrivalTime: r != null,
          interaction: o,
          requestKey: e,
        })
        ? null
        : Y(e);
    }
    function Y(e) {
      if (e == null) return null;
      var t = _.get(e);
      return t == null
        ? null
        : (_.delete(e),
          o("WAWebBotInteractionQPLEvents").markBotInteractionRequestEnded(e),
          J(e),
          o("WAWebBotInteractionQPLUploads").clearCollectionRequestKey({
            collectionKey: t.collectionKey,
            requestKey: e,
          }),
          t.timeoutId != null && self.clearTimeout(t.timeoutId),
          t);
    }
    function J(e) {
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
      (l.markBotInteractionQplResponseReceived = E),
      (l.markBotInteractionQplResponsePoint = k),
      (l.markBotInteractionQplRenderEnd = I),
      (l.markBotInteractionQplJarvisLoadPoint = T),
      (l.markBotInteractionQplRenderUnavailable = D),
      (l.failBotInteractionQpl = x),
      (l.cancelBotInteractionQpl = $),
      (l.cancelAllBotInteractionQplLifecycles = P),
      (l.cancelBotInteractionQplsForHiddenPage = N));
  },
  98,
);
