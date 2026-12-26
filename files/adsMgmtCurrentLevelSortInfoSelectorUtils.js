__d(
  "adsMgmtCurrentLevelSortInfoSelectorUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n, r, o) {
      return e === "campaignGroup"
        ? t()
        : e === "campaign"
          ? n()
          : e === "adgroup"
            ? r()
            : e === "uniqueAdCreative"
              ? o()
              : null;
    }
    i.adsMgmtCurrentLevelSortInfo = e;
  },
  66,
);
