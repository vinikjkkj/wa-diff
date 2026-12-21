__d(
  "WAWebForwardDrag",
  ["WAWebEnvironment", "WAWebUA"],
  function (t, n, r, o, a, i, l) {
    var e = "application/x-whatsapp-forward-drag",
      s = null;
    function u(e, t) {
      (e.clearData(), c(e, t), (e.effectAllowed = "copy"));
    }
    function c(t, n, r) {
      y();
      var a = C(),
        i = o("WAWebUA").UA.isSafari ? r : null;
      ((s = { msgs: n, safari: i != null, token: a }),
        t.setData(e, a),
        window.addEventListener("pointerdown", y, !0),
        window.addEventListener("blur", y),
        i == null ||
          i.addEventListener(
            "dragend",
            function () {
              return _(a);
            },
            { once: !0 },
          ));
    }
    function d() {
      r("WAWebEnvironment").isWindows || y();
    }
    function m(e) {
      return s != null && f(e, s);
    }
    function p(e) {
      var t = s;
      return (y(), t == null || !g(e, t) ? [] : t.msgs);
    }
    function _(e) {
      var t;
      ((t = s) == null ? void 0 : t.token) === e && y();
    }
    function f(t, n) {
      return t.types.includes(e) || h(t, n);
    }
    function g(t, n) {
      return t.types.includes(e) ? t.getData(e) === n.token : h(t, n);
    }
    function h(e, t) {
      return t.safari && e.types.includes("text/uri-list");
    }
    function y() {
      ((s = null),
        window.removeEventListener("pointerdown", y, !0),
        window.removeEventListener("blur", y));
    }
    function C() {
      var e = new Uint8Array(16);
      return (
        self.crypto.getRandomValues(e),
        Array.from(e, function (e) {
          return e.toString(16).padStart(2, "0");
        }).join("")
      );
    }
    ((l.FORWARD_DRAG_TYPE = e),
      (l.startForwardDrag = u),
      (l.addForwardDrag = c),
      (l.endForwardDrag = d),
      (l.isForwardDrag = m),
      (l.takeForwardDragMsgs = p));
  },
  98,
);
