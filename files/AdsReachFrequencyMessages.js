__d(
  "AdsReachFrequencyMessages",
  ["errorDesc", "fbt"],
  function (t, n, r, o, a, i, l, s, u) {
    var e = u._(/*BTDS*/ ""),
      c = u._(/*BTDS*/ ""),
      d = u._(/*BTDS*/ ""),
      m = u._(/*BTDS*/ ""),
      p = u._(/*BTDS*/ ""),
      _ = u._(/*BTDS*/ "");
    function f(e, t) {
      var n = t.max_days_to_finish;
      return u._(/*BTDS*/ "", [u._param("param", e != null ? n[e] : 0, [0])]);
    }
    function g(e, t, n, r, o) {
      (n === void 0 && (n = !1), r === void 0 && (r = !1));
      var a = 0;
      o != null ? (a = o) : !r && e != null && (a = t.min_campaign_duration[e]);
      var i = 0;
      return (
        n
          ? (i = t.global_io_max_campaign_duration)
          : e != null && (i = t.max_campaign_duration[e]),
        s._(
          function (e, t) {
            return e._(/*BTDS*/ "", [
              e._param("min_length", t.min_length),
              e._param("max_length", t.max_length),
            ]);
          },
          { min_length: a, max_length: i },
        )
      );
    }
    ((l.ERR_NO_RESERVATION = e),
      (l.ERR_ALL_DISAPPROVED_ADS = c),
      (l.ERR_DELIVERY_FINISHED = d),
      (l.ERR_DELIVERY_NO_ADS = m),
      (l.FEEDBACK_DELIVERY_SCHEDULING_PREFERENCE_WITH_AD_SEQUENCING = p),
      (l.FEEDBACK_DELIVERY_NO_ADS = _),
      (l.getErrorInvalidEndDate = f),
      (l.getErrorInvalidDuration = g));
  },
  226,
);
