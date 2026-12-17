__d(
  "WAWebGroupRootKeyGatingUtils",
  ["WATimeUtils", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue("group_enc_key_enabled");
    }
    function s() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_enc_key_key_history_share_enabled",
      );
    }
    var u = 4 * o("WATimeUtils").HOUR_MILLISECONDS,
      c = 15 * o("WATimeUtils").MINUTE_SECONDS,
      d = 1e3;
    function m() {
      return g("group_enc_key_key_request_throttle_seconds");
    }
    function p() {
      return g("group_enc_key_key_request_initial_delay_seconds");
    }
    var _ = 90 * o("WATimeUtils").DAY_MILLISECONDS;
    function f() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "group_enc_key_key_history_retention_seconds",
      );
      return e === 0
        ? null
        : !Number.isFinite(e) || e < 0
          ? _
          : Math.min(
              Math.max(e, o("WATimeUtils").DAY_SECONDS),
              o("WATimeUtils").YEAR_SECONDS,
            ) * d;
    }
    function g(e) {
      var t = o("WAWebABProps").getABPropConfigValue(e);
      return !Number.isFinite(t) || t <= 0
        ? u
        : Math.min(Math.max(t, c), o("WATimeUtils").DAY_SECONDS) * d;
    }
    ((l.isGroupRootKeyEnabled = e),
      (l.isKeyHistoryShareEnabled = s),
      (l.getRequestThrottleMs = m),
      (l.getRequestInitialDelayMs = p),
      (l.getKeyHistoryRetentionMs = f));
  },
  98,
);
