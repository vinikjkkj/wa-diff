__d(
  "WAWebFileDropShownChat",
  [
    "WALogger",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebDragHoverChatSwitch",
    "WAWebGetConversationPanelKey",
    "WAWebGetMaybeActiveChat",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = !1,
      u = 0,
      c = null,
      d = null,
      m = null,
      p = new Set();
    function _() {
      s ||
        ((s = !0),
        o("WAWebCmd").Cmd.on("open_chat", function (e) {
          var t = e.chat,
            n = e.chatEntryPoint,
            r = e.isSuperseded,
            a = e.threadId;
          return C(
            t,
            a != null ? a : null,
            !0,
            n === o("WAWebChatEntryPoint").ChatEntryPoint.DragAndDrop &&
              o("WAWebDragHoverChatSwitch").isCurrentDragHoverOpen(r),
          );
        }),
        o("WAWebCmd").Cmd.on("close_chat", function (e) {
          e.id.equals(f()) && C(null, null, !1, !1);
        }),
        o("WAWebCmd").Cmd.on("close_active_chat", function () {
          return C(null, null, !1, !1);
        }));
    }
    function f() {
      var e;
      return u > 0
        ? c
        : (e = o("WAWebGetMaybeActiveChat").getMaybeActiveChat()) == null
          ? void 0
          : e.id;
    }
    function g() {
      return u > 0 ? d : null;
    }
    function h() {
      return u;
    }
    function y(e) {
      p.add(e);
    }
    function C(t, n, a, i) {
      var l,
        s = f(),
        _ = t != null ? r("WAWebGetConversationPanelKey")(t, n) : null;
      if (!(u > 0 && _ === m)) {
        var g = (l = t == null ? void 0 : t.id) != null ? l : null;
        ((u += 1), (c = g), (d = n), (m = _));
        var h = {
          departingChatId: s,
          nextChatId: g,
          isSwitch: a,
          isOpenedByTheDrag: i,
        };
        p.forEach(function (t) {
          try {
            t(h);
          } catch (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "File drop shown-chat listener failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("file-drop-shown-chat-listener-failed");
          }
        });
      }
    }
    ((l.trackShownChat = _),
      (l.getShownChatId = f),
      (l.getShownThreadId = g),
      (l.getShownChatChanges = h),
      (l.onShownChatChange = y));
  },
  98,
);
