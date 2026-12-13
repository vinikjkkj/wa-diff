__d(
  "WAWebPowerAdminHubDeleteChannelsAction",
  [
    "fbt",
    "WAWebABProps",
    "WAWebNewsletterAttributionLogging",
    "WAWebNewsletterCollection",
    "WAWebNewsletterDeleteAction",
    "WAWebPowerAdminHubChannelsAndEventsEnabled",
    "WAWebWamEnumChannelEventSurface",
    "WAWebWamEnumChannelEventType",
    "WAWebWorkFeature",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.newsletterMetadata;
      return (
        t != null &&
        r("WAWebNewsletterCollection").get(e.id) === e &&
        t.iAmOwner() &&
        !t.terminated
      );
    }
    function u(e) {
      return e.map(function (e) {
        var t = e.chat,
          n = e.name;
        return {
          action: function () {
            return c(t);
          },
          errorMessage: s._(/*BTDS*/ "", [s._param("channel name", n)]),
        };
      });
    }
    async function c(t) {
      if (!d(t)) {
        if (!m() || !e(t))
          throw r("err")("channel can no longer be deleted from the Admin hub");
        (await o("WAWebNewsletterDeleteAction").deleteNewsletterAction(t),
          o("WAWebNewsletterAttributionLogging").NewsletterCoreEventLogger.log({
            channelCoreEventType: o("WAWebWamEnumChannelEventType")
              .CHANNEL_EVENT_TYPE.DELETE,
            cid: t.id,
            eventSurface: o("WAWebWamEnumChannelEventSurface")
              .CHANNEL_EVENT_SURFACE.CHANNEL_PROFILE,
          }));
      }
    }
    function d(e) {
      var t = e.newsletterMetadata;
      return (
        r("WAWebNewsletterCollection").get(e.id) !== e ||
        t == null ||
        t.terminated ||
        !t.iAmAdminOrOwner()
      );
    }
    function m() {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub") &&
        o(
          "WAWebPowerAdminHubChannelsAndEventsEnabled",
        ).isPowerAdminHubChannelsAndEventsEnabled()
      );
    }
    ((l.canDeletePowerAdminHubChannel = e),
      (l.getDeletePowerAdminHubChannelsActions = u));
  },
  226,
);
