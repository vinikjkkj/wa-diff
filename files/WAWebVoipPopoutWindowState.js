__d(
  "WAWebVoipPopoutWindowState",
  ["WALogger", "WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new (r("WAWebEventEmitter"))(),
      u = "wa-web-main";
    function c(t, n, r) {
      var a = d(t);
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] ",
              " permission prompt would open in the hidden main tab; focused it so the prompt is visible: ",
              "",
            ])),
          n,
          r,
          String(a),
        ),
        a
      );
    }
    function d(e) {
      if (e == null) return !1;
      try {
        var t = e.open("", u);
        return t == null
          ? !1
          : t !== window
            ? (t.location.href === "about:blank" && t.close(), !1)
            : (t.focus(), !0);
      } catch (e) {
        return !1;
      }
    }
    var m = !1,
      p = null,
      _ = !1,
      f = !1,
      g = !1,
      h = 0,
      y = new Set();
    function C() {
      return m;
    }
    function b(e) {
      m !== e &&
        ((m = e), s.trigger("callActiveInPopoutChanged", { isActive: e }));
    }
    function v() {
      return _;
    }
    function S(e) {
      _ !== e &&
        ((_ = e), s.trigger("popoutWindowOpeningChanged", { isOpening: e }));
    }
    function R() {
      return f;
    }
    function L(e) {
      f !== e &&
        ((f = e), s.trigger("autoPopoutPendingChanged", { isPending: e }));
    }
    function E() {
      return g;
    }
    function k() {
      g = !0;
    }
    function I() {
      g = !1;
    }
    function T() {
      return y.size > 0;
    }
    function D() {
      var e = h++;
      return (
        y.add(e),
        function () {
          y.delete(e);
        }
      );
    }
    function x() {
      y.clear();
    }
    function $() {
      if (p == null || !m) return !1;
      try {
        return !(p.document.hidden || p.innerWidth <= 0 || p.innerHeight <= 0);
      } catch (e) {
        return !1;
      }
    }
    function P() {
      return p;
    }
    function N(e) {
      p = e;
    }
    function M() {
      if (p == null) return !1;
      try {
        return !w(p);
      } catch (e) {
        return !1;
      }
    }
    function w(e) {
      return (
        e != null && typeof e == "object" && "closed" in e && e.closed === !0
      );
    }
    ((l.WAWebVoipUiPopoutWindowEventEmitter = s),
      (l.MAIN_WINDOW_NAME = u),
      (l.focusMainWindowForMediaPrompt = c),
      (l.bringMainWindowForward = d),
      (l.getIsCallActiveInPopoutWindow = C),
      (l.setIsCallActiveInPopoutWindow = b),
      (l.getIsPopoutWindowOpening = v),
      (l.setIsPopoutWindowOpening = S),
      (l.getIsAutoPopoutPending = R),
      (l.setIsAutoPopoutPending = L),
      (l.getIsPopoutUiReady = E),
      (l.markPopoutUiReady = k),
      (l.resetPopoutUiReady = I),
      (l.getIsCameraStreamReacquisitionInProgress = T),
      (l.beginCameraStreamReacquisition = D),
      (l.resetCameraStreamReacquisitions = x),
      (l.getIsPopoutWindowActiveAndVisible = $),
      (l.getPopoutWindow = P),
      (l.setPopoutWindow = N),
      (l.isPopoutWindowAlive = M),
      (l.isWindowClosed = w));
  },
  98,
);
