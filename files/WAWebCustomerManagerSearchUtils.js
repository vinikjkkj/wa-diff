__d(
  "WAWebCustomerManagerSearchUtils",
  ["WAWebCustomerManagerProfileQueryPlan", "WAWebLeadListConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "__no_label__",
      s = "__no_other_list__",
      u = new Set([o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID]);
    function c(e, t) {
      return d(e) || t === "hidden" || t === "not_in_contacts";
    }
    function d(e) {
      var t, n;
      return (
        o("WAWebCustomerManagerProfileQueryPlan").isSearchQueryActive(
          e.query,
        ) ||
        e.leadStages.length > 0 ||
        e.labelId != null ||
        e.acquisitionSource != null ||
        e.birthMonth != null ||
        e.lastMessageRange != null ||
        e.lastMessageCustomRange != null ||
        e.unreadOnly === !0 ||
        ((t = (n = e.customFieldFilters) == null ? void 0 : n.length) != null
          ? t
          : 0) > 0
      );
    }
    ((l.NO_LABEL_FILTER_ID = e),
      (l.NO_OTHER_LIST_FILTER_ID = s),
      (l.BOARD_STRUCTURAL_PREDEFINED_IDS = u),
      (l.hasActiveListFilter = c),
      (l.hasActiveFilter = d));
  },
  98,
);
