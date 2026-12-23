__d(
  "WAWebPinMsgGatingUtils",
  ["WAWebABProps", "WAWebGroupABProps", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    var e = 1,
      s = 4,
      u = 10;
    function c() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_messages_infinite_receiver_enabled",
      );
    }
    function d() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "pinned_messages_infinite_sender_enabled",
        ) && c()
      );
    }
    function m() {
      return (
        d() &&
        o("WAWebABProps").getABPropConfigValue(
          "pinned_messages_remove_30_day_pins",
        )
      );
    }
    function p(e, t) {
      var n,
        r = y();
      return t <= Math.min(r, s) || !e.isGroup()
        ? r
        : (n = C(e)) != null
          ? n
          : r;
    }
    function _(e, t) {
      return e.isGroup() && t > Math.min(y(), s) && !h(e) && g() ? u : p(e, t);
    }
    function f(e) {
      return h(e) && g();
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_messages_group_sender_limit_enabled",
      );
    }
    function h(t) {
      var n = o("WAWebGroupABProps").peekGroupABPropConfigValue(
        o("WAWebWidToJid").widToGroupJid(t),
        "pinned_messages_m2_pin_max_group_level",
      );
      return n != null && n >= e;
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_messages_m2_pin_max",
      );
    }
    function C(t) {
      var n = o("WAWebGroupABProps").getGroupABPropConfigValue(
        o("WAWebWidToJid").widToGroupJid(t),
        "pinned_messages_m2_pin_max_group_level",
      );
      return n <= e ? null : Math.min(Math.max(n, s), u);
    }
    function b() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_message_banner_notch_animation_enabled",
      );
    }
    ((l.isPinnedMessagesInfiniteReceiverEnabled = c),
      (l.isPinnedMessagesInfiniteSenderEnabled = d),
      (l.isPinnedMessagesThirtyDayRemovalEnabled = m),
      (l.getMaxPinsForChat = p),
      (l.getPinTrimLimitForChat = _),
      (l.shouldTrimGroupPinsOnChatOpen = f),
      (l.isGroupSenderLimitEnabled = g),
      (l.isNotchIndicatorEnabled = b));
  },
  98,
);
