__d(
  "WAWebLegacyEventDetailsProvenance",
  ["WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WAWebEventEmitter"))(),
      s = new WeakSet();
    function u(e) {
      s.add(e);
    }
    function c(t) {
      s.delete(t) && e.trigger("promoted");
    }
    function d(e) {
      return e.search === !0 && s.has(e);
    }
    ((l.legacyEventEligibilityEvents = e),
      (l.markLegacyEventDetailsOnly = u),
      (l.markLegacyEventLoadedForList = c),
      (l.isLegacyEventDetailsOnly = d));
  },
  98,
);
