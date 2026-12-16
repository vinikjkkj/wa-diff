__d(
  "WAWebBusinessCategorySelection",
  [],
  function (t, n, r, o, a, i) {
    var e = ["children"],
      l = {
        isSelectedNotABiz: function (t) {
          return t.not_a_biz === !0;
        },
        toSelectedEntry: function (n) {
          var t = n.children,
            r = babelHelpers.objectWithoutPropertiesLoose(n, e);
          return r;
        },
      };
    function s(e) {
      return {
        isSelectedNotABiz: function (n) {
          return n.id === e;
        },
        toSelectedEntry: function (t) {
          return t;
        },
      };
    }
    function u(e, t, n) {
      var r = c(e, t, n),
        o = r.hasConflict,
        a = r.selections,
        i = e.some(function (e) {
          return e.id === t.id;
        });
      return {
        hasConflict: o,
        selections: i
          ? a.filter(function (e) {
              return e.id !== t.id;
            })
          : [].concat(a, [n.toSelectedEntry(t)]),
      };
    }
    function c(e, t, n) {
      var r = e.find(function (e) {
        return n.isSelectedNotABiz(e);
      });
      if (e.length > 0) {
        if (t.not_a_biz === !0 && r == null)
          return { hasConflict: !0, selections: [] };
        if (t.not_a_biz !== !0 && r != null)
          return {
            hasConflict: !0,
            selections: e.filter(function (e) {
              return !n.isSelectedNotABiz(e);
            }),
          };
      }
      return { hasConflict: !1, selections: e };
    }
    ((i.REFRESHED_CATEGORY_SELECTION_POLICY = l),
      (i.getLegacyCategorySelectionPolicy = s),
      (i.toggleCategorySelection = u));
  },
  66,
);
