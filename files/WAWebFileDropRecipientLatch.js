__d(
  "WAWebFileDropRecipientLatch",
  [
    "WAWebDataTransfer",
    "WAWebDragHoverChatSwitch",
    "WAWebFileDropDrawerResource",
    "WAWebFileDropShownChat",
    "WAWebForwardDrag",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 600,
      s = "application/x-whatsapp-panel-drag",
      u = !1,
      c = "none",
      d = !1,
      m = !1,
      p = !1,
      _ = 0,
      f = null,
      g = null,
      h = null,
      y = !1;
    function C(e) {
      u ||
        ((u = !0),
        (c = e),
        I(),
        o("WAWebFileDropDrawerResource").preloadFileDropDrawer());
    }
    function b(e, t) {
      return c === "none" ||
        m ||
        !e.equals(o("WAWebFileDropShownChat").getShownChatId()) ||
        !S(t)
        ? (f != null || (f = "claimed"), "discard")
        : o("WAWebFileDropDrawerResource").isFileDropDrawerOnScreen()
          ? (f != null || (f = "claimed"), "drawerOpen")
          : v();
    }
    function v() {
      return (
        f === "claimed" &&
          (o("WAWebFileDropDrawerResource").preloadFileDropDrawer(),
          (f = "overlay")),
        f != null ||
          (f = o("WAWebFileDropDrawerResource").prepareFileDropDrawerForDrag()
            ? "overlay"
            : "legacy"),
        f === "legacy"
          ? null
          : o("WAWebFileDropDrawerResource").isFileDropDrawerUnavailable()
            ? "drawerUnavailable"
            : "bind"
      );
    }
    function S(e) {
      if (o("WAWebFileDropShownChat").getShownChatChanges() === 0) return !0;
      var t = o("WAWebFileDropShownChat").getShownThreadId();
      return t == null ? e == null : t.equals(e);
    }
    function R() {
      return _;
    }
    function L(e, t) {
      u &&
        ((h = new WeakRef(e)),
        t != null && !E(t) && (t.setData == null || t.setData(s, "1")),
        (y = t != null && E(t)));
    }
    function E(e) {
      return (
        e.types.includes(s) ||
        e.types.includes(o("WAWebForwardDrag").FORWARD_DRAG_TYPE) ||
        e.types.includes("text/uri-list")
      );
    }
    function k(e, t) {
      var n;
      return e == null ||
        !new (r("WAWebDataTransfer"))(e).hasType("Files") ||
        o("WAWebForwardDrag").isForwardDrag(e)
        ? !1
        : t == null || ((n = h) == null ? void 0 : n.deref()) !== t
          ? !0
          : y && !E(e);
    }
    function I() {
      (o("WAWebFileDropShownChat").onShownChatChange(T),
        window.addEventListener("pointerdown", M, !0),
        window.addEventListener("dragenter", D, !0),
        window.addEventListener("dragover", F, !0),
        window.addEventListener("dragleave", x, !0),
        window.addEventListener("drop", P, !0),
        window.addEventListener("dragend", w, !0),
        window.addEventListener("mousemove", $, !0),
        window.addEventListener("blur", $));
    }
    function T(e) {
      var t = e.isOpenedByTheDrag;
      c === "dragging" && !t && (m = !0);
    }
    function D() {
      if ((F(), c === "none" || d))
        ((c = "dragging"), (f = null), (d = !1), (m = !1));
      else if (!p) return;
      (o("WAWebDragHoverChatSwitch").forgetDragHoverOpen(), (p = !1), (_ += 1));
    }
    function x(t) {
      t.relatedTarget != null ||
        c === "none" ||
        (O(t)
          ? $()
          : g == null &&
            (g = self.setTimeout(function () {
              ((g = null), $());
            }, e)));
    }
    function $() {
      (o("WAWebDragHoverChatSwitch").forgetDragHoverOpen(),
        c !== "none" && (p = !0));
    }
    function P() {
      (o("WAWebDragHoverChatSwitch").forgetDragHoverOpen(), (d = !0), F());
      var e = _,
        t = h;
      self.setTimeout(function () {
        (_ === e && A(), N(t));
      }, 0);
    }
    function N(e) {
      h === e && (h = null);
    }
    function M(e) {
      e.pointerType === "mouse" && e.button === 0 && w();
    }
    function w() {
      ((h = null), A());
    }
    function A() {
      (o("WAWebDragHoverChatSwitch").forgetDragHoverOpen(),
        (d = !1),
        F(),
        (c = "none"),
        (m = !1),
        (p = !1));
    }
    function F() {
      g != null && (self.clearTimeout(g), (g = null));
    }
    function O(e) {
      return (
        e.clientX <= 0 ||
        e.clientY <= 0 ||
        e.clientX >= window.innerWidth ||
        e.clientY >= window.innerHeight
      );
    }
    ((l.startFileDropLatchAndDrawerFreeze = C),
      (l.decideFileDropForPanelChat = b),
      (l.getCurrentDragNumber = R),
      (l.noteDragStartedInPanel = L),
      (l.isExternalFileDrag = k));
  },
  98,
);
