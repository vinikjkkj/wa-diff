__d(
  "WAWebNewsletterCommonGatingUtils",
  ["$InternalEnum", "WAWebABProps", "WAWebWorkFeature"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
      Disabled: 0,
      NeedsUpgrade: 1,
      Enabled: 2,
      AvailableOnPhone: 3,
    });
    function s() {
      return (
        o("WAWebABProps").getABPropConfigValue("channels_enabled") === e.Enabled
      );
    }
    function u() {
      return !o("WAWebWorkFeature").isWork();
    }
    function c(e) {
      return s() && o("WAWebABProps").getABPropConfigValue(e) === !0;
    }
    function d() {
      return c("channels_fts_enabled");
    }
    function m() {
      return c("channel_photo_poll_sender_enabled");
    }
    function p() {
      return c("channel_photo_poll_receiver_enabled");
    }
    function _() {
      return c("channels_message_starring_enabled");
    }
    ((l.NewsletterCompanionGating = e),
      (l.isNewsletterEnabled = s),
      (l.isNewsletterReportsEnabled = u),
      (l.isNewsletterFeatureEnabled = c),
      (l.isChannelsFtsEnabled = d),
      (l.isNewsletterPhotoPollSenderEnabled = m),
      (l.isNewsletterPhotoPollsReceiverEnabled = p),
      (l.isNewsletterMessageStarringEnabled = _));
  },
  98,
);
