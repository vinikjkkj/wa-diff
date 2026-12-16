__d(
  "WAWebVoipVideoEffectsFieldstats",
  [
    "WALogger",
    "WAWebVoipFieldstatsRows",
    "WAWebVoipJsonParserPayloads",
    "WAWebVoipVideoEffectsCallStats",
    "WAWebWamEnumFieldStatsRowType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new WeakMap();
    function u(e, t) {
      t === o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call && m(e);
    }
    function c(e, t, n) {
      n && p(e, m(t));
    }
    function d(e) {
      e.fieldStatsRowType ===
        o("WAWebWamEnumFieldStatsRowType").FIELD_STATS_ROW_TYPE.SELF &&
        p(
          e,
          o("WAWebVoipVideoEffectsCallStats").consumeVideoEffectsCallStats(
            self.performance.now(),
          ),
        );
    }
    function m(e) {
      var t = s.get(e);
      return (
        t == null &&
          ((t = o(
            "WAWebVoipVideoEffectsCallStats",
          ).consumeVideoEffectsCallStats(self.performance.now())),
          s.set(e, t)),
        t
      );
    }
    function p(t, n) {
      var r = Object.values(n).some(function (e) {
        return e !== 0;
      });
      !o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(t.fieldStatsRowType) ||
        (!o("WAWebVoipFieldstatsRows").isVideoCallStats(t) && !r) ||
        ((t.arEffectAttemptedCount = n.arEffectAttemptedCount),
        (t.arEffectCanceledCount = n.arEffectCanceledCount),
        (t.arEffectDurationT = n.arEffectDurationT),
        (t.arEffectEnabledCount = n.arEffectEnabledCount),
        (t.arEffectFailedCount = n.arEffectFailedCount),
        (t.arEffectLoadingT = n.arEffectLoadingT),
        r &&
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] ar_effect attempted=",
                " enabled=",
                " failed=",
                " canceled=",
                " loading_t=",
                " duration_t=",
                "",
              ])),
            n.arEffectAttemptedCount,
            n.arEffectEnabledCount,
            n.arEffectFailedCount,
            n.arEffectCanceledCount,
            n.arEffectLoadingT,
            n.arEffectDurationT,
          ));
    }
    ((l.snapshotVideoEffectsCallStats = u),
      (l.stampVideoEffectsFields = c),
      (l.stampVideoEffectsSegmentFields = d));
  },
  98,
);
