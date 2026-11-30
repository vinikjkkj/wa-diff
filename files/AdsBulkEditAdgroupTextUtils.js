__d(
  "AdsBulkEditAdgroupTextUtils",
  ["AdsAdgroupBulkEditColumnKeys", "AdsBulkEditDialogTypes", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        r("AdsBulkEditDialogTypes").ADGROUP_MESSAGE,
        r("AdsBulkEditDialogTypes").ADGROUP_HEADLINE,
        r("AdsBulkEditDialogTypes").ADGROUP_LINK_DESCRIPTION,
      ],
      s = [
        r("AdsAdgroupBulkEditColumnKeys").MESSAGE,
        r("AdsAdgroupBulkEditColumnKeys").HEADLINE,
        r("AdsAdgroupBulkEditColumnKeys").ADGROUP_LINK_DESCRIPTION,
      ];
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("11976") : r("gkx")("11977")
      );
    }
    function c(t) {
      return e.includes(t) && u(!0)
        ? r("AdsBulkEditDialogTypes").ADGROUP_TEXT
        : t;
    }
    function d(e, t) {
      return e === r("AdsBulkEditDialogTypes").ADGROUP_TEXT ? s : [t];
    }
    ((l.ADGROUP_TEXT_FIELD_DIALOG_TYPES = e),
      (l.ADGROUP_TEXT_COLUMN_KEYS = s),
      (l.isPassingBulkEditModalL1TextConsolidateGK = u),
      (l.resolveAdgroupTextDialogType = c),
      (l.getEditedFilterColumnKeys = d));
  },
  98,
);
