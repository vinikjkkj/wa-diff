__d(
  "WAWebNewsletterUnsubscribeAction",
  [
    "WAErrors",
    "WAJids",
    "WALogger",
    "WAWebChatGetters",
    "WAWebCommonNewsletterEnums",
    "WAWebDeleteStatusAction",
    "WAWebMsgQueryUtils",
    "WAWebNewsletterAttributionLogging",
    "WAWebNewsletterBridgeApi",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterDeleteChatJob",
    "WAWebNewsletterDeleteMessageAddOns",
    "WAWebNewsletterFollowQPLLogger",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMembershipActionLogger",
    "WAWebNewsletterMembershipOffline",
    "WAWebNewsletterMetadataJob",
    "WAWebNewsletterQplGatingUtils",
    "WAWebNewsletterStorageUtils",
    "WAWebNewsletterUnsubscribeJob",
    "WAWebQplFlowWrapper",
    "WAWebSendUnstarAllChatAction",
    "WAWebSimilarNewsletterLogging",
    "WAWebWamEnumBannerStatusReason",
    "WAWebWamEnumChannelEventType",
    "WAWebWamEnumChannelMembershipActionResult",
    "getErrorSafe",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["deleteLocalModels"],
      s,
      u,
      c,
      d = r("qpl")._(1026957851, "1164");
    async function m(t, n) {
      var r,
        a = null;
      (o("WAWebNewsletterGatingUtils").isNewsletterQPLLoggingEnabled() &&
        !o(
          "WAWebNewsletterQplGatingUtils",
        ).isNewsletterQplLoggingEnabledForMarkerId(1026957851) &&
        (a = o("WAWebQplFlowWrapper").QPL.markerStart(d)),
        (r = a) == null ||
          r.annotate({ int: { surface: n.eventSurface, unit: n.eventUnit } }));
      var i = new (o(
        "WAWebNewsletterFollowQPLLogger",
      ).WAWebNewsletterFollowQPLLogger)({
        markerId: 1026957851,
        eventSurface: n.eventSurface,
        discoverySurface: n.discoverySurface,
        eventUnit: n.eventUnit,
      });
      if (!o("WAWebChatGetters").getIsNewsletter(t)) {
        var l;
        ((l = a) == null || l.end(105),
          i.end(105),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[unsubscribeFromNewsletterAction] not a newsletter",
                ])),
            )
            .tags("newsletter")
            .sendLogs("unsubscribe-from-not-a-newsletter"));
        return;
      }
      if (
        o(
          "WAWebNewsletterMembershipOffline",
        ).failNewsletterMembershipChangeIfOffline(i)
      ) {
        var c;
        throw ((c = a) == null || c.end(3), new (o("WAErrors").Offline)());
      }
      var m = o("WAJids").toNewsletterJid(t.id.toJid()),
        _ = n.deleteLocalModels,
        f = babelHelpers.objectWithoutPropertiesLoose(n, e);
      o("WAWebNewsletterAttributionLogging").NewsletterCoreEventLogger.log(
        babelHelpers.extends(
          {
            cid: t.id,
            channelCoreEventType: o("WAWebWamEnumChannelEventType")
              .CHANNEL_EVENT_TYPE.UNFOLLOW,
          },
          f,
        ),
      );
      var g = o(
        "WAWebNewsletterAttributionLogging",
      ).NewsletterCoreEventLogger.getSimilarChannelsSessionId();
      o(
        "WAWebNewsletterAttributionLogging",
      ).NewsletterCoreEventLogger.getIsSimilarUnitMountedForChat(t.id) &&
        g != null &&
        o("WAWebSimilarNewsletterLogging").logSimilarNewsletterDismiss({
          chat: t,
          reason: o("WAWebWamEnumBannerStatusReason").BANNER_STATUS_REASON
            .UNFOLLOW_TAP,
          sessionId: g,
        });
      try {
        var h, y;
        if (
          ((h = t.newsletterMetadata) == null || h.resetRecentlyFollowedFrom(),
          await p(t),
          i.markFetchStart(),
          await o("WAWebNewsletterUnsubscribeJob").unsubscribeFromNewsletter(m),
          i.markFetchEnd(),
          _ == null || _)
        )
          (await o("WAWebNewsletterMetadataJob").deleteNewsletterMetadata(m),
            await o(
              "WAWebNewsletterDeleteMessageAddOns",
            ).deleteNewsletterMessageAddOns(t.id),
            await o("WAWebNewsletterDeleteChatJob").deleteNewsletterChat(t.id),
            o("WAWebNewsletterBridgeApi").NewsletterBridgeApi.deleteNewsletter({
              id: t.id,
              keep: !1,
              newsletterDeleted: !1,
            }));
        else {
          var C,
            b,
            v,
            S =
              (C = (b = t.newsletterMetadata) == null ? void 0 : b.size) != null
                ? C
                : 0,
            R = Math.max(0, S - 1);
          (await o("WAWebNewsletterMetadataJob").updateNewsletterMetadata(
            o(
              "WAWebNewsletterStorageUtils",
            ).createNewsletterMetadataObjectForStorage({
              id: t.id,
              membershipType: o("WAWebCommonNewsletterEnums")
                .NewsletterMembershipType.Guest,
              size: R,
            }),
          ),
            (v = t.newsletterMetadata) == null ||
              v.set({
                membershipType: o("WAWebCommonNewsletterEnums")
                  .NewsletterMembershipType.Guest,
                size: R,
              }));
        }
        (o("WAWebDeleteStatusAction").clearStatusForRemovedContact(),
          (y = a) == null || y.end(2),
          i.end(2),
          o(
            "WAWebNewsletterMembershipActionLogger",
          ).logNewsletterMembershipActionEvent({
            cid: t.id,
            actionResult: o("WAWebWamEnumChannelMembershipActionResult")
              .CHANNEL_MEMBERSHIP_ACTION_RESULT.UNFOLLOW_SUCCESS,
          }));
      } catch (e) {
        var L;
        throw (
          (L = a) == null || L.end(3),
          i.end(3),
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[unsubscribeFromNewsletterAction] unsubscribe failed",
                ])),
            )
            .tags("newsletter")
            .sendLogs("newsletter-failed-to-unsubscribe"),
          e
        );
      }
    }
    async function p(e) {
      try {
        var t = await o("WAWebMsgQueryUtils").countStarred(e.id);
        if (
          t === 0 ||
          !o(
            "WAWebNewsletterCommonGatingUtils",
          ).isNewsletterMessageStarringEnabled()
        )
          return;
        var n = await o("WAWebMsgQueryUtils").getStarred(e.id, t);
        await o("WAWebSendUnstarAllChatAction").unstarAllMessagesWithoutToast(
          n,
          e,
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[unsubscribeFromNewsletterAction] unstarring updates failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    l.unsubscribeFromNewsletterAction = m;
  },
  98,
);
