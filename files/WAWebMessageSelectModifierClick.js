__d(
  "WAWebMessageSelectModifierClick",
  ["WAWebUA", "gkx"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return !u(e) || !c(e) || d(e) || m(e) ? !1 : s();
    }
    function s() {
      return r("gkx")("30626");
    }
    function u(e) {
      return o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
        ? e.metaKey
        : e.ctrlKey;
    }
    function c(e) {
      var t = e.currentTarget,
        n = e.target;
      return t instanceof Node && n instanceof Node && t.contains(n);
    }
    function d(e) {
      var t = e.target;
      return t instanceof Element && t.closest("a[href]") != null;
    }
    function m(e) {
      var t = e.currentTarget,
        n = window.getSelection();
      return !(t instanceof Node) || n == null || n.isCollapsed
        ? !1
        : t.contains(n.anchorNode) || t.contains(n.focusNode);
    }
    ((l.isSelectMessageModifierClick = e),
      (l.isSelectMessageModifierClickEnabled = s));
  },
  98,
);
