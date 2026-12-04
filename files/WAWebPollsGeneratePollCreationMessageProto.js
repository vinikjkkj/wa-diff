__d(
  "WAWebPollsGeneratePollCreationMessageProto",
  [
    "WAWebPollCreationUtils",
    "WAWebPollsGatingUtils",
    "WAWebPollsProtoUtils",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = e.contextInfo,
        r = e.json,
        a = e.msgContext,
        i = e.quotedMsgChatWid,
        l =
          r.pollContentType ===
          o("WAWebPollCreationUtils").PollContentType.IMAGE,
        u =
          a === "quoted"
            ? { name: r.pollName, options: [] }
            : {
                name: r.pollName,
                options: r.pollOptions.map(function (e) {
                  var t = e.hash,
                    n = e.name;
                  return l
                    ? { optionName: n, optionHash: t }
                    : { optionName: n };
                }),
                selectableOptionsCount: r.pollSelectableOptionsCount,
                pollContentType: o(
                  "WAWebPollCreationUtils",
                ).getPollContentTypeAsE2EValue(r.pollContentType),
                pollType: o("WAWebPollCreationUtils").getPollTypeAsE2EValue(
                  r.pollType,
                ),
                correctAnswer: s(r.pollOptions, r.correctOptionIndex),
                endTime: (t = r.pollEndTime) != null ? t : void 0,
                hideParticipantName: r.pollHideVoterNames === !0 ? !0 : void 0,
              };
      if (
        (n != null && (u.contextInfo = n),
        o("WAWebPollsProtoUtils").validatePollCreationMessage(u),
        l && o("WAWebPollsProtoUtils").validatePhotoPollCreationMessage(u),
        o("WAWebPollsGatingUtils").isPollCreationVersionCleanupEnabled())
      ) {
        var c,
          d,
          m = (c = (d = r.id) == null ? void 0 : d.remote) != null ? c : i;
        return (m == null ? void 0 : m.isNewsletter()) === !0
          ? { pollCreationMessageV3: u }
          : { pollCreationMessageV6: u };
      }
      return r.isSentCagPollCreation
        ? { pollCreationMessageV2: u }
        : r.pollEndTime != null || r.pollHideVoterNames === !0
          ? { pollCreationMessageV6: u }
          : r.pollSelectableOptionsCount === 1 ||
              r.pollContentType ===
                o("WAWebPollCreationUtils").PollContentType.IMAGE
            ? { pollCreationMessageV3: u }
            : { pollCreationMessage: u };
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
