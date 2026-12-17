__d(
  "WAWebGroupDataEpoch",
  [],
  function (t, n, r, o, a, i) {
    var e = new Map();
    function l(t, n) {
      var r;
      return (r = e.get(t + n.toString())) != null ? r : 0;
    }
    function s(t, n, r) {
      (r === void 0 && (r = 1), e.set(t + n.toString(), l(t, n) + r));
    }
    function u(e) {
      return l("d", e);
    }
    function c(e) {
      return l("j", e);
    }
    function d(e) {
      return l("r", e);
    }
    function m(e) {
      s("d", e);
    }
    function p(e) {
      (s("d", e), s("j", e));
    }
    function _(e) {
      (s("d", e), s("r", e));
    }
    function f(e) {
      (p(e), s("p", e));
    }
    function g(e) {
      (p(e), s("p", e, -1));
    }
    function h(e, t) {
      return l("p", e) === 0 && l("j", e) === t;
    }
    ((i.getGroupDataEpoch = u),
      (i.getGroupJoinEpoch = c),
      (i.getGroupRemovalEpoch = d),
      (i.bumpGroupDataEpoch = m),
      (i.bumpGroupJoinEpoch = p),
      (i.bumpGroupRemovalEpoch = _),
      (i.beginGroupJoin = f),
      (i.endGroupJoin = g),
      (i.isGroupJoinEpochCurrent = h));
  },
  66,
);
