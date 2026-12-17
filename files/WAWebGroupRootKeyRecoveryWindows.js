__d(
  "WAWebGroupRootKeyRecoveryWindows",
  ["WATimeUtils", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 7 * o("WATimeUtils").DAY_SECONDS;
    function u() {
      return m(
        o("WAWebABProps").getABPropConfigValue(
          "group_enc_key_offline_response_window_seconds",
        ),
        o("WATimeUtils").DAY_SECONDS,
        o("WATimeUtils").HOUR_SECONDS,
        s,
      );
    }
    function c() {
      return m(
        o("WAWebABProps").getABPropConfigValue(
          "group_enc_key_responder_dedupe_seconds",
        ),
        10 * o("WATimeUtils").MINUTE_SECONDS,
        o("WATimeUtils").MINUTE_SECONDS,
        o("WATimeUtils").HOUR_SECONDS,
      );
    }
    function d() {
      return m(
        o("WAWebABProps").getABPropConfigValue(
          "group_enc_key_key_request_recipient_window_seconds",
        ),
        o("WATimeUtils").DAY_SECONDS,
        o("WATimeUtils").HOUR_SECONDS,
        s,
      );
    }
    function m(t, n, r, o) {
      return (
        (Number.isFinite(t) && t > 0 ? Math.min(Math.max(t, r), o) : n) * e
      );
    }
    function p() {
      return Math.max(
        1,
        o("WAWebABProps").getABPropConfigValue(
          "group_enc_key_join_responder_max_group_size",
        ),
      );
    }
    ((l.getOfflineResponseWindowMs = u),
      (l.getResponderDedupeMs = c),
      (l.getRecipientWindowMs = d),
      (l.getJoinResponderMaxGroupSize = p));
  },
  98,
);
