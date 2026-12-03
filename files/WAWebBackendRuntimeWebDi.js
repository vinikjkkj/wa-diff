__d(
  "WAWebBackendRuntimeWebDi",
  [
    "WAWebAddonSendServiceWebLive",
    "WAWebAddonServiceWebLive",
    "WAWebBlocklistServiceWebLive",
    "WAWebChatDeleteServiceWebLive",
    "WAWebChatPinServiceWebLive",
    "WAWebChatReadServiceWebLive",
    "WAWebChatSettingsServiceWebLive",
    "WAWebChatStateServiceWebLive",
    "WAWebChatStoreServiceWebLive",
    "WAWebCommunityServiceWebLive",
    "WAWebContactQueryServiceWebLive",
    "WAWebContactStoreServiceWebLive",
    "WAWebDisappearingModeServiceWebLive",
    "WAWebGroupInviteServiceWebLive",
    "WAWebGroupLifecycleServiceWebLive",
    "WAWebGroupMembershipRequestsServiceWebLive",
    "WAWebGroupParticipantsServiceWebLive",
    "WAWebGroupQueryServiceWebLive",
    "WAWebGroupSettingsServiceWebLive",
    "WAWebGroupStoreServiceWebLive",
    "WAWebLidMappingServiceWebLive",
    "WAWebMediaDownloadServiceWebLive",
    "WAWebMediaUploadServiceWebLive",
    "WAWebMessageDeleteServiceWebLive",
    "WAWebMessageQueryServiceWebLive",
    "WAWebMessageSendServiceWebLive",
    "WAWebMessageStarServiceWebLive",
    "WAWebMessageStoreServiceWebLive",
    "WAWebMsgModelServiceWebLive",
    "WAWebPeerDataServiceWebLive",
    "WAWebPollServiceWebLive",
    "WAWebPresenceServiceWebLive",
    "WAWebPrivacyServiceWebLive",
    "WAWebProfilePictureServiceWebLive",
    "WAWebProfileServiceWebLive",
    "WAWebReactionServiceWebLive",
    "WAWebReactionStoreServiceWebLive",
    "WAWebReceiptServiceWebLive",
    "WAWebRevokeServiceWebLive",
    "WAWebScheduledMessageServiceWebLive",
    "WAWebSpamServiceWebLive",
    "WAWebStatusUpdatesServiceWebLive",
    "WebDi.Fx",
    "WebDi.Provider",
    "WebDi.Run",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = null;
    async function u(e, t) {
      var n = s != null ? s : await c();
      return (await n.run(o("WebDi.Fx").flatMap(t)(e))).getOrThrow();
    }
    function c() {
      if (e == null) {
        var t;
        e = o("WebDi.Run")
          .runtime([
            d("WAAddonSendService", function () {
              return o("WAWebAddonSendServiceWebLive").AddonSendServiceWebLive;
            }),
            d("WAAddonService", function () {
              return o("WAWebAddonServiceWebLive").AddonServiceWebLive;
            }),
            d("WABlocklistService", function () {
              return o("WAWebBlocklistServiceWebLive").BlocklistServiceWebLive;
            }),
            d("WAChatDeleteService", function () {
              return o("WAWebChatDeleteServiceWebLive")
                .ChatDeleteServiceWebLive;
            }),
            d("WAChatPinService", function () {
              return o("WAWebChatPinServiceWebLive").ChatPinServiceWebLive;
            }),
            d("WAChatReadService", function () {
              return o("WAWebChatReadServiceWebLive").ChatReadServiceWebLive;
            }),
            d("WAChatSettingsService", function () {
              return o("WAWebChatSettingsServiceWebLive")
                .ChatSettingsServiceWebLive;
            }),
            d("WAChatStateService", function () {
              return o("WAWebChatStateServiceWebLive").ChatStateServiceWebLive;
            }),
            (t = o("WebDi.Provider")).lazy(
              o("WAWebChatStoreServiceWebLive").ChatStoreServiceWebLive,
            ),
            d("WACommunityService", function () {
              return o("WAWebCommunityServiceWebLive").CommunityServiceWebLive;
            }),
            d("WAContactQueryService", function () {
              return o("WAWebContactQueryServiceWebLive")
                .ContactQueryServiceWebLive;
            }),
            t.lazy(
              o("WAWebContactStoreServiceWebLive").ContactStoreServiceWebLive,
            ),
            d("WADisappearingModeService", function () {
              return o("WAWebDisappearingModeServiceWebLive")
                .DisappearingModeServiceWebLive;
            }),
            d("WAGroupInviteService", function () {
              return o("WAWebGroupInviteServiceWebLive")
                .GroupInviteServiceWebLive;
            }),
            d("WAGroupLifecycleService", function () {
              return o("WAWebGroupLifecycleServiceWebLive")
                .GroupLifecycleServiceWebLive;
            }),
            d("WAGroupMembershipRequestsService", function () {
              return o("WAWebGroupMembershipRequestsServiceWebLive")
                .GroupMembershipRequestsServiceWebLive;
            }),
            d("WAGroupParticipantsService", function () {
              return o("WAWebGroupParticipantsServiceWebLive")
                .GroupParticipantsServiceWebLive;
            }),
            d("WAGroupQueryService", function () {
              return o("WAWebGroupQueryServiceWebLive")
                .GroupQueryServiceWebLive;
            }),
            d("WAGroupSettingsService", function () {
              return o("WAWebGroupSettingsServiceWebLive")
                .GroupSettingsServiceWebLive;
            }),
            t.lazy(o("WAWebGroupStoreServiceWebLive").GroupStoreServiceWebLive),
            d("WALidMappingService", function () {
              return o("WAWebLidMappingServiceWebLive")
                .LidMappingServiceWebLive;
            }),
            d("WAMediaDownloadService", function () {
              return o("WAWebMediaDownloadServiceWebLive")
                .MediaDownloadServiceWebLive;
            }),
            d("WAMediaUploadService", function () {
              return o("WAWebMediaUploadServiceWebLive")
                .MediaUploadServiceWebLive;
            }),
            d("WAMessageDeleteService", function () {
              return o("WAWebMessageDeleteServiceWebLive")
                .MessageDeleteServiceWebLive;
            }),
            t.lazy(
              o("WAWebMessageQueryServiceWebLive").MessageQueryServiceWebLive,
            ),
            d("WAMessageSendService", function () {
              return o("WAWebMessageSendServiceWebLive")
                .MessageSendServiceWebLive;
            }),
            d("WAMessageStarService", function () {
              return o("WAWebMessageStarServiceWebLive")
                .MessageStarServiceWebLive;
            }),
            t.lazy(
              o("WAWebMessageStoreServiceWebLive").MessageStoreServiceWebLive,
            ),
            d("WAMsgModelService", function () {
              return o("WAWebMsgModelServiceWebLive").MsgModelServiceWebLive;
            }),
            d("WAPeerDataService", function () {
              return o("WAWebPeerDataServiceWebLive").PeerDataServiceWebLive;
            }),
            d("WAPollService", function () {
              return o("WAWebPollServiceWebLive").PollServiceWebLive;
            }),
            t.lazy(o("WAWebPresenceServiceWebLive").PresenceServiceWebLive),
            d("WAPrivacyService", function () {
              return o("WAWebPrivacyServiceWebLive").PrivacyServiceWebLive;
            }),
            t.lazy(
              o("WAWebProfilePictureServiceWebLive")
                .ProfilePictureServiceWebLive,
            ),
            d("WAProfileService", function () {
              return o("WAWebProfileServiceWebLive").ProfileServiceWebLive;
            }),
            d("WAReactionService", function () {
              return o("WAWebReactionServiceWebLive").ReactionServiceWebLive;
            }),
            d("WAReactionStoreService", function () {
              return o("WAWebReactionStoreServiceWebLive")
                .ReactionStoreServiceWebLive;
            }),
            d("WAReceiptService", function () {
              return o("WAWebReceiptServiceWebLive").ReceiptServiceWebLive;
            }),
            d("WARevokeService", function () {
              return o("WAWebRevokeServiceWebLive").RevokeServiceWebLive;
            }),
            d("WAScheduledMessageService", function () {
              return o("WAWebScheduledMessageServiceWebLive")
                .ScheduledMessageServiceWebLive;
            }),
            d("WASpamService", function () {
              return o("WAWebSpamServiceWebLive").SpamServiceWebLive;
            }),
            t.lazy(
              o("WAWebStatusUpdatesServiceWebLive").StatusUpdatesServiceWebLive,
            ),
          ])
          .then(
            function (e) {
              return ((s = e), e);
            },
            function (t) {
              throw ((e = null), t);
            },
          );
      }
      return e;
    }
    function d(e, t) {
      return o("WebDi.Provider").lazy({
        provides: { id: e },
        build: function () {
          var n = t();
          if (n.provides.id !== e)
            throw r("err")(
              "WebDI backend provider registered as " +
                e +
                " provides " +
                n.provides.id,
            );
          return n.build();
        },
        lazy: !0,
        phantom: null,
      });
    }
    l.run = u;
  },
  98,
);
