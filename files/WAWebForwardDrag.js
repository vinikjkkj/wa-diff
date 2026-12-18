__d(
  "WAWebForwardDrag",
  ["WAWebEnvironment"],
  function (t, n, r, o, a, i, l) {
    var e = "application/x-whatsapp-forward-drag",
      s = null;
    function u(e, t) {
      (e.clearData(), c(e, t), (e.effectAllowed = "copy"));
    }
    function c(t, n) {
      _();
      var r = f();
      ((s = { msgs: n, token: r }),
        t.setData(e, r),
        window.addEventListener("pointerdown", _, !0),
        window.addEventListener("blur", _));
    }
    function d() {
      r("WAWebEnvironment").isWindows || _();
    }
    function m(t) {
      return s != null && t.types.includes(e);
    }
    function p(t) {
      var n = s;
      return (_(), n == null || t.getData(e) !== n.token ? [] : n.msgs);
    }
    function _() {
      ((s = null),
        window.removeEventListener("pointerdown", _, !0),
        window.removeEventListener("blur", _));
    }
    function f() {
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
