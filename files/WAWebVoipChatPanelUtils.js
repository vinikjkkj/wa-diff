__d(
  "WAWebVoipChatPanelUtils",
  [
    "WAWebVoipActionRequestOpenChat",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipUiManager",
    "WAWebVoipWindowConstants",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 300;
    function s(e) {
      (u(e),
        o("WAWebVoipUiManager").closeVoipUiPopoutWindow({ callEnded: !1 }));
    }
    function u(e) {
      o("WAWebVoipPopoutWindowState").bringMainWindowForward(e);
    }
    function c(e, t, n) {
      (s(e), o("WAWebVoipActionRequestOpenChat").requestOpenChat(t, n));
    }
    function d(e) {
      p(e, o("WAWebVoipWindowConstants").getChatPanelWindowWidth);
    }
    function m(e) {
      var t = e.isPopoutCompactOverlay,
        n = e.minWindowWidth,
        r = e.popoutWindowContext;
      !r.isContextInPopoutWindow ||
        r.isDocPip ||
        t ||
        r.windowEl === window ||
        p(r.windowEl, function (e, t, r) {
          return o("WAWebVoipWindowConstants").getSidebarWindowWidth(
            e,
            t,
            r,
            n,
          );
        });
    }
    function p(e, t) {
      if (e != null)
        try {
          var n = t(e.outerWidth, e.innerWidth, e.screen.availWidth);
          if (n <= e.outerWidth) return;
          e.resizeTo(n, e.outerHeight);
        } catch (e) {}
    }
    function _(e, t) {
      var n = e.innerWidth,
        r = e.outerWidth;
      try {
        var a = o("WAWebVoipWindowConstants").getChatPanelExtendSize(
            e.outerWidth,
            e.innerWidth,
            e.screen.availWidth,
          ),
          i = a.panelWidth,
          l = a.windowWidth;
        return l <= e.outerWidth
          ? null
          : y(e, l, function () {
              return t(i, f(e.innerWidth - n, r / Math.max(n, 1), r, l));
            });
      } catch (e) {
        return null;
      }
    }
    function f(e, t, n, r) {
      var o = Math.max(0, Math.min(r - n, Math.round(e * t)));
      return {
        outerWidthBefore: n,
        requestedWidth: r,
        screenWidth: o,
        windowWidth: n + o,
      };
    }
    function g(e, t, n, r) {
      try {
        var a = h(e, t, n);
        return a <= 0
          ? null
          : y(
              e,
              Math.max(
                o("WAWebVoipWindowConstants").MIN_WINDOW_WIDTH,
                e.outerWidth - a,
              ),
              r,
            );
      } catch (e) {
        return null;
      }
    }
    function h(e, t, n) {
      var r = e.innerWidth,
        o = e.outerWidth;
      return Math.abs(o - t.requestedWidth) <= 1
        ? t.requestedWidth - t.outerWidthBefore
        : Math.abs(o - t.windowWidth) <= 1
          ? t.screenWidth
          : Math.min(t.screenWidth, Math.round((n * o) / Math.max(r, 1)));
    }
    function y(t, n, r) {
      t.resizeTo(n, t.outerHeight);
      var o = !1,
        a = function () {
          ((o = !0),
            window.clearTimeout(s),
            t.removeEventListener("resize", l));
        },
        i = function () {
          o || (a(), r());
        },
        l = function () {
          t.requestAnimationFrame(i);
        },
        s = window.setTimeout(i, e);
      return (t.addEventListener("resize", l), a);
    }
    ((l.returnCallToMainWindow = s),
      (l.focusMainWindow = u),
      (l.returnCallAndOpenChat = c),
      (l.widenPopoutForChatPanel = d),
      (l.widenPopoutForSidebar = m),
      (l.extendPopoutForChatPanel = _),
      (l.retractPopoutForChatPanel = g));
  },
  98,
);
