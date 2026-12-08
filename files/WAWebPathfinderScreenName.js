__d(
  "WAWebPathfinderScreenName",
  [],
  function (t, n, r, o, a, i) {
    var e = null,
      l = null;
    function s(t) {
      e = t;
    }
    function u() {
      return e;
    }
    function c(e) {
      l = e;
    }
    function d() {
      var t;
      return (t = l == null ? void 0 : l()) != null ? t : e;
    }
    ((i.updateCurrentScreenName = s),
      (i.getCurrentScreenName = u),
      (i.registerTopScreenReader = c),
      (i.getEditingScreenName = d));
  },
  66,
);
