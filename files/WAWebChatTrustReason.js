__d(
  "WAWebChatTrustReason",
  ["$InternalEnum", "WAWebChatTrustGating"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
      ExplicitAccept: "explicit_accept",
      UserSent: "user_sent",
      UserJoinedGroup: "user_joined_group",
      PrimaryHistory: "primary_history",
      Restored: "restored",
    });
    function s(e) {
      return o("WAWebChatTrustGating").isChatTrustV2Enabled()
        ? { notSpam: !0, notSpamReason: e }
        : { notSpam: !0 };
    }
    function u(t) {
      return t === !0 ? s(e.PrimaryHistory) : {};
    }
    ((l.ChatTrustReason = e),
      (l.getChatTrustProps = s),
      (l.getHistoryChatTrustProps = u));
  },
  98,
);
