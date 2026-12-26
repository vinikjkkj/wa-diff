__d(
  "adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation",
  [
    "AdsExperimentsCreativeMulticellTestDeleteAction",
    "adsExperimentsDeleteFreeformStudy",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = !0;
      r("promiseDone")(
        r("adsExperimentsDeleteFreeformStudy")({
          studyID: e,
          error: null,
          setFreeformDuplicationTestError: function () {
            t = !1;
          },
        }).then(function () {
          t &&
            r("AdsExperimentsCreativeMulticellTestDeleteAction").dispatch(
              { studyIDs: [e] },
              {
                line: "37",
                module:
                  "adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation.js",
                moduleID: i.id,
              },
            );
        }),
      );
    }
    l.default = e;
  },
  98,
);
