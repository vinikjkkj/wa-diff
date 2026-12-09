__d(
  "WAWebPathfinderMessageSent",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebMsgType",
    "WAWebNullFunc",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderDeferredEmitter",
    "WAWebPathfinderMessageSentFields",
    "WAWebPathfinderScreenName",
    "getErrorSafe",
    "ifRequireable",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("justknobx")._("1608"),
      d = r("JSResourceForInteraction")(
        "WAWebPathfinderMessageSentEmitter",
      ).__setRef("WAWebPathfinderMessageSent"),
      m = o("WAWebPathfinderDeferredEmitter").createPathfinderDeferredEmitter(
        d,
        function (e, t) {
          e.emitPathfinderMessageSent(t);
        },
        "pathfinder-message-sent-load-failed",
      ),
      p = 100,
      _ = o("WAWebPathfinderDeferredEmitter").createPathfinderDeferredEmitter(
        d,
        function (e, t) {
          e.emitPathfinderMessageSent(t);
        },
        "pathfinder-scheduled-message-sent-load-failed",
        p,
      ),
      f = { isCounted: C, takeSendMethod: I, isHiddenPayment: R, emit: m };
    function g(e, t) {
      y(e, t, f);
    }
    function h(t) {
      try {
        var n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        if (S(n)) return;
        _(
          babelHelpers.extends({}, t, {
            hasQuotedMessage: c ? t.hasQuotedMessage : null,
            sendMethod: void 0,
            capturedAt: b(
              n,
              o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken(),
            ),
            hiddenPayment: !1,
          }),
        );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] scheduled message_sent not recorded",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("pathfinder-message-sent-record-failed");
      }
    }
    function y(e, t, n) {
      try {
        var a = n.takeSendMethod(e.id);
        if (!n.isCounted(e)) return;
        var i = o("WAWebPathfinderScreenName").getCurrentScreenName();
        if (S(i)) return;
        var l = {
          type: e.type,
          subtype: e.subtype,
          chatKind: o("WAWebPathfinderMessageSentFields").getChatKind(e),
          pairedMediaType: e.pairedMediaType,
          associationType: e.associationType,
          mediaType: o(
            "WAWebPathfinderMessageSentFields",
          ).getPathfinderMessageSentMediaType(e),
          hasQuotedMessage: c
            ? o("WAWebPathfinderMessageSentFields").getHasQuotedMessage(e)
            : null,
          sendMethod: a,
          capturedAt: b(i, t),
          hiddenPayment: n.isHiddenPayment(e),
        };
        n.emit(l);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] message_sent not recorded",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("pathfinder-message-sent-record-failed");
      }
    }
    function C(e) {
      return (
        (e.local === !0 || e.type === o("WAWebMsgType").MSG_TYPE.ALBUM) &&
        e.isScheduledMsg !== !0 &&
        o("WAWebPathfinderMessageSentFields").isUserSend(e)
      );
    }
    function b(e, t) {
      return {
        timestampMs: Date.now(),
        screenName: e,
        unifiedSessionId: v(),
        heldBackSurface: null,
        accountToken: t,
      };
    }
    function v() {
      try {
        var e = r("ifRequireable")(
          "WAWebUnifiedSession",
          function (e) {
            var t = e.UnifiedSessionManager;
            return t.getSessionId();
          },
          o("WAWebNullFunc").returnNull,
        );
        return e !== "" ? e : null;
      } catch (e) {
        return null;
      }
    }
    function S(e) {
      try {
        return (
          r("ifRequireable")(
            "WAWebPathfinderHeldBackSurface",
            function (t) {
              var n = t.isHeldBackEvent;
              return n({ screenName: e });
            },
            o("WAWebBoolFunc").returnFalse,
          ) ||
          r("ifRequireable")(
            "WAWebPathfinderHeldBackScreen",
            function (t) {
              var n = t.claimedLeavingVerdict;
              return n(e) != null;
            },
            o("WAWebBoolFunc").returnFalse,
          )
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] held-back verdict unreadable",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pathfinder-message-sent-held-back-unreadable"),
          !0
        );
      }
    }
    function R(e) {
      try {
        return r("ifRequireable")(
          "WAWebSilentPaymentMsg",
          function (t) {
            var n = t.isSilentPaymentMsg;
            return n(e);
          },
          o("WAWebBoolFunc").returnFalse,
        );
      } catch (e) {
        return !1;
      }
    }
    var L = 100,
      E = new Map();
    function k(e, t) {
      if (t != null && (E.set(e.toString(), t), E.size > L)) {
        var n = E.keys().next().value;
        n != null && E.delete(n);
      }
    }
    function I(e) {
      var t = e.toString(),
        n = E.get(t);
      return (E.delete(t), n);
    }
    ((l.recordPathfinderMessageSentAfterCommit = g),
      (l.recordPathfinderScheduledMessageSentOnPost = h),
      (l.labelPathfinderSendMethod = k));
  },
  98,
);
