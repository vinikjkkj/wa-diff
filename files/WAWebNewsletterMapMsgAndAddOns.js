__d(
  "WAWebNewsletterMapMsgAndAddOns",
  [
    "WAWebBackendApi",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterMsgUtils",
    "WAWebPollOptionHashUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = await o("WAWebBackendApi").frontendSendAndReceive(
        "findMsgKeyFromServerId",
        { from: e, serverId: t },
      );
      if (n != null) return Promise.resolve(n);
      var r = await o("WAWebNewsletterDBUtils").getMessageByServerId(
        t,
        e.toJid(),
      );
      return r == null ? void 0 : r.id;
    }
    async function s(t, n, r, a) {
      var i, l, s, m, p, _, f, g;
      a === void 0 && (a = !1);
      var h =
          (i = t.newsletterReactionsMixin) == null
            ? void 0
            : i.reactionsReaction,
        y = (l = t.newsletterPollVotesMixin) == null ? void 0 : l.votesVote,
        C = o("WAWebNewsletterMsgUtils").mapNewsletterMsgToMsgData({
          from: n,
          hasReaction:
            ((s = h == null ? void 0 : h.length) != null ? s : 0) > 0,
          lastUpdateFromServerTs: r,
          message: t,
        }),
        b =
          (m = C == null ? void 0 : C.id) != null ? m : await e(n, t.serverId),
        v = o("WAWebNewsletterMsgUtils").getNewsletterViewCount(
          t.newsletterViewsCountViewsOrDeprecatedMixinGroup,
        ),
        S =
          (p =
            (_ = t.newsletterForwardsCountMixin) == null
              ? void 0
              : _.forwardsCountCount) != null
            ? p
            : 0,
        R =
          (f =
            (g = t.newsletterResponsesCountMixin) == null
              ? void 0
              : g.responsesCountCount) != null
            ? f
            : 0;
      return {
        msgData: C,
        reactionData: c(h, b, r),
        pollVoteData: d(y, b, r),
        id: b,
        viewCount: v,
        questionResponsesCount: R,
        forwardsCount: S,
        starsCount: u(t, a),
      };
    }
    function u(e, t) {
      var n, r;
      return (n =
        (r = e.newsletterStarsCountMixin) == null
          ? void 0
          : r.starsCountCount) != null
        ? n
        : t
          ? 0
          : void 0;
    }
    function c(e, t, n) {
      return t != null && e != null && e.length > 0
        ? {
            parentMsgKey: t,
            serverTimestamp: n,
            emojiCountMap: e.reduce(function (e, t) {
              return e.set(t.code, t.count);
            }, new Map()),
          }
        : null;
    }
    function d(e, t, n) {
      return t == null || e == null || e.length === 0
        ? null
        : {
            parentMsgKey: t,
            serverTimestamp: n,
            voteCountMap: e.reduce(function (e, t) {
              return e.set(
                o("WAWebPollOptionHashUtils").bufferToHex(t.elementValue),
                t.count,
              );
            }, new Map()),
          };
    }
    l.mapMsgAndAddOns = s;
  },
  98,
);
