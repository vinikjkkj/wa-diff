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
    var e,
      s = new Map();
    async function u(e, t) {
      var n = s.get(e);
      (n != null && (await n)) || (await d(e, t));
    }
    function c() {
      s.clear();
    }
    function d(e, t) {
      var n = s.get(e);
      if (n != null) return n;
      var r = m(e, t).then(function (t) {
        return (!t && s.get(e) === r && s.delete(e), t);
      });
      return (s.set(e, r), r);
    }
    async function m(t, n) {
      try {
        return (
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
          }).commit(),
          !0
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bootstrap] critical data timeout WAM: commit failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    ((l.commitCriticalSyncTimeoutFailure = u),
      (l.resetCriticalSyncTimeoutFailures = c));
  },
  98,
);
