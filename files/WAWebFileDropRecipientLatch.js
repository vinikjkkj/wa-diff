__d(
  "WAWebFileDropRecipientLatch",
  ["WAWebFileDropDrawerFreeze", "WAWebFileDropShownChat"],
  function (t, n, r, o, a, i, l) {
    var e = 600,
      s = !1,
      u = 0,
      c = "none",
      d = 0,
      m = !1,
      p = !1,
      _ = 0,
      f = null,
      g = null;
    function h(e) {
      s ||
        ((s = !0),
        (c = e),
        R(),
        o("WAWebFileDropDrawerFreeze").startDrawerFreeze());
    }
    function y(e) {
      return c !== "certain"
        ? "legacy"
        : m ||
            d !== u ||
            !e.equals(o("WAWebFileDropShownChat").getShownChatId())
          ? "discard"
          : o("WAWebFileDropShownChat").getShownThreadId() != null ||
              o("WAWebFileDropDrawerFreeze").isAnyMidDrawerOnScreen()
            ? "legacy"
            : "bind";
    }
    function C(e, t) {
      return e === "bind" && t != null ? "legacy" : e;
    }
    function b() {
      return _;
    }
    function v(e) {
      g = new WeakRef(e);
    }
    function S(e) {
      var t;
      return e != null && ((t = g) == null ? void 0 : t.deref()) === e;
    }
    function R() {
      (o("WAWebFileDropShownChat").onShownChatChange(L),
        window.addEventListener("dragenter", E, !0),
        window.addEventListener("dragover", I, !0),
        window.addEventListener("dragleave", k, !0),
        window.addEventListener("drop", x, !0),
        window.addEventListener("dragend", P, !0),
        window.addEventListener("mousemove", T, !0),
        window.addEventListener("blur", T));
    }
    function L(e) {
      var t = e.isOpenedByTheDrag;
      ((u += 1), c === "certain" && (t && !m ? (c = "uncertain") : (m = !0)));
    }
    function E() {
      if ((I(), c === "none")) ((c = "certain"), (d = u), (m = !1));
      else if (p) c = "uncertain";
      else return;
      ((p = !1), (_ += 1));
    }
    function k(t) {
      t.relatedTarget != null ||
        c === "none" ||
        (w(t)
          ? D()
          : f == null &&
            (f = self.setTimeout(function () {
              ((f = null), D());
            }, e)));
    }
    function I() {
      (M(), c === "possible" && (c = "uncertain"));
    }
    function T() {
      c === "possible" ? N() : D();
    }
    function D() {
      c !== "none" && (p = !0);
    }
    function x() {
      M();
      var e = _,
        t = g;
      self.setTimeout(function () {
        (_ === e && N(), $(t));
      }, 0);
    }
    function $(e) {
      g === e && (g = null);
    }
    function P() {
      ((g = null), N());
    }
    function N() {
      (M(), (c = "none"), (m = !1), (p = !1));
    }
    function M() {
      f != null && (self.clearTimeout(f), (f = null));
    }
    function w(e) {
      return (
        e.clientX <= 0 ||
        e.clientY <= 0 ||
        e.clientX >= window.innerWidth ||
        e.clientY >= window.innerHeight
      );
    }
    ((l.startFileDropLatchAndDrawerFreeze = h),
      (l.decideFileDropForPanelChat = y),
      (l.sendThreadPanelBindsToLegacyPath = C),
      (l.getCurrentDragNumber = b),
      (l.noteDragStartedInPanel = v),
      (l.didDragStartInPanel = S));
  },
  98,
);
