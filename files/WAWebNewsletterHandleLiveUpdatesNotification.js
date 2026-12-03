__d(
  "WAWebNewsletterHandleLiveUpdatesNotification",
  [
    "WALogger",
    "WASmaxNewslettersLiveUpdatesNotificationRPC",
    "WAWebBackendApi",
    "WAWebNewsletterBackendAddOnsUtils",
    "WAWebNewsletterExtendedGatingUtils",
    "WAWebWidFactory",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = o(
          "WASmaxNewslettersLiveUpdatesNotificationRPC",
        ).receiveLiveUpdatesNotificationRPC(t),
        a = n.makeLiveUpdatesNotificationResponseAck,
        i = n.parsedRequest;
      try {
        var l = i.from,
          s =
            i.liveUpdatesMessagesNewsletterMessageResponsePayloadMixin.message,
          u = i.t,
          c = o("WAWebWidFactory").createWid(r("nullthrows")(l));
        if (
          (o("WAWebBackendApi").frontendFireAndForget(
            "handleNewsletterLiveUpdatePostIds",
            {
              id: c,
              serverIds: s.map(function (e) {
                return e.serverId;
              }),
            },
          ),
          !o(
            "WAWebNewsletterExtendedGatingUtils",
          ).isNewsletterReactionEnabled())
        )
          return a();
        var d = await o(
          "WAWebNewsletterBackendAddOnsUtils",
        ).getMsgsAndAddOnsFromUpdates(s, c, u);
        return (
          await o("WAWebNewsletterBackendAddOnsUtils").updateAddOnDbRecords(
            babelHelpers.extends({}, d, { timestamp: u }),
          ),
          o("WAWebBackendApi").frontendFireAndForget(
            "updateNewsletterMessages",
            d,
          ),
          a()
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] live-updates notif handling failed",
                ])),
            )
            .tags("newsletter")
            .sendLogs("newsletter-live-updates-db"),
          a()
        );
      }
    }
    l.handleNewsletterLiveUpdatesNotification = s;
  },
  98,
);
