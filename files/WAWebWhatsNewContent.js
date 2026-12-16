__d(
  "WAWebWhatsNewContent",
  [
    "fbt",
    "WAWebABProps",
    "WAWebChatThemeGatingUtils",
    "WAWebMediaGatingUtils",
    "WAWebPollsGatingUtils",
    "WAWebQuickActionGatingUtils",
    "WAWebScheduledMessagesGatingUtils",
    "WAWebStatusGatingUtils",
    "WDSIconIcDescription.react",
    "WDSIconIcDownload.react",
    "WDSIconIcEdit.react",
    "WDSIconIcFastForward.react",
    "WDSIconIcFavorite.react",
    "WDSIconIcHistory.react",
    "WDSIconIcMood.react",
    "WDSIconIcPalette.react",
    "WDSIconIcSchedule.react",
    "WDSIconWdsIcHd.react",
    "WDSIconWdsIcPoll.react",
    "WDSIconWdsIcStatus.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcDescription.react"),
      },
      u = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcMood.react"),
      },
      c = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcPalette.react"),
      },
      d = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcHistory.react"),
      },
      m = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcFavorite.react"),
      },
      p = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcDownload.react"),
      },
      _ = [u, e],
      f = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcFastForward.react"),
      },
      g = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconWdsIcPoll.react"),
      },
      h = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcEdit.react"),
      },
      y = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcHistory.react"),
      },
      C = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconIcSchedule.react"),
      },
      b = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconWdsIcHd.react"),
      },
      v = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconWdsIcPoll.react"),
      },
      S = {
        description: function () {
          return s._(/*BTDS*/ "");
        },
        Icon: r("WDSIconWdsIcStatus.react"),
      },
      R = 4;
    function L() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_whats_new_auto_modal_content_version",
      );
    }
    function E() {
      return L() >= 5;
    }
    function k() {
      var e = L();
      return e === 5 ? D() : e === 7 ? I() : e >= 6 ? T() : [];
    }
    function I() {
      var e = [].concat(
          o(
            "WAWebScheduledMessagesGatingUtils",
          ).isScheduledMessagesSenderEnabled()
            ? [C]
            : [],
          o("WAWebMediaGatingUtils").isHdImageDualUploadConsumptionEnabled()
            ? [b]
            : [],
          o("WAWebPollsGatingUtils").isPollHideVotersSendingEnabled() &&
            o("WAWebPollsGatingUtils").isPollEndTimeSendingEnabled()
            ? [v]
            : [],
          o("WAWebABProps").getABPropConfigValue(
            "group_status_receiver_enabled",
          )
            ? [S]
            : [],
        ),
        t = R - e.length;
      return t === 0 ? e : [].concat(e, T().slice(0, t));
    }
    function T() {
      var e = R - 1,
        t = [].concat(
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_forward_add_message_enabled",
          ) === !0
            ? [f]
            : [],
          o("WAWebPollsGatingUtils").isTappableLinksInPollOptionEnabled()
            ? [g]
            : [],
          o("WAWebQuickActionGatingUtils").isQuickActionsEnabled("status")
            ? [h]
            : [],
        );
      return (
        t.length < e &&
          o("WAWebChatThemeGatingUtils").isChatThemesEnabled() &&
          t.push(c),
        t.length < e &&
          o("WAWebStatusGatingUtils").isStatusLikesSendEnabled() &&
          t.push(m),
        [].concat([].concat(t, [p], _).slice(0, e), [y])
      );
    }
    function D() {
      var e = [d].concat(
        o("WAWebChatThemeGatingUtils").isChatThemesEnabled() ? [c] : [],
        o("WAWebStatusGatingUtils").isStatusLikesSendEnabled() ? [m] : [],
        [p],
      );
      return [].concat(e, _).slice(0, R);
    }
    ((l.hasWhatsNewContent = E), (l.getWhatsNewFeatures = k));
  },
  226,
);
