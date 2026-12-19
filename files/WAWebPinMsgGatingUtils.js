__d(
  "WAWebPinMsgGatingUtils",
  ["WAWebABProps", "WAWebGroupABProps", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    var e = 1,
      s = 10;
    function u() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_messages_infinite_receiver_enabled",
      );
    }
    function c() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "pinned_messages_infinite_sender_enabled",
        ) && u()
      );
    }
    function d() {
      return (
        c() &&
        o("WAWebABProps").getABPropConfigValue(
          "pinned_messages_remove_30_day_pins",
        )
      );
    }
    function m(e, t) {
      var n = h();
      return t <= n || !e.isGroup() ? n : Math.max(n, y(e));
    }
    function p(e, t) {
      return e.isGroup() && t > h() && !g(e) && f() ? s : m(e, t);
    }
    function _(e) {
      return g(e) && f();
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_messages_group_sender_limit_enabled",
      );
    }
    function g(t) {
      var n = o("WAWebGroupABProps").peekGroupABPropConfigValue(
        o("WAWebWidToJid").widToGroupJid(t),
        "pinned_messages_m2_pin_max_group_level",
      );
      return n != null && n >= e;
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_messages_m2_pin_max",
      );
    }
    function y(t) {
      var n = o("WAWebGroupABProps").getGroupABPropConfigValue(
        o("WAWebWidToJid").widToGroupJid(t),
        "pinned_messages_m2_pin_max_group_level",
      );
      return Math.min(Math.max(n, e), s);
    }
    function C() {
      return o("WAWebABProps").getABPropConfigValue(
        "pinned_message_banner_notch_animation_enabled",
      );
    }
    ((l.isPinnedMessagesInfiniteReceiverEnabled = u),
      (l.isPinnedMessagesInfiniteSenderEnabled = c),
      (l.isPinnedMessagesThirtyDayRemovalEnabled = d),
      (l.getMaxPinsForChat = m),
      (l.getPinTrimLimitForChat = p),
      (l.shouldTrimGroupPinsOnChatOpen = _),
      (l.isGroupSenderLimitEnabled = f),
      (l.isNotchIndicatorEnabled = C));
  },
  98,
);
