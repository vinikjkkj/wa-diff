__d(
  "AdsMgmtCustomLabelsStringOperations",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "custom_label",
      l = "custom_label_",
      s = "custom_labels",
      u = new RegExp("^" + e + ":\\d+$"),
      c = new RegExp("^" + l + "\\d+$");
    function d(t) {
      return e + ":" + t;
    }
    function m(e) {
      return u.test(e);
    }
    function p(t) {
      return m(t) ? t.slice(e.length + 1) : null;
    }
    function _(e) {
      var t = p(e);
      return t == null ? null : "" + l + t;
    }
    function f(e) {
      return c.test(e);
    }
    function g(e) {
      return s + ":" + e;
    }
    ((i.CUSTOM_LABEL_COLUMN_PREFIX = e),
      (i.getColumnIDFromCustomLabelID = d),
      (i.isCustomLabelColumnID = m),
      (i.getCustomLabelIDFromColumnID = p),
      (i.getCustomLabelSortFieldFromColumnID = _),
      (i.isCustomLabelSortField = f),
      (i.getExportColumnIDFromCustomLabelID = g));
  },
  66,
);
