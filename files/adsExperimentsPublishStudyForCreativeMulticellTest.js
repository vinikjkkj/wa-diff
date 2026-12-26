__d(
  "adsExperimentsPublishStudyForCreativeMulticellTest",
  [
    "fbt",
    "AdStudiesLoader",
    "AdStudyGraphAPIUtils",
    "AdsExperimentsCreativeMulticellScheduleError",
    "AdsExperimentsFunnelLogger",
    "AdsTALStudyType",
    "DateTime",
    "adsExperimentsCastToGraphAPIError",
    "adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation",
    "adsExperimentsGetAdjustedStudyStartTime",
    "getErrorSafe",
    "promiseDone",
    "setTimeoutAcrossTransitions",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.adAccount,
        n = e.adStudy,
        a = e.showFailedToast,
        i = e.showSuccessToast,
        l = r("adsExperimentsGetAdjustedStudyStartTime")({
          question: "CAMPAIGN_COMPARISON",
          studyStartTime: n.start_time,
          studyType: o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST_V2,
          timezoneID: t.timezone_id,
        }),
        u = r("DateTime").createFromISOString(n.end_time, t.timezone_id);
      if (l.getUnixTimestampSeconds() >= u.getUnixTimestampSeconds()) {
        r("AdsExperimentsFunnelLogger").logCreationAction({
          name: "DEBUG",
          debugActionName: "CREATIVE_MULTICELL_SCHEDULE_VALIDATION_FAILED",
          actionPayloadValues: new Map([
            ["failure_stage", "ACTIVATE_STUDY"],
            ["validation_reason", "START_NOT_BEFORE_END"],
          ]),
        });
        var c = s._(/*BTDS*/ "").toString();
        a(
          new (r("AdsExperimentsCreativeMulticellScheduleError"))(c),
          n.lightweight_type,
        );
        return;
      }
      r("promiseDone")(
        o("AdStudyGraphAPIUtils").updateStudy({
          id: n.id,
          status: "ON",
          start_time: l.getUnixTimestampSeconds(),
          cooldown_start_time: l.getUnixTimestampSeconds(),
        }),
        function (e) {
          if (e.success) {
            var o;
            (r("AdsExperimentsFunnelLogger")
              .withAccountID(t.account_id)
              .setAction("COPY_VARIANT_IN_TEST_PUBLISH_SUCCESS")
              .addActionPayload("lightweightSplitTestType", n.lightweight_type)
              .addActionPayload("studyID", n.id)
              .addActionPayload("is_from_ui", 1)
              .addActionPayload(
                "mct_entry_source",
                n == null || (o = n.creative_multicell_test_config) == null
                  ? void 0
                  : o.entry_source,
              )
              .log(),
              i(n.type));
          } else {
            var l;
            (r(
              "adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation",
            )(n.id),
              r("AdsExperimentsFunnelLogger")
                .withAccountID(t.account_id)
                .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ERROR")
                .addActionPayload(
                  "lightweightSplitTestType",
                  n.lightweight_type,
                )
                .addActionPayload("studyID", n.id)
                .addActionPayload("is_from_ui", 1)
                .addActionPayload("response", e)
                .addActionPayload(
                  "mct_entry_source",
                  n == null || (l = n.creative_multicell_test_config) == null
                    ? void 0
                    : l.entry_source,
                )
                .log(),
              a(void 0, n.lightweight_type));
          }
        },
        function (e) {
          var o;
          (r("adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation")(
            n.id,
          ),
            r("AdsExperimentsFunnelLogger")
              .withAccountID(t.account_id)
              .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ERROR")
              .addActionPayload("lightweightSplitTestType", n.lightweight_type)
              .addActionPayload("studyID", n.id)
              .addActionPayload("is_from_ui", 1)
              .addActionPayload("error", e)
              .addActionPayload(
                "mct_entry_source",
                n == null || (o = n.creative_multicell_test_config) == null
                  ? void 0
                  : o.entry_source,
              )
              .log(),
            a(e, n.lightweight_type));
        },
      );
    }
    function u(t) {
      var n = t.adAccount,
        a = t.adStudy,
        i = t.showFailedToast,
        l = t.showSuccessToast;
      r("setTimeoutAcrossTransitions")(function () {
        r("promiseDone")(
          o("AdStudiesLoader").loadAdStudy(a.id),
          function (t) {
            if (t.status === "ON") {
              var o;
              (r("AdsExperimentsFunnelLogger")
                .withAccountID(n.account_id)
                .setAction("COPY_VARIANT_IN_TEST_PUBLISH_SUCCESS")
                .addActionPayload(
                  "lightweightSplitTestType",
                  a.lightweight_type,
                )
                .addActionPayload("studyID", a.id)
                .addActionPayload("is_from_ui", 1)
                .addActionPayload(
                  "mct_entry_source",
                  a == null || (o = a.creative_multicell_test_config) == null
                    ? void 0
                    : o.entry_source,
                )
                .log(),
                l(t.type));
            } else
              e({
                adStudy: t,
                adAccount: n,
                showSuccessToast: l,
                showFailedToast: i,
              });
          },
          function (e) {
            var t, o;
            (r("AdsExperimentsFunnelLogger")
              .withAccountID(n.account_id)
              .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ERROR")
              .addActionPayload("lightweightSplitTestType", a.lightweight_type)
              .addActionPayload("studyID", a.id)
              .addActionPayload("is_from_ui", 1)
              .addActionPayload("error", e)
              .addActionPayload(
                "mct_entry_source",
                a == null || (t = a.creative_multicell_test_config) == null
                  ? void 0
                  : t.entry_source,
              )
              .log(),
              r("AdsExperimentsFunnelLogger").logCreationAction({
                name: "PUBLISH_TEST_FAILURE",
                error: r("adsExperimentsCastToGraphAPIError")(
                  r("getErrorSafe")(e),
                ),
                lightweightType: (o = a.lightweight_type) != null ? o : void 0,
                studyID: a.id,
              }));
          },
        );
      }, 3e3);
    }
    l.default = u;
  },
  226,
);
