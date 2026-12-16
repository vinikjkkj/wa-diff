__d(
  "WAWebConversationPanelFileDropRouter",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebDataTransfer",
    "WAWebFileDropShownChat",
    "WAWebForwardDrag",
    "getErrorSafe",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = r("JSResourceForInteraction")(
        "WAWebConversationPanelFileDropEntry",
      ).__setRef("WAWebConversationPanelFileDropRouter"),
      p = null,
      _ = null,
      f = "none",
      g = !1,
      h = !1,
      y = !1;
    function C(t, n) {
      var a = n.canCompose,
        i = n.chat,
        l = n.hasComposer,
        s = n.legacyOnDragEnter,
        u = n.mountFileDropTarget,
        c = n.threadId;
      if (
        !a ||
        !l ||
        i.id.isBot() ||
        t.dataTransfer == null ||
        !new (r("WAWebDataTransfer"))(t.dataTransfer).hasType("Files") ||
        o("WAWebForwardDrag").isForwardDrag(t.dataTransfer) ||
        !L()
      ) {
        s(t);
        return;
      }
      var d = p;
      if (d == null) {
        (T(),
          S(),
          y ||
            ((y = !0),
            o("WALogger")
              .LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[conversation-panel-file-drop] a file drag took the legacy path before the file drop code was ready",
                  ])),
              )
              .sendLogs("conversation-file-drop-not-ready")),
          s(t));
        return;
      }
      var m = d.decideConversationFileDrop(i.id, c);
      (m === "legacy" ? s(t) : t.preventDefault(), u(m));
    }
    function b(e) {
      var t, n;
      return (t =
        (n = p) == null
          ? void 0
          : n.renderConversationPanelFileDropTarget(e)) != null
        ? t
        : null;
    }
    function v() {
      _ == null && E() && ((f = "possible"), S());
    }
    function S() {
      return (
        _ == null &&
          (o("WAWebFileDropShownChat").trackShownChat(),
          I(!0),
          (_ = m.load().then(
            function (e) {
              I(!1);
              try {
                (e.startFileDropLatchAndDrawerFreeze(f), (p = e));
              } catch (e) {
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[conversation-panel-file-drop] could not start the drag latch and drawer freeze",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("conversation-file-drop-watch-start-failed");
              }
            },
            function (e) {
              (I(!1),
                (_ = null),
                o("WALogger")
                  .WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[conversation-panel-file-drop] the file drop code did not load",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("conversation-file-drop-load-failed"));
            },
          ))),
        _
      );
    }
    function R() {
      try {
        return r("justknobx")._("291");
      } catch (e) {
        return (
          h ||
            ((h = !0),
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[conversation-panel-file-drop] kill switch read failed, treating it as on",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("conversation-file-drop-kill-switch-read-failed")),
          !0
        );
      }
    }
    function L() {
      try {
        return r("gkx")("30680") === !0;
      } catch (e) {
        return (k(), !1);
      }
    }
    function E() {
      try {
        return r("gkx")("1976") === !0;
      } catch (e) {
        return (k(), !1);
      }
    }
    function k() {
      g ||
        ((g = !0),
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[conversation-panel-file-drop] gate read failed, treating it as off",
              ])),
          )
          .sendLogs("conversation-file-drop-gate-read-failed"));
    }
    function I(e) {
      var t = e
        ? window.addEventListener.bind(window)
        : window.removeEventListener.bind(window);
      (t("dragenter", T, !0),
        t("dragover", T, !0),
        t("drop", D, !0),
        t("dragend", D, !0),
        t("mousemove", x, !0),
        t("blur", x));
    }
    function T() {
      f = "uncertain";
    }
    function D() {
      f = "none";
    }
    function x() {
      f === "possible" && D();
    }
    ((l.routeConversationPanelDragEnter = C),
      (l.renderFileDropTarget = b),
      (l.preloadConversationFileDrop = v),
      (l.loadConversationFileDrop = S),
      (l.isConversationFileDropKillSwitchOn = R));
  },
  98,
);
