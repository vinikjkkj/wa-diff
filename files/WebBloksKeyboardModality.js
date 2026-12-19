__d(
  "WebBloksKeyboardModality",
  ["WebBloksReactEventHelpers", "WebBloksSSRUtils"],
  function (t, n, r, o, a, i, l) {
    var e = "data-wbloks-keyboard-modality",
      s = ["pointerdown", "mousedown", "touchstart"],
      u = { capture: !0, passive: !0 },
      c = 0;
    function d() {
      var t;
      (t = document.documentElement) == null || t.setAttribute(e, "");
    }
    function m() {
      var t;
      (t = document.documentElement) == null || t.removeAttribute(e);
    }
    function p(e) {
      e.metaKey ||
        e.ctrlKey ||
        (!o("WebBloksReactEventHelpers").isMac && e.altKey) ||
        d();
    }
    function _() {
      return (
        typeof window.matchMedia == "function" &&
        window.matchMedia("(pointer: coarse)").matches
      );
    }
    function f() {
      if (!o("WebBloksSSRUtils").canUseDOM) return function () {};
      (c === 0 &&
        (_() || d(),
        window.addEventListener("keydown", p, !0),
        s.forEach(function (e) {
          window.addEventListener(e, m, u);
        })),
        c++);
      var e = !1;
      return function () {
        e ||
          ((e = !0),
          c--,
          c === 0 &&
            (window.removeEventListener("keydown", p, !0),
            s.forEach(function (e) {
              window.removeEventListener(e, m, !0);
            }),
            m()));
      };
    }
    ((l.KEYBOARD_MODALITY_ATTRIBUTE = e),
      (l.installWebBloksKeyboardModalityTracker = f));
  },
  98,
);
