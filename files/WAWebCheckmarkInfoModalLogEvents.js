__d(
  "WAWebCheckmarkInfoModalLogEvents",
  [
    "WAWebContactGetters",
    "WAWebContactUtils",
    "WAWebMetaVerifiedInteractionWamEvent",
    "WAWebSubscriptionCollection",
    "WAWebSubscriptionSource",
    "WAWebUserUtils",
    "WAWebWamEnumBizPlatform",
    "WAWebWamEnumMetaVerifiedInteractionAction",
    "WAWebWamEnumMetaVerifiedInteractionAssetType",
    "WAWebWamEnumMetaVerifiedInteractionReferral",
    "WAWebWamEnumMetaVerifiedInteractionSurface",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      t === void 0 &&
        (t = o("WAWebWamEnumMetaVerifiedInteractionReferral")
          .META_VERIFIED_INTERACTION_REFERRAL.CHAT_PROFILE);
      var n = o("WAWebContactGetters").getId(e),
        r = n.toJid(),
        a = o("WAWebUserUtils").isMeAccount(n),
        i = {
          businessOwnerJid: r,
          isMetaVerifiedSubscribed: a ? s() : !0,
          isSelfView: a,
          metaVerifiedInteractionAction: o(
            "WAWebWamEnumMetaVerifiedInteractionAction",
          ).META_VERIFIED_INTERACTION_ACTION.CLICK_BADGE,
          metaVerifiedInteractionSurface: o(
            "WAWebWamEnumMetaVerifiedInteractionSurface",
          ).META_VERIFIED_INTERACTION_SURFACE.BUSINESS_PROFILE,
        };
      t != null && (i.metaVerifiedInteractionReferral = t);
      var l = o("WAWebContactUtils").getMaybeBizPlatformForLogging(r);
      (l === o("WAWebWamEnumBizPlatform").BIZ_PLATFORM.ENT
        ? (i.metaVerifiedInteractionAssetType = o(
            "WAWebWamEnumMetaVerifiedInteractionAssetType",
          ).META_VERIFIED_INTERACTION_ASSET_TYPE.ENT)
        : l === o("WAWebWamEnumBizPlatform").BIZ_PLATFORM.SMB &&
          (i.metaVerifiedInteractionAssetType = o(
            "WAWebWamEnumMetaVerifiedInteractionAssetType",
          ).META_VERIFIED_INTERACTION_ASSET_TYPE.SMB),
        new (o(
          "WAWebMetaVerifiedInteractionWamEvent",
        ).MetaVerifiedInteractionWamEvent)(i).commit());
    }
    function s() {
      return o("WAWebSubscriptionCollection")
        .SubscriptionCollection.toArray()
        .some(function (e) {
          return (
            e.source === o("WAWebSubscriptionSource").SubscriptionSource.BLUE &&
            !e.isDeactivated
          );
        });
    }
    l.logClickProfileBadge = e;
  },
  98,
);
