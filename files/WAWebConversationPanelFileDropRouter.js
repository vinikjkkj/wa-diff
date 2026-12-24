__d(
  "WAWebConversationPanelFileDropRouter",
  [
    "WALogger",
    "WAWebFileDropRecipientLatch",
    "WAWebFileDropShownChat",
    "cr:37959",
    "getErrorSafe",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = null,
      m = "idle",
      p = !1,
      _ = !1,
      f = !1;
    function g(e, t) {
      var n = t.canCompose,
        r = t.chat,
        a = t.hasComposer,
        i = t.legacyOnDragEnter,
        l = t.mountFileDropTarget,
        s = t.threadId;
      if (
        !n ||
        !a ||
        r.id.isBot() ||
        !o("WAWebFileDropRecipientLatch").isExternalFileDrag(
          e.dataTransfer,
          t.panel,
        ) ||
        !R() ||
        !b("dragging") ||
        !v()
      ) {
        i(e);
        return;
      }
      var u = o("WAWebFileDropRecipientLatch").decideFileDropForPanelChat(
        r.id,
        s,
      );
      if (u == null) {
        i(e);
        return;
      }
      (e.preventDefault(), l(u));
    }
    function h(e) {
      var t, n;
      return (t =
        (n = d) == null
          ? void 0
          : n.renderConversationPanelFileDropTarget(e)) != null
        ? t
        : null;
    }
    function y(e) {
      var t = e.canTakeFiles,
        n = e.dataTransfer,
        r = e.panel;
      (t && C(), o("WAWebFileDropRecipientLatch").noteDragStartedInPanel(r, n));
    }
    function C() {
      m === "idle" && L() && b("none");
    }
    function b(t) {
      if (m !== "idle") return m === "started";
      try {
        return (
          o("WAWebFileDropShownChat").trackShownChat(),
          o("WAWebFileDropRecipientLatch").startFileDropLatchAndDrawerFreeze(t),
          (m = "started"),
          !0
        );
      } catch (t) {
        return (
          (m = "failed"),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[conversation-panel-file-drop] could not start the drag latch and drawer freeze",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("conversation-file-drop-watch-start-failed"),
          !1
        );
      }
    }
    function v() {
      if (d != null) return !0;
      try {
        return ((d = n("cr:37959")), d != null);
      } catch (e) {
        return (
          f ||
            ((f = !0),
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[conversation-panel-file-drop] the file drop code did not load",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("conversation-file-drop-load-failed")),
          !1
        );
      }
    }
    function S() {
      try {
        return r("justknobx")._("291");
      } catch (e) {
        return (
          _ ||
            ((_ = !0),
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[conversation-panel-file-drop] kill switch read failed, treating it as on",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("conversation-file-drop-kill-switch-read-failed")),
          !0
        );
      }
    }
    function R() {
      try {
        return r("gkx")("30680") === !0;
      } catch (e) {
        return (E(), !1);
      }
    }
    function L() {
      try {
        return r("gkx")("1976") === !0;
      } catch (e) {
        return (E(), !1);
      }
    }
    function E() {
      p ||
        ((p = !0),
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[conversation-panel-file-drop] gate read failed, treating it as off",
              ])),
          )
          .sendLogs("conversation-file-drop-gate-read-failed"));
    }
    ((l.routeConversationPanelDragEnter = g),
      (l.renderFileDropTarget = h),
      (l.noteConversationPanelDragStart = y),
      (l.prepareConversationFileDrop = C),
      (l.isConversationFileDropKillSwitchOn = S));
  },
  98,
);
