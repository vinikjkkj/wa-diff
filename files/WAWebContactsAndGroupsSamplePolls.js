__d(
  "WAWebContactsAndGroupsSamplePolls",
  [
    "WAWebContactCollection",
    "WAWebContactsAndGroupsSampleData",
    "WAWebEventEmitter",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebMsgKey",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "CGSAMPLEPOLL",
      s = 16,
      u = 1440 * 60,
      c = [
        {
          ageInDays: 1,
          endsInDays: 2,
          isMine: !0,
          options: [
            { name: "Thursday", votes: 4 },
            { name: "Friday", votes: 7 },
            { name: "Next Monday", votes: 2 },
          ],
          question: "Team offsite: which day works best?",
        },
        {
          ageInDays: 0,
          endsInDays: 1,
          isMine: !1,
          options: [
            { name: "Pizza", votes: 5 },
            { name: "Sushi", votes: 6 },
          ],
          question: "Friday lunch: pizza or sushi?",
        },
        {
          ageInDays: 1,
          endsInDays: null,
          isMine: !1,
          options: [
            { name: "Bowling", votes: 3 },
            { name: "Escape room", votes: 2 },
            { name: "Karaoke", votes: 4 },
          ],
          question: "Where should we go for the team outing?",
        },
      ],
      d = new (r("WAWebEventEmitter"))(),
      m = new Map(),
      p = null;
    function _(t, n) {
      var a = t.filter(function (e) {
        return !o("WAWebFrontendChatGetters").getIsCommunity(e);
      });
      if (a.length === 0) return [];
      var i = C();
      return c.flatMap(function (t, o) {
        var l = "" + e + o;
        if (!t.isMine && i.has(l)) return [];
        var s = a[o % a.length];
        return [
          {
            chat: s,
            endTime: t.endsInDays == null ? null : n + t.endsInDays * u,
            isMine: t.isMine,
            msgKey: new (r("WAWebMsgKey"))({
              fromMe: t.isMine,
              id: l,
              participant: t.isMine ? void 0 : b(s),
              remote: s.id,
            }),
            question: t.question,
            t: n - t.ageInDays * u,
          },
        ];
      });
    }
    function f(e, t) {
      var n = o("WAWebContactsAndGroupsSampleData")
        .getSampleContacts()
        .map(function (e) {
          var t = e.id;
          return t;
        });
      return _(e, t)
        .filter(function (e) {
          var t = e.isMine;
          return t;
        })
        .map(function (e) {
          var t = h(e.msgKey);
          return {
            chat: e.chat,
            memberCount: s,
            msgKey: e.msgKey,
            options: t.map(function (e, r) {
              var o = t.slice(0, r).reduce(function (e, t) {
                return e + t.votes;
              }, 0);
              return {
                isMyVote: e.isMyVote,
                name: e.name,
                voteCount: e.votes,
                voters: Array.from(
                  { length: Math.min(e.votes, n.length) },
                  function (e, t) {
                    return n[(o + t) % n.length];
                  },
                ),
              };
            }),
            question: e.question,
            t: e.t,
            voterCount: t.reduce(function (e, t) {
              return e + t.votes;
            }, 0),
          };
        });
    }
    function g(t) {
      return t.id.startsWith(e);
    }
    function h(t) {
      var n,
        r = g(t) ? c[Number(t.id.slice(e.length))] : null,
        o = C().get(t.id);
      return ((n = r == null ? void 0 : r.options) != null ? n : []).map(
        function (e, t) {
          var n = (o == null ? void 0 : o.has(t)) === !0;
          return { isMyVote: n, name: e.name, votes: e.votes + (n ? 1 : 0) };
        },
      );
    }
    function y(e, t) {
      (C().set(e.id, t),
        d.trigger("change"),
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast());
    }
    function C() {
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (p !== e && ((m = new Map()), (p = e)), m);
    }
    function b(e) {
      var t,
        n,
        r,
        a =
          (t =
            (n = e.groupMetadata) == null
              ? void 0
              : n.participants.filter(function (e) {
                  return !o("WAWebUserUtils").isMeAccount(e.id);
                })) != null
            ? t
            : [],
        i = a.find(function (e) {
          var t = o("WAWebContactCollection").ContactCollection.get(e.id);
          return (
            t != null && o("WAWebFrontendContactGetters").getIsMyContact(t)
          );
        });
      return (r = i != null ? i : a[0]) == null ? void 0 : r.id;
    }
    ((l.samplePollVotes = d),
      (l.getSampleOpenPolls = _),
      (l.getSamplePollResults = f),
      (l.isSamplePoll = g),
      (l.getSamplePollOptions = h),
      (l.voteOnSamplePoll = y));
  },
  98,
);
