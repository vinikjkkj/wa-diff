__d(
  "WAWebContactsAndGroupsClickGuard",
  [],
  function (t, n, r, o, a, i) {
    var e = 500,
      l = ["pointerdown", "mousedown", "mouseup", "click", "dblclick"],
      s = 1e4,
      u = null,
      c = null;
    function d(t) {
      t !== 0 &&
        (u == null
          ? l.forEach(function (e) {
              return window.addEventListener(e, h, !0);
            })
          : window.clearTimeout(u),
        (u = window.setTimeout(g, e)));
    }
    function m() {
      c != null && (f(), d(1));
    }
    function p(e) {
      (f(), e > 0 && (c = window.setTimeout(f, s)));
    }
    function _() {
      (f(), u != null && window.clearTimeout(u), g());
    }
    function f() {
      c != null && (window.clearTimeout(c), (c = null));
    }
    function g() {
      ((u = null),
        l.forEach(function (e) {
          return window.removeEventListener(e, h, !0);
        }));
    }
    function h(e) {
      (e.type === "click" && e instanceof MouseEvent && e.detail === 0) ||
        (e.preventDefault(), e.stopImmediatePropagation());
    }
    ((i.guardClicksAfterMousePress = d),
      (i.guardClicksAsPeopleDraws = m),
      (i.notePeopleOpensFromReview = p),
      (i.releaseClickGuard = _));
  },
  66,
);
