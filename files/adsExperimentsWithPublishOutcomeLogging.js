__d(
  "adsExperimentsWithPublishOutcomeLogging",
  ["AdsExperimentsFunnelLogger", "adsExperimentsCastToGraphAPIError", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.adObjectIDs,
        n = e.lightweightType,
        o = e.showFailedToast,
        a = e.showSuccessToast,
        i = e.studyID,
        l = e.studyType;
      return {
        showFailedToast: function (t, a, l) {
          var e;
          (r("AdsExperimentsFunnelLogger").logCreationAction({
            error: r("adsExperimentsCastToGraphAPIError")(
              t != null ? t : r("err")("Study could not be published"),
            ),
            failureReason: l,
            lightweightType: (e = a != null ? a : n) != null ? e : void 0,
            name: "PUBLISH_TEST_FAILURE",
            studyID: i,
          }),
            o(t, a));
        },
        showSuccessToast: function (o) {
          (r("AdsExperimentsFunnelLogger").logCreationAction({
            adObjectIDs: t,
            lightweightType: n,
            name: "PUBLISH_TEST_SUCCESS",
            studyID: i,
            studyType: l,
          }),
            a(o));
        },
      };
    }
    l.default = e;
  },
  98,
);
