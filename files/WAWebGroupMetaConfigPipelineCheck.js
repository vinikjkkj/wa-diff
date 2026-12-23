__d(
  "WAWebGroupMetaConfigPipelineCheck",
  [
    "InsecureRandom",
    "WALogger",
    "WATimeUtils",
    "WAWebGroupJoinRequestMetricUtils",
    "WAWebGroupMetaConfig",
    "WAWebGroupMetaConfigExposure",
    "WAWebGroupMetaConfigSyncJob",
    "WAWebGroupMetaConfigUnit",
    "WAWebPinInChatInteractionWamEvent",
    "WAWebWamEnumPinInChatInteractionType",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = Date.UTC(2027, 0, 4, 8),
      u = 0,
      c = 1,
      d = new Map([
        [u, 0.002],
        [c, 0.01],
      ]);
    async function m(t) {
      var n = o("WAWebWidFactory").asGroupWidOrThrow(t.id),
        a = o("WAWebWidToJid").widToGroupJid(n);
      await o("WAWebGroupMetaConfigSyncJob").syncGroupMetaConfigTask(a);
      var i = o(
          "WAWebGroupMetaConfigExposure",
        ).getLoggedGroupMetaConfigExposures().length,
        l = o("WAWebGroupMetaConfig").getGroupMCNumber(
          "mc_test_group_in_wa:wa_web_exposure_timing",
          n,
        );
      if (
        (o("WAWebGroupMetaConfigExposure").getLoggedGroupMetaConfigExposures()
          .length > i && p(n, l),
        r("gkx")("16539"))
      ) {
        var s = o("WAWebGroupMetaConfigExposure")
          .getLoggedGroupMetaConfigExposures()
          .some(function (e) {
            return (
              e.groupJid === a &&
              e.key === "mc_test_group_in_wa:wa_web_exposure_timing"
            );
          });
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] pipeline check for ",
              ": value ",
              ", exposure recorded on this page: ",
              "",
            ])),
          o("WAWebGroupMetaConfigUnit").groupMetaConfigLogId(a),
          l,
          String(s),
        );
      }
    }
    function p(e, t) {
      var n,
        a = o("WAWebGroupJoinRequestMetricUtils").getSanitizedJid(e);
      a === "" ||
        !r("gkx")("9092") ||
        o("WATimeUtils").unixTimeMs() >= s ||
        r("InsecureRandom").random() >= ((n = d.get(t)) != null ? n : 0) ||
        new (o(
          "WAWebPinInChatInteractionWamEvent",
        ).PinInChatInteractionWamEvent)({
          groupId: a,
          isAGroup: !0,
          pinInChatInteractionType: o("WAWebWamEnumPinInChatInteractionType")
            .PIN_IN_CHAT_INTERACTION_TYPE.TAP_ON_SYSTEM_MESSAGE,
        }).commit();
    }
    l.logGroupMetaConfigPipelineCheck = m;
  },
  98,
);
