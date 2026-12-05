__d(
  "WAWebPollsGeneratePollCreationMessageProto",
  [
    "WAWebPollCreationUtils",
    "WAWebPollOptionAuthoredOrder",
    "WAWebPollsGatingUtils",
    "WAWebPollsProtoUtils",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        r = e.contextInfo,
        a = e.json,
        i = e.msgContext,
        l = e.quotedMsgChatWid,
        u =
          a.pollContentType ===
          o("WAWebPollCreationUtils").PollContentType.IMAGE,
        c =
          i === "quoted"
            ? { name: a.pollName, options: [] }
            : {
                name: a.pollName,
                options: o("WAWebPollOptionAuthoredOrder")
                  .inAuthoredOrder(a.pollOptions)
                  .map(function (e) {
                    var t = e.hash,
                      n = e.name;
                    return u
                      ? { optionName: n, optionHash: t }
                      : { optionName: n };
                  }),
                selectableOptionsCount: a.pollSelectableOptionsCount,
                pollContentType: o(
                  "WAWebPollCreationUtils",
                ).getPollContentTypeAsE2EValue(a.pollContentType),
                pollType: o("WAWebPollCreationUtils").getPollTypeAsE2EValue(
                  a.pollType,
                ),
                correctAnswer: s(a.pollOptions, a.correctOptionIndex),
                endTime: (t = a.pollEndTime) != null ? t : void 0,
                hideParticipantName: a.pollHideVoterNames === !0 ? !0 : void 0,
                shuffleOptions: (n = a.pollShuffleOptions) != null ? n : void 0,
              };
      if (
        (r != null && (c.contextInfo = r),
        o("WAWebPollsProtoUtils").validatePollCreationMessage(c),
        u && o("WAWebPollsProtoUtils").validatePhotoPollCreationMessage(c),
        o("WAWebPollsGatingUtils").isPollCreationVersionCleanupEnabled())
      ) {
        var d,
          m,
          p = (d = (m = a.id) == null ? void 0 : m.remote) != null ? d : l;
        return (p == null ? void 0 : p.isNewsletter()) === !0
          ? { pollCreationMessageV3: c }
          : { pollCreationMessageV6: c };
      }
      return a.isSentCagPollCreation
        ? { pollCreationMessageV2: c }
        : a.pollEndTime != null || a.pollHideVoterNames === !0
          ? { pollCreationMessageV6: c }
          : a.pollSelectableOptionsCount === 1 ||
              a.pollContentType ===
                o("WAWebPollCreationUtils").PollContentType.IMAGE
            ? { pollCreationMessageV3: c }
            : { pollCreationMessage: c };
    }
    function s(e, t) {
      if (!(t == null || e == null)) {
        var n = r("nullthrows")(
          e.find(function (e) {
            return e.localId === t;
          }),
          "Quiz correctOptionIndex " + t + " matches no poll option",
        );
        return { optionHash: n.hash, optionName: n.name };
      }
    }
    l.default = e;
  },
  98,
);
