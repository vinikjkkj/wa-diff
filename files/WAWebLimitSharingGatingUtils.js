__d(
  "WAWebLimitSharingGatingUtils",
  ["WATimeUtils", "WAWebABProps", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = 60,
      u = 10080 * 60 * 1e3;
    function c() {
      return r("gkx")("17624");
    }
    function d(e) {
      return Number(e != null ? e : 0) > o("WATimeUtils").unixTimeMs() + u;
    }
    function m(t, n, r) {
      var o = Number(t != null ? t : 0);
      return !(
        !Number.isFinite(o) ||
        o <= 0 ||
        d(o) ||
        (n != null && n > 0 && Math.floor(o / e) > n + s)
      );
    }
    function p() {
      return o("WAWebABProps").getABPropConfigValue("opus_enabled");
    }
    function _() {
      if (!p()) return !1;
      var e = o("WAWebABProps").getABPropConfigValue("opus_t");
      return e == null ? !1 : Math.floor(o("WATimeUtils").unixTime()) >= e;
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue(
        "limit_sharing_protocol_message_receiver_enabled",
      );
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue("acp2_enabled");
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue("acp2_futureproof_enabled");
    }
    function y() {
      return (
        g() &&
        o("WAWebABProps").getABPropConfigValue("acp2_group_chats_enabled")
      );
    }
    function C(e) {
      return b(e.id);
    }
    function b(e) {
      return e.isGroup() ? y() : g();
    }
    function v(e) {
      return S(e.id, e.acp2Setting);
    }
    function S(e, t) {
      return (t == null ? void 0 : t.enabled) === !0 && b(e);
    }
    ((l.MAX_SETTING_FUTURE_DRIFT_MS = u),
      (l.isLimitSharingGroupProtoUpdateEnabled = c),
      (l.isImplausiblyFutureTimestamp = d),
      (l.isValidIncomingLimitSharingTimestamp = m),
      (l.isOpusFlagOn = p),
      (l.isOpusEnabled = _),
      (l.isLimitSharingReceiverGatingEnabledForChat = f),
      (l.isAcp2Enabled = g),
      (l.isAcp2FutureproofEnabled = h),
      (l.isAcp2GroupEnabled = y),
      (l.isAcp2EnabledForChat = C),
      (l.isAcp2EnabledForWid = b),
      (l.isChatAcp2Restricted = v),
      (l.isAcp2RestrictedSetting = S));
  },
  98,
);
