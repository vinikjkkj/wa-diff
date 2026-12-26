__d(
  "AdsFragmentsUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e == null ? 0 : e.length;
    }
    function l(e) {
      return e.action === "add";
    }
    function s(e) {
      return e.action === "modify" && !u(e);
    }
    function u(e) {
      if (e.action === "archive" || e.action === "delete") return !0;
      var t = e.values
        ? e.values.find(function (e) {
            var t = e.field;
            return t === "status";
          })
        : null;
      return t ? JSON.parse(t.new_value) === "ARCHIVED" : !1;
    }
    function c(t) {
      return e(t) === 1;
    }
    function d(t) {
      return e(t) > 1;
    }
    function m(e) {
      return e ? e.every(l) : !1;
    }
    function p(e) {
      return e ? e.every(s) : !1;
    }
    function _(e) {
      return e ? e.every(u) : !1;
    }
    function f(e) {
      return e.ad_object_type;
    }
    function g(e, t) {
      return e.filter(function (e) {
        return e.ad_object_type === t;
      });
    }
    ((i.isSingleItem = c),
      (i.isMultipleItems = d),
      (i.areAllCreatingNew = m),
      (i.areAllEditing = p),
      (i.areAllDeleting = _),
      (i.getAdObjectLevel = f),
      (i.filterFragmentsByObjectType = g));
  },
  66,
);
