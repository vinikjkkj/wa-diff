__d(
  "WAWebHatchIdeaSelection",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return new Set(
        e.items
          .filter(function (t) {
            return t.selectable && (!e.isBuilt || t.isSelected);
          })
          .map(function (e) {
            return e.id;
          }),
      );
    }
    function l(e, t) {
      return t.selectable && !e.isBuilt;
    }
    function s(e, t, n) {
      if (!l(e, n)) return t;
      var r = new Set(t);
      return (r.has(n.id) ? r.delete(n.id) : r.add(n.id), r);
    }
    function u(e, t) {
      if (e.isBuilt) return null;
      var n = e.items
          .filter(function (e) {
            return e.selectable;
          })
          .map(function (e) {
            return e.id;
          }),
        r = n.filter(function (e) {
          return t.has(e);
        });
      return r.length === n.length || r.includes(e.id + ":full")
        ? { mode: "full" }
        : r.length === 0
          ? null
          : { mode: "selectedItems", itemIds: r };
    }
    function c(t) {
      var n = t.card,
        r = t.selection,
        o = t.shownIds,
        a = t.userModified,
        i = e(n);
      if (!a || n.isBuilt) return i;
      var l = new Set(
          n.items
            .filter(function (e) {
              return e.selectable;
            })
            .map(function (e) {
              return e.id;
            }),
        ),
        s = new Set(
          Array.from(r).filter(function (e) {
            return l.has(e);
          }),
        );
      for (var u of i) o.has(u) || s.add(u);
      return s;
    }
    ((i.getDefaultHatchIdeaSelection = e),
      (i.isHatchIdeaItemToggleable = l),
      (i.toggleHatchIdeaItem = s),
      (i.getHatchIdeaRunScope = u),
      (i.reconcileHatchIdeaSelection = c));
  },
  66,
);
