__d(
  "WAWebCriticalSyncTimeoutWam",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebMdBootstrapDataAppliedWamEvent",
    "WAWebSyncdMdSyncFieldstatMeta",
    "WAWebWamEnumMdBootstrapPayloadType",
    "WAWebWamEnumMdBootstrapStepResult",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      try {
        new (o(
          "WAWebMdBootstrapDataAppliedWamEvent",
        ).MdBootstrapDataAppliedWamEvent)({
          mdBootstrapPayloadType: o("WAWebWamEnumMdBootstrapPayloadType")
            .MD_BOOTSTRAP_PAYLOAD_TYPE.CRITICAL,
          mdBootstrapSource: t,
          mdBootstrapStepResult: o("WAWebWamEnumMdBootstrapStepResult")
            .MD_BOOTSTRAP_STEP_RESULT.FAILURE,
          mdSessionId: await o(
            "WAWebSyncdMdSyncFieldstatMeta",
          ).MdSyncFieldStatsMeta.getMdSessionId(),
          mdSyncFailureReason: n,
          mdTimestamp: o("WATimeUtils").unixTimeMs(),
        }).commit();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[bootstrap] critical data timeout WAM: commit failed",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    l.commitCriticalSyncTimeoutFailure = s;
  },
  98,
);
