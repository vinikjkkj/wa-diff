__d(
  "WAWebPollsParseWebMsgInfoPollUpdates",
  [
    "WALogger",
    "WALongInt",
    "WAWebAddOnParseWebMsgInfo",
    "WAWebMsgType",
    "WAWebPollPendingOptionHashes",
    "WAWebPollVoteTCMetadata",
    "WAWebPollsCreateOptionLocalIdMap",
    "WAWebPollsGatingUtils",
    "WAWebPollsProtobufConversion",
    "WAWebProtobufsWeb.pb",
    "compactMap",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return e.length === 0
        ? null
        : e
            .filter(function (e) {
              return (
                e.messageAddOnType ===
                o("WAWebProtobufsWeb.pb").MessageAddOn$MessageAddOnType
                  .POLL_UPDATE
              );
            })
            .map(function (e) {
              var t, n;
              return {
                senderTimestampMs: e.senderTimestampMs,
                serverTimestampMs: e.serverTimestampMs,
                pollUpdateMessageKey: e.messageAddOnKey,
                vote: (t = e.legacyMessage) == null ? void 0 : t.pollVote,
                metadata:
                  (n = e.messageAddOn) == null ||
                  (n = n.pollUpdateMessage) == null
                    ? void 0
                    : n.metadata,
              };
            });
    }
    async function c(t) {
      var n = t.parsedWebMsgInfo,
        a = t.webMsgInfo;
      try {
        var i;
        if (a == null || a.pollUpdates == null) return [];
        if (n == null || n.type !== o("WAWebMsgType").MSG_TYPE.POLL_CREATION)
          return [];
        var l = n,
          c = await o(
            "WAWebPollsCreateOptionLocalIdMap",
          ).createOptionLocalIdMap(l.pollOptions),
          d = (i = u(a.messageAddOns)) != null ? i : a.pollUpdates;
        return r("compactMap")(d, function (n) {
          try {
            var a,
              i = (a = r("nullthrows"))(n.pollUpdateMessageKey),
              s = a(n.vote),
              u = a(
                o("WAWebAddOnParseWebMsgInfo").buildAddonMsgKey({ key: i }),
              ),
              d = u.msgKey,
              m = u.sender,
              p = o("WAWebPollsProtobufConversion").voteFromProtobuf({
                voteProtobuf: s,
                pollVoteMsgKey: d,
                parentMsgKey: l.id,
                sender: m,
                senderTimestampMs: o("WALongInt").numberOrThrowIfTooLarge(
                  a(n.senderTimestampMs),
                ),
                t: o("WAWebAddOnParseWebMsgInfo").getAddonServerTimestamp(
                  n.serverTimestampMs,
                ),
                optionLocalIdMap: c,
                ack: null,
                read: n.unread !== !0,
                allowUnresolvedOptions: o(
                  "WAWebPollsGatingUtils",
                ).isPollVoteForUnlistedOptionReceivingEnabled(),
                keepSelectedOptionHashes:
                  o(
                    "WAWebPollsGatingUtils",
                  ).isPollEditOptionRemovalReceivingEnabled() &&
                  s.selectedOptions.every(
                    o("WAWebPollPendingOptionHashes").isOptionHash,
                  ),
              });
            return {
              voteData: p,
              pollUpdateMessageMetadata: o(
                "WAWebPollVoteTCMetadata",
              ).pollVoteTCMetadataFromProto(n.metadata),
            };
          } catch (n) {
            t.onInvalid == null || t.onInvalid();
            var _ = r("getErrorSafe")(n);
            return (
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Failed to parse pollUpdate with error ",
                      "",
                    ])),
                  _,
                )
                .sendLogs("parseWebMsgInfoPollUpdates-vote-parse-error"),
              null
            );
          }
        });
      } catch (e) {
        t.onInvalid == null || t.onInvalid();
        var m = r("getErrorSafe")(e);
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] parseWebMsgInfoPollUpdates failed: ",
                  " ",
                  "",
                ])),
              m == null ? void 0 : m.name,
              m == null ? void 0 : m.stack,
            )
            .sendLogs("parseWebMsgInfoPollUpdates-error"),
          []
        );
      }
    }
    l.parseWebMsgInfoPollUpdates = c;
  },
  98,
);
