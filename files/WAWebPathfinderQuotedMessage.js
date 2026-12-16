__d(
  "WAWebPathfinderQuotedMessage",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebMsgGetters",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderDeferredEmitter",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderScreenName",
    "WAWebUnifiedSession",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = null,
      d = null;
    function m(t, n, a) {
      try {
        if (!r("justknobx")._("1608")) return;
        var i = t.composeQuotedMsg;
        if (i != null && i.id.equals(n.id)) return;
        var l = o("WAWebPathfinderScreenName").getCurrentScreenName();
        if (C(l)) return;
        h()({
          customEventType: i != null ? 24 : 23,
          entryPoint: a,
          quotedMessage: y(n),
          capturedAt: f(l),
        });
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] quoted message event not recorded (",
                ")",
              ])),
            b(t),
          )
          .sendLogs("pathfinder-quoted-message-record-failed");
      }
    }
    function p(e) {
      var t = e.isSameChat,
        n = e.outcome,
        r =
          n === "aborted" || n === "intercepted"
            ? null
            : n === "blocked"
              ? "failure_other"
              : n === "intercepted_same_chat"
                ? "success_same_chat"
                : n === "intercepted_different_chat"
                  ? "success_different_chat"
                  : n === "opened" && t
                    ? "success_same_chat"
                    : n === "opened"
                      ? "success_different_chat"
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              n,
                          );
                        })();
      r != null && _(r);
    }
    function _(e) {
      try {
        if (!r("justknobx")._("1608")) return;
        var t = o("WAWebPathfinderScreenName").getCurrentScreenName();
        if (C(t)) return;
        g()({ navigateResult: e, capturedAt: f(t) });
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] quoted message navigate result not recorded (",
                ")",
              ])),
            b(e),
          )
          .sendLogs("pathfinder-quoted-message-navigate-record-failed");
      }
    }
    function f(e) {
      return {
        timestampMs: Date.now(),
        screenName: e,
        unifiedSessionId: v(),
        heldBackSurface: null,
        accountToken: o(
          "WAWebPathfinderAccountToken",
        ).getPathfinderCaptureAccountToken(),
      };
    }
    function g() {
      return (
        d == null &&
          (d = o(
            "WAWebPathfinderDeferredEmitter",
          ).createPathfinderDeferredEmitter(
            r("JSResourceForInteraction")(
              "WAWebPathfinderQuotedMessageEmitter",
            ).__setRef("WAWebPathfinderQuotedMessage"),
            function (e, t) {
              e.emitPathfinderQuotedMessageNavigateResult(t);
            },
            "pathfinder-quoted-message-load-failed",
          )),
        d
      );
    }
    function h() {
      return (
        c == null &&
          (c = o(
            "WAWebPathfinderDeferredEmitter",
          ).createPathfinderDeferredEmitter(
            r("JSResourceForInteraction")(
              "WAWebPathfinderQuotedMessageEmitter",
            ).__setRef("WAWebPathfinderQuotedMessage"),
            function (e, t) {
              e.emitPathfinderQuotedMessage(t);
            },
            "pathfinder-quoted-message-load-failed",
          )),
        c
      );
    }
    function y(e) {
      var t, n;
      return {
        type: e.type,
        isFromTemplate: e.isFromTemplate === !0,
        isViewOnce: o("WAWebMsgGetters").getIsViewOnce(e),
        isGif: o("WAWebMsgGetters").getIsGif(e),
        isLive: o("WAWebMsgGetters").getIsLive(e),
        interactiveHeaderMediaType:
          (t = e.interactiveHeader) == null ? void 0 : t.mediaType,
        pollContentType: e.pollContentType,
        listType: (n = e.list) == null ? void 0 : n.listType,
      };
    }
    function C(e) {
      try {
        return (
          o("WAWebPathfinderHeldBackSurface").isHeldBackEvent({
            screenName: e,
          }) ||
          o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e) != null
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] held-back verdict unreadable (",
                  ")",
                ])),
              b(e),
            )
            .sendLogs("pathfinder-quoted-message-held-back-unreadable"),
          !0
        );
      }
    }
    function b(e) {
      return e instanceof Error ? e.name : typeof e;
    }
    function v() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    ((l.recordPathfinderQuotedMessageAdded = m),
      (l.recordPathfinderQuotedMessageOpenChatResult = p),
      (l.recordPathfinderQuotedMessageNavigateResult = _));
  },
  98,
);
