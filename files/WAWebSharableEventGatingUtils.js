__d(
  "WAWebSharableEventGatingUtils",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebABProps",
    "WAWebVoipGatingUtils",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum")({
        Futureproof: 0,
        FutureproofCustomText: 1,
        FullBubble: 2,
      });
    function u() {
      return o("WAWebABProps").getABPropConfigValue(
        "events_v2_invitation_message_version",
      );
    }
    function c() {
      return u() > Number(s.Futureproof);
    }
    function d() {
      return u() >= Number(s.FullBubble);
    }
    var m = n("$InternalEnum")({
      MessageBubble: 1,
      MessageContextMenu: 2,
      EventDetails: 4,
      RsvpConfirmation: 8,
    });
    function p() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "events_v2_enable_notifications",
        ) === !0
      );
    }
    function _() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "enable_events_v2_on_companion",
        ) === !0
      );
    }
    function f() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "events_v2_plus_n_guests_enabled",
        ) === !0
      );
    }
    function g() {
      return (
        _() &&
        o("WAWebVoipGatingUtils").isCallingEnabled() &&
        !o("WAWebVoipGatingUtils").isUnsupportedBrowserForWebCalling()
      );
    }
    var h = new Set();
    function y(t) {
      var n = _();
      return (
        !n &&
          !h.has(t) &&
          (h.add(t),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sharable_event][gate] ",
                " skipped, enable_events_v2_on_companion is off",
              ])),
            t,
          )),
        n
      );
    }
    function C() {
      return !o("WAWebWorkFeature").isWork();
    }
    ((l.SharableEventInviteReceivingVersion = s),
      (l.isSharableEventInviteReceiveEnabled = c),
      (l.shouldRenderSharableEventInviteBubble = d),
      (l.SharableEventAddToCalendarEntryPoint = m),
      (l.isSharableEventNotificationsEnabled = p),
      (l.isEventsV2OnCompanionEnabled = _),
      (l.isEventsV2PlusNGuestsEnabled = f),
      (l.canScheduleSharableEventCallsInBrowser = g),
      (l.isEventsV2OnCompanionEnabledForAction = y),
      (l.showsSharableEventEncryptionNote = C));
  },
  98,
);
