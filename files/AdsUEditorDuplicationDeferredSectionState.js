__d(
  "AdsUEditorDuplicationDeferredSectionState",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set(),
      l = new Map(),
      s = new Map();
    function u(t) {
      for (var n of t) e.add(n);
    }
    function c(e, t) {
      var n = l.get(e);
      n == null && ((n = new Set()), l.set(e, n));
      for (var r of t) n.add(r);
    }
    function d(t) {
      return t != null && e.has(t);
    }
    function m(e, t) {
      if (e == null || t.length === 0) return !1;
      var n = l.get(e);
      return (
        n != null &&
        t.every(function (e) {
          return e != null && n.has(e);
        })
      );
    }
    function p(e, t) {
      return s.get(e + ":" + t) === !0;
    }
    function _(e, t, n) {
      s.set(e + ":" + t, n);
    }
    ((i.markDuplicatedFragments = u),
      (i.markDuplicatedL2Fragments = c),
      (i.isDuplicatedFragment = d),
      (i.areFragmentsDuplicatedByInteraction = m),
      (i.isSectionExpanded = p),
      (i.updateExpandedSections = _));
  },
  66,
);
