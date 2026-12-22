__d(
  "WAWebPollsGatingUtils",
  [
    "WAWebABProps",
    "WAWebGroupABProps",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebWid",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return Math.min(
        o("WAWebABProps").getABPropConfigValue("poll_name_length"),
        500,
      );
    }
    var s = 5e3;
    function u() {
      return Math.min(
        o("WAWebABProps").getABPropConfigValue("poll_option_length"),
        255,
      );
    }
    var c = 2500;
    function d() {
      return Math.min(
        o("WAWebABProps").getABPropConfigValue("poll_option_count"),
        20,
      );
    }
    function m(e) {
      return (
        r("WAWebWid").isNewsletter(e) !== !0 ||
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()
      );
    }
    function p() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "poll_creator_edit_receiving_version",
        ) > 0
      );
    }
    function _() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "poll_creator_edit_receiving_version",
        ) >= 2
      );
    }
    function f() {
      return C() || _();
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue(
        "poll_relaxed_option_count_receiving_enabled",
      );
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "poll_end_time_receiving_enabled",
      );
    }
    function y() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "poll_hide_voters_receiving_enabled",
        ) > 0
      );
    }
    function C() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "poll_add_option_receiving_enabled",
        ) > 0
      );
    }
    function b() {
      return o("WAWebABProps").getABPropConfigValue(
        "tappable_links_in_poll_option_enabled",
      );
    }
    function v(e) {
      if (o("WAWebABProps").getABPropConfigValue("poll_end_time_enabled"))
        return !0;
      if (e != null)
        try {
          return o("WAWebGroupABProps").getGroupABPropConfigValue(
            o("WAWebWidToJid").widToGroupJid(e),
            "poll_end_time_enabled_group_level",
          );
        } catch (e) {
          return !1;
        }
      return !1;
    }
    function S(e) {
      if (o("WAWebABProps").getABPropConfigValue("poll_hide_voters_enabled"))
        return !0;
      if (e != null)
        try {
          return o("WAWebGroupABProps").getGroupABPropConfigValue(
            o("WAWebWidToJid").widToGroupJid(e),
            "poll_hide_voters_enabled_group_level",
          );
        } catch (e) {
          return !1;
        }
      return !1;
    }
    function R(e) {
      if (o("WAWebABProps").getABPropConfigValue("poll_creator_edit_enabled"))
        return !0;
      if (e != null)
        try {
          return o("WAWebGroupABProps").getGroupABPropConfigValue(
            o("WAWebWidToJid").widToGroupJid(e),
            "poll_creator_edit_enabled_group_level",
          );
        } catch (e) {
          return !1;
        }
      return !1;
    }
    function L() {
      return o("WAWebABProps").getABPropConfigValue(
        "poll_creation_version_cleanup_enabled",
      );
    }
    function E() {
      return o("WAWebABProps").getABPropConfigValue(
        "poll_tc_receiving_enabled",
      );
    }
    function k() {
      return o("WAWebABProps").getABPropConfigValue("poll_tc_sending_enabled");
    }
    function I() {
      return o("WAWebABProps").getABPropConfigValue(
        "poll_tc_cleanup_cron_enabled",
      );
    }
    function T() {
      return o("WAWebABProps").getABPropConfigValue("poll_cleanup_days");
    }
    ((l.getMaxPollNameLength = e),
      (l.MAX_POLL_NAME_LENGTH_FOR_INCOMING_MESSAGES = s),
      (l.getMaxPollOptionLength = u),
      (l.MAX_POLL_OPTION_LENGTH_FOR_INCOMING_MESSAGES = c),
      (l.getMaxPollOptionCount = d),
      (l.isSingleOptionPollsSendingEnabled = m),
      (l.isPollCreatorEditReceivingEnabled = p),
      (l.isPollEditOptionRemovalReceivingEnabled = _),
      (l.isPollVoteForUnlistedOptionReceivingEnabled = f),
      (l.isPollRelaxedOptionCountReceivingEnabled = g),
      (l.isPollEndTimeReceivingEnabled = h),
      (l.isPollHideVotersReceivingEnabled = y),
      (l.isPollAddOptionReceivingEnabled = C),
      (l.isTappableLinksInPollOptionEnabled = b),
      (l.isPollEndTimeSendingEnabled = v),
      (l.isPollHideVotersSendingEnabled = S),
      (l.isPollCreatorEditSendingEnabled = R),
      (l.isPollCreationVersionCleanupEnabled = L),
      (l.isPollTCReceivingEnabled = E),
      (l.isPollTCSendingEnabled = k),
      (l.isPollTCCleanupEnabled = I),
      (l.getPollPendingUpdatesDaysValid = T));
  },
  98,
);
