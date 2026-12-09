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
      u = null;
    function c(t, n, a) {
      try {
        if (!r("justknobx")._("1608")) return;
        var i = t.composeQuotedMsg;
        if (i != null && i.id.equals(n.id)) return;
        var l = o("WAWebPathfinderScreenName").getCurrentScreenName();
        if (p(l)) return;
        d()({
          customEventType: i != null ? 24 : 23,
          entryPoint: a,
          quotedMessage: m(n),
          capturedAt: {
            timestampMs: Date.now(),
            screenName: l,
            unifiedSessionId: f(),
            heldBackSurface: null,
            accountToken: o(
              "WAWebPathfinderAccountToken",
            ).getPathfinderCaptureAccountToken(),
          },
        });
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] quoted message event not recorded (",
                ")",
              ])),
            _(t),
          )
          .sendLogs("pathfinder-quoted-message-record-failed");
      }
    }
    function d() {
      return (
        u == null &&
          (u = o(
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
        u
      );
    }
    function m(e) {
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
    function p(e) {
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
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] held-back verdict unreadable (",
                  ")",
                ])),
              _(e),
            )
            .sendLogs("pathfinder-quoted-message-held-back-unreadable"),
          !0
        );
      }
    }
    function _(e) {
      return e instanceof Error ? e.name : typeof e;
    }
    function f() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    l.recordPathfinderQuotedMessageAdded = c;
  },
  98,
);
