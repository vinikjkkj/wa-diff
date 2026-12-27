__d(
  "PartnerIntegrationRecordFactoryUtils",
  ["PartnerIntegrationDialogTypes", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({ accountID: null, businessID: null }),
      s = r("immutable").Record({
        dialogType: r("PartnerIntegrationDialogTypes").NONE,
        stepType: void 0,
      });
    ((l.queryPartnerIntegrationInfoRecordFactory = e),
      (l.queryDialogRenderRecordFactory = s));
  },
  98,
);
