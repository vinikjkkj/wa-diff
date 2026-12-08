__d(
  "AdsBulkEditAdgroupShoppingExperienceOptInPlugin",
  [
    "cx",
    "AdsAdgroupBulkEditColumnKeys",
    "AdsBulkEditDefaultPluginProps",
    "AdsBulkEditDialogTypes",
    "AdsBulkEditFieldsDialogConfig",
    "AdsBulkEditMenuContent",
    "AdsBulkEditMenuItemUtils",
    "AdsBulkEditShoppingExperienceOptInFieldContentContainer.react",
    "AdsNameBulkEditPluginUtils",
    "GeoTableWidth",
    "joinClasses",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return u.jsx("div", {
        className: "_9a7j",
        children: u.jsx(
          r("AdsBulkEditShoppingExperienceOptInFieldContentContainer.react"),
          { adgroupIDs: e },
        ),
      });
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e, t, n) {
      return u.jsx("div", {
        className: r("joinClasses")("_9a7j", n.className),
        children: u.jsx(
          r("AdsBulkEditShoppingExperienceOptInFieldContentContainer.react"),
          { adgroupIDs: e },
        ),
      });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = babelHelpers.extends(
        {
          type: "adgroupBulkEditMenu",
          key: "adgroupShoppingExperienceOptIn",
          dialogType: r("AdsBulkEditDialogTypes")
            .ADGROUP_SHOPPING_EXPERIENCE_OPT_IN,
        },
        r("AdsBulkEditDefaultPluginProps"),
        {
          getLabel: function () {
            return o("AdsBulkEditMenuContent")
              .ADGROUP_SHOPPING_EXPERIENCE_OPT_IN;
          },
          getTestID: function () {
            return "quick_edit_adgroup_shopping_experience_opt_in_button";
          },
          onClick: function (t) {
            o("AdsBulkEditMenuItemUtils").onClickHandler(
              r("AdsBulkEditDialogTypes").ADGROUP_SHOPPING_EXPERIENCE_OPT_IN,
              "ad",
              t.source,
            );
          },
          isHidden: function (t) {
            var e = t.adgroupExtraVisibility;
            return (
              (e == null ? void 0 : e.shouldShowShoppingExperienceOptIn) !== !0
            );
          },
          pivots: {
            dialogType: r("AdsBulkEditDialogTypes")
              .ADGROUP_SHOPPING_EXPERIENCE_OPT_IN,
          },
          getBulkControlConfig: function () {
            return { renderer: c };
          },
          columnConfigs: [
            babelHelpers.extends(
              {},
              o(
                "AdsNameBulkEditPluginUtils",
              ).getBulkEditAdgroupNameColumnConfig(),
            ),
            {
              cellRenderer: d,
              columnKey: r("AdsAdgroupBulkEditColumnKeys")
                .ADGROUP_SHOPPING_EXPERIENCE_OPT_IN,
              label: o("AdsBulkEditMenuContent")
                .ADGROUP_SHOPPING_EXPERIENCE_OPT_IN,
              width: o("GeoTableWidth").proportional(
                o("AdsBulkEditFieldsDialogConfig").GEO_DATA_TABLE.CELL_WIDTH,
                { minWidth: 200 },
              ),
            },
          ],
        },
      ),
      p = m;
    l.default = p;
  },
  98,
);
