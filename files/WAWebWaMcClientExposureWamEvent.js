__d(
  "WAWebWaMcClientExposureWamEvent",
  ["WAWebWamCodegenUtils"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          WaMcClientExposure: [
            7764,
            {
              dedupKey: [9, e.TYPES.INTEGER],
              mcExtraIds: [1, e.TYPES.STRING],
              mcIsDebug: [2, e.TYPES.INTEGER],
              mcLoggingId: [3, e.TYPES.STRING],
              mcStableSpec: [4, e.TYPES.STRING],
              mcStackTrace: [5, e.TYPES.STRING],
              mcUnitId: [6, e.TYPES.STRING],
              mcUnitType: [7, e.TYPES.INTEGER],
              mcUniverse: [8, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { WaMcClientExposure: [] },
      );
    l.WaMcClientExposureWamEvent = s;
  },
  98,
);
