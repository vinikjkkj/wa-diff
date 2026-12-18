__d(
  "WAWebSharableEventInviteParseEventInviteMessageProto",
  [
    "WALongInt",
    "WAWebInlineThumbnailValidation",
    "WAWebMsgType",
    "WAWebSharableEventGatingUtils",
    "WAWebSharableEventInviteCoerceTimestampSeconds",
    "WAWebSharableEventInviteStatus",
    "WAWebSharableEventInviteValidationError",
    "WAWebWamEnumE2eFailureReason",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        a,
        i = e.baseMessage,
        l = e.messageProtobuf,
        s = l.eventInviteMessage;
      if (s == null) return null;
      if (
        !o(
          "WAWebSharableEventGatingUtils",
        ).shouldRenderSharableEventInviteBubble()
      ) {
        var u,
          c = (u = s.contextInfo) != null ? u : null;
        return o(
          "WAWebSharableEventGatingUtils",
        ).isSharableEventInviteReceiveEnabled()
          ? {
              msgData: babelHelpers.extends({}, i, {
                type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
                kind: o("WAWebMsgType").MsgKind.Unknown,
                futureproofType:
                  o("WAWebMsgType").MSG_TYPE.SHARABLE_EVENT_INVITE,
              }),
              contextInfo: c,
            }
          : {
              msgData: babelHelpers.extends({}, i, {
                type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
                kind: o("WAWebMsgType").MsgKind.Unknown,
              }),
              contextInfo: c,
            };
      }
      var d = s.callLink,
        m = s.caption,
        p = s.contextInfo,
        _ = s.coverImageHandle,
        f = s.endTime,
        g = s.eventId,
        h = s.eventTitle,
        y = s.isCanceled,
        C = s.jpegThumbnail,
        b = s.lastUpdatedTsUsec,
        v = s.locationName,
        S = s.startTime,
        R = s.status;
      if (g == null || g === "")
        throw new (o(
          "WAWebSharableEventInviteValidationError",
        ).SharableEventInviteValidationError)(
          o("WAWebSharableEventInviteValidationError")
            .SharableEventInviteValidationErrorCode
            .SHARABLE_EVENT_INVITE_MISSING_EVENT_ID,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (h == null || h === "")
        throw new (o(
          "WAWebSharableEventInviteValidationError",
        ).SharableEventInviteValidationError)(
          o("WAWebSharableEventInviteValidationError")
            .SharableEventInviteValidationErrorCode
            .SHARABLE_EVENT_INVITE_MISSING_EVENT_TITLE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var L = r("WAWebSharableEventInviteCoerceTimestampSeconds")(
          o("WALongInt").maybeNumberOrThrowIfTooLarge(S),
        ),
        E = r("WAWebSharableEventInviteCoerceTimestampSeconds")(
          o("WALongInt").maybeNumberOrThrowIfTooLarge(f),
        ),
        k =
          (t = o("WAWebSharableEventInviteStatus").toSharableEventInviteStatus(
            R,
          )) != null
            ? t
            : y === !0
              ? o("WAWebSharableEventInviteStatus").SharableEventInviteStatus
                  .Canceled
              : null,
        I = babelHelpers.extends({}, i, {
          type: o("WAWebMsgType").MSG_TYPE.SHARABLE_EVENT_INVITE,
          kind: o("WAWebMsgType").MsgKind.SharableEventInvite,
          sharableEventInviteId: g,
          sharableEventInviteTitle: h,
          sharableEventInviteStartTime: L != null ? L : void 0,
          sharableEventInviteEndTime: E != null ? E : void 0,
          sharableEventInviteCaption: m != null ? m : void 0,
          sharableEventInviteIsCanceled: y != null ? y : void 0,
          sharableEventInviteJpegThumbnail:
            (n = o("WAWebInlineThumbnailValidation").screenInlineThumbnail(
              C,
            )) != null
              ? n
              : void 0,
          sharableEventInviteCallLink: d != null ? d : void 0,
          sharableEventInviteStatus: k != null ? k : void 0,
          sharableEventInviteLocationName: v != null ? v : void 0,
          sharableEventInviteCoverImageHandle: _ != null ? _ : void 0,
          sharableEventInviteLastUpdatedTsUsec:
            (a = o("WALongInt").maybeNumberOrThrowIfTooLarge(b)) != null
              ? a
              : void 0,
        });
      return { msgData: I, contextInfo: p };
    }
    l.default = e;
  },
  98,
);
