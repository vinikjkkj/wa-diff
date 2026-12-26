__d(
  "AdsMgmtCustomLabelsStringOperations",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "custom_label",
      l = "custom_label_",
      s = "custom_labels",
      u = new RegExp("^" + e + ":\\d+$"),
      c = new RegExp("^" + l + "\\d+$"),
      d = new RegExp("^" + l + "\\d+_");
    function m(t) {
      return e + ":" + t;
    }
    function p(e) {
      return u.test(e);
    }
    function _(t) {
      return p(t) ? t.slice(e.length + 1) : null;
    }
    function f(e) {
      var t = _(e);
      return t == null ? null : "" + l + t;
    }
    function g(e) {
      return d.test(e);
    }
    function h(e) {
      return c.test(e);
    }
    function y(e) {
      return h(e) ? e.slice(l.length) : null;
    }
    function C(e) {
      return s + ":" + e;
    }
    ((i.CUSTOM_LABEL_COLUMN_PREFIX = e),
      (i.getColumnIDFromCustomLabelID = m),
      (i.isCustomLabelColumnID = p),
      (i.getCustomLabelIDFromColumnID = _),
      (i.getCustomLabelSortFieldFromColumnID = f),
      (i.isCustomLabelSortParam = g),
      (i.isCustomLabelSortField = h),
      (i.getCustomLabelIDFromSortField = y),
      (i.getExportColumnIDFromCustomLabelID = C));
  },
  66,
);
