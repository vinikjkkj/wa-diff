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
    "WAWebNewsletterSetChannelsFolderPlacementJob",
    "WAWebNewsletterStorageUtils",
    "WAWebNewsletterUnsubscribeJob",
    "WAWebQplFlowWrapper",
    "WAWebSendUnstarAllChatAction",
    "WAWebSimilarNewsletterLogging",
    "WAWebWamEnumBannerStatusReason",
    "WAWebWamEnumChannelEventType",
    "WAWebWamEnumChannelMembershipActionResult",
    "WAWebWidFactory",
    "getErrorSafe",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["deleteLocalModels"],
      s,
      u,
      c,
      d,
      m,
      p = r("qpl")._(1026957851, "1164");
    async function _(t, n) {
      var r,
        a = null;
      (o("WAWebNewsletterGatingUtils").isNewsletterQPLLoggingEnabled() &&
        !o(
          "WAWebNewsletterQplGatingUtils",
        ).isNewsletterQplLoggingEnabledForMarkerId(1026957851) &&
        (a = o("WAWebQplFlowWrapper").QPL.markerStart(p)),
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
      var d = o("WAJids").toNewsletterJid(t.id.toJid()),
        m = n.deleteLocalModels,
        _ = babelHelpers.objectWithoutPropertiesLoose(n, e);
      o("WAWebNewsletterAttributionLogging").NewsletterCoreEventLogger.log(
        babelHelpers.extends(
          {
            cid: t.id,
            channelCoreEventType: o("WAWebWamEnumChannelEventType")
              .CHANNEL_EVENT_TYPE.UNFOLLOW,
          },
          _,
        ),
      );
      var y = o(
        "WAWebNewsletterAttributionLogging",
      ).NewsletterCoreEventLogger.getSimilarChannelsSessionId();
      o(
        "WAWebNewsletterAttributionLogging",
      ).NewsletterCoreEventLogger.getIsSimilarUnitMountedForChat(t.id) &&
        y != null &&
        o("WAWebSimilarNewsletterLogging").logSimilarNewsletterDismiss({
          chat: t,
          reason: o("WAWebWamEnumBannerStatusReason").BANNER_STATUS_REASON
            .UNFOLLOW_TAP,
          sessionId: y,
        });
      var C = await g(t);
      try {
        var b, v;
        if (
          ((b = t.newsletterMetadata) == null || b.resetRecentlyFollowedFrom(),
          await f(t),
          i.markFetchStart(),
          await o("WAWebNewsletterUnsubscribeJob").unsubscribeFromNewsletter(d),
          i.markFetchEnd(),
          await h({ id: t.id, shouldSync: C }),
          m == null || m)
        )
          (await o("WAWebNewsletterMetadataJob").deleteNewsletterMetadata(d),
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
          var S,
            R,
            L,
            E =
              (S = (R = t.newsletterMetadata) == null ? void 0 : R.size) != null
                ? S
                : 0,
            k = Math.max(0, E - 1);
          (await o("WAWebNewsletterMetadataJob").updateNewsletterMetadata(
            o(
              "WAWebNewsletterStorageUtils",
            ).createNewsletterMetadataObjectForStorage({
              id: t.id,
              membershipType: o("WAWebCommonNewsletterEnums")
                .NewsletterMembershipType.Guest,
              size: k,
            }),
          ),
            (L = t.newsletterMetadata) == null ||
              L.set({
                membershipType: o("WAWebCommonNewsletterEnums")
                  .NewsletterMembershipType.Guest,
                size: k,
              }));
        }
        (o("WAWebDeleteStatusAction").clearStatusForRemovedContact(),
          (v = a) == null || v.end(2),
          i.end(2),
          o(
            "WAWebNewsletterMembershipActionLogger",
          ).logNewsletterMembershipActionEvent({
            cid: t.id,
            actionResult: o("WAWebWamEnumChannelMembershipActionResult")
              .CHANNEL_MEMBERSHIP_ACTION_RESULT.UNFOLLOW_SUCCESS,
          }));
      } catch (e) {
        var I;
        throw (
          (I = a) == null || I.end(3),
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
    async function f(e) {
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
    async function g(e) {
      if (!o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled())
        return !1;
      try {
        var t = await o(
          "WAWebNewsletterSetChannelsFolderPlacementJob",
        ).getStoredChannelShownInAll(
          o("WAWebWidFactory").asNewsletterWidOrThrow(e.id),
        );
        return t != null ? t : e.newsletterShowInAll === !0;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[unsubscribeFromNewsletterAction] failed to read channel placement",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    async function h(e) {
      var t = e.id,
        n = e.shouldSync;
      if (n)
        try {
          await o(
            "WAWebNewsletterSetChannelsFolderPlacementJob",
          ).resetUnfollowedChannelFolderPlacement(
            o("WAWebWidFactory").asNewsletterWidOrThrow(t),
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[unsubscribeFromNewsletterAction] failed to sync folder-only placement",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
    }
    l.unsubscribeFromNewsletterAction = _;
  },
  98,
);
