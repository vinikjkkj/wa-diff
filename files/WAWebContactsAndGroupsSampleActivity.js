__d(
  "WAWebContactsAndGroupsSampleActivity",
  [
    "WAWebContactsAndGroupsSampleData",
    "WAWebEventEmitter",
    "WAWebRequestMethodType",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 60,
      s = 60 * e,
      u = 24 * s,
      c = 1e3,
      d = "What are you reading at the moment?",
      m = {
        amara: R(1, "Amara Osei", !0),
        ines: R(2, "In\xE8s Duarte", !1),
        kenji: R(3, "Kenji Mori", !1),
        leo: R(4, "Leo Brandt", !0),
        maya: R(5, "Maya Okafor", !1),
        noah: R(6, "Noah Fischer", !0),
        priya: R(7, "Priya Nair", !0),
        sam: R(8, "Sam Whitfield", !0),
        tom: R(9, "Tom Lindqvist", !0),
        zara: R(10, "Zara Haddad", !0),
      },
      p = {
        bookClub: L(1, "Book Club London"),
        classParents: L(2, "Class 4B Parents"),
        designCrit: L(3, "Design Crit"),
        flat: L(4, "Flat 12"),
        hikers: L(5, "Weekend Hikers"),
        neighbourhood: L(6, "Neighbourhood Watch"),
        residents: L(7, "Riverside Residents"),
        sundayLeague: L(8, "Sunday League FC"),
        supperClub: L(9, "Supper Club"),
      },
      _ = new (r("WAWebEventEmitter"))(),
      f = new Set(),
      g = null;
    function h(t) {
      var n = v();
      return {
        adminPromotions: [
          { by: m.sam, group: p.neighbourhood, t: t - u - 2 * s },
        ],
        birthdays: [
          {
            commonGroups: [p.hikers, p.bookClub],
            daysUntil: 0,
            person: m.priya,
          },
          { commonGroups: [p.sundayLeague], daysUntil: 1, person: m.tom },
        ],
        events: [
          {
            createdAt: t - 3 * u,
            goingCount: 8,
            group: p.sundayLeague,
            key: "quiz-night",
            name: "Quiz night",
            startTime: S(t, 2, 19, 30),
          },
          {
            createdAt: t - 6 * u,
            goingCount: 12,
            group: p.bookClub,
            key: "december-meetup",
            name: "December meetup",
            startTime: S(t, 1, 18, 30),
          },
        ],
        forYou: [
          {
            group: p.flat,
            key: "projector",
            kind: "mention",
            quotedText: null,
            sender: m.noah,
            t: t - 25 * e,
            text: "@Dan can you bring the projector on Thursday for film night?",
          },
          {
            group: p.supperClub,
            key: "dinner",
            kind: "reply",
            quotedText: "Who\u2019s up for dinner on Thursday? \uD83C\uDF55",
            sender: m.amara,
            t: t - 2 * s,
            text: "Yes! I\u2019ll book the table for 8 at Franco\u2019s",
          },
          {
            group: p.hikers,
            key: "saturday-walk",
            kind: "mention",
            quotedText: null,
            sender: m.zara,
            t: t - u - 3 * s,
            text: "@Dan are you still in for Saturday? We\u2019re meeting at the station at 9.",
          },
          {
            group: p.bookClub,
            key: "next-book",
            kind: "reply",
            quotedText: "Shall we read Klara and the Sun next?",
            sender: m.priya,
            t: t - 2 * u - s,
            text: "Yes please, I\u2019ve been meaning to read it for ages",
          },
        ],
        groupSetups: [{ createdAt: t - 2 * s, group: p.flat }],
        groupSuggestions: b(t, n),
        joinRequests: C(t, n),
        mediaAlbums: [
          {
            count: 14,
            group: p.hikers,
            key: "hikers",
            kinds: "photos",
            otherSenderCount: 3,
            sender: m.zara,
            t: t - 40 * e,
            tiles: ["photo", "photo", "photo", "photo"],
          },
          {
            count: 3,
            group: p.supperClub,
            key: "supper-club",
            kinds: "mixed",
            otherSenderCount: 1,
            sender: m.amara,
            t: t - 3 * s,
            tiles: ["photo", "video", "photo"],
          },
          {
            count: 1,
            group: p.bookClub,
            key: "book-club",
            kinds: "videos",
            otherSenderCount: 0,
            sender: m.priya,
            t: t - u - 4 * s,
            tiles: ["video"],
          },
        ],
        pastEvents: [
          {
            createdAt: t - 9 * u,
            goingCount: 10,
            group: p.sundayLeague,
            key: "five-a-side-final",
            name: "Five-a-side final",
            startTime: S(t, -1, 20, 0),
          },
        ],
        polls: [
          {
            group: p.designCrit,
            isMine: !0,
            key: "offsite-day",
            memberCount: 16,
            options: [
              { name: "Thursday", voteCount: 4, voters: [m.amara, m.leo] },
              { name: "Friday", voteCount: 7, voters: [m.priya, m.noah] },
              { name: "Next Monday", voteCount: 2, voters: [m.tom] },
            ],
            question: "Team offsite: which day works best?",
            selectableOptionsCount: 1,
            t: t - u,
            voterCount: 13,
          },
          {
            group: p.flat,
            isMine: !1,
            key: "friday-lunch",
            memberCount: 6,
            options: [
              { name: "Pizza", voteCount: 2, voters: [m.sam, m.maya] },
              { name: "Sushi", voteCount: 3, voters: [m.kenji, m.ines] },
            ],
            question: "Friday lunch: pizza or sushi?",
            selectableOptionsCount: 1,
            t: t - 3 * s,
            voterCount: 5,
          },
          {
            group: p.hikers,
            isMine: !1,
            key: "saturday-hike",
            memberCount: 12,
            options: [
              { name: "Box Hill", voteCount: 4, voters: [m.zara, m.leo] },
              { name: "Seven Sisters", voteCount: 3, voters: [m.noah] },
              { name: "Leith Hill", voteCount: 2, voters: [m.amara] },
            ],
            question: "Where should we hike on Saturday?",
            selectableOptionsCount: 0,
            t: t - u - 5 * s,
            voterCount: 6,
          },
        ],
        restrictedChats: [[p.designCrit, p.classParents]],
      };
    }
    function y(e) {
      var t = v();
      (e.forEach(function (e) {
        return t.add(e);
      }),
        _.trigger("change"),
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast());
    }
    function C(t, n) {
      var r,
        a = [
          {
            group: p.hikers,
            key: "hikers",
            requests: [
              {
                addedBy: null,
                answer: null,
                commonGroupCount: 0,
                communityName: null,
                key: "hikers:maya",
                person: m.maya,
                requestMethod: (r = o("WAWebRequestMethodType")).RequestMethod
                  .InviteLink,
                t: t - 25 * e,
              },
            ],
          },
          {
            group: p.bookClub,
            key: "book-club",
            requests: [
              {
                addedBy: m.priya,
                answer: { question: d, text: "The Overstory" },
                commonGroupCount: 2,
                communityName: null,
                key: "book-club:leo",
                person: m.leo,
                requestMethod: r.RequestMethod.NonAdminAdd,
                t: t - s,
              },
              {
                addedBy: null,
                answer: { question: d, text: "Piranesi, again" },
                commonGroupCount: 1,
                communityName: null,
                key: "book-club:ines",
                person: m.ines,
                requestMethod: r.RequestMethod.InviteLink,
                t: t - 2 * s,
              },
              {
                addedBy: null,
                answer: null,
                commonGroupCount: 0,
                communityName: null,
                key: "book-club:kenji",
                person: m.kenji,
                requestMethod: r.RequestMethod.InviteLink,
                t: t - 5 * s,
              },
              {
                addedBy: null,
                answer: { question: d, text: "Anything by Le Guin" },
                commonGroupCount: 3,
                communityName: p.residents.name,
                key: "book-club:amara",
                person: m.amara,
                requestMethod: r.RequestMethod.LinkedGroupJoin,
                t: t - u,
              },
            ],
          },
        ];
      return a
        .map(function (e) {
          return babelHelpers.extends({}, e, {
            requests: e.requests.filter(function (e) {
              var t = e.key;
              return !n.has(t);
            }),
          });
        })
        .filter(function (e) {
          var t = e.requests;
          return t.length > 0;
        });
    }
    function b(e, t) {
      var n = [
        {
          groupId: E(301, "g.us"),
          key: "running-club",
          memberCount: 14,
          owner: m.zara,
          subject: "Running club",
          t: e - 3 * s,
        },
        {
          groupId: E(302, "g.us"),
          key: "plant-swap",
          memberCount: 9,
          owner: m.noah,
          subject: "Plant swap",
          t: e - 6 * s,
        },
      ].filter(function (e) {
        var n = e.key;
        return !t.has(n);
      });
      return n.length === 0 ? [] : [{ community: p.residents, suggestions: n }];
    }
    function v() {
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (g !== e && ((f = new Set()), (g = e)), f);
    }
    function S(e, t, n, r) {
      var o = new Date(e * c);
      return (
        o.setDate(o.getDate() + t),
        o.setHours(n, r, 0, 0),
        Math.floor(o.getTime() / c)
      );
    }
    function R(e, t, n) {
      return {
        id: E(100 + e, "lid"),
        isContact: n,
        name: t,
        shortName: t.split(" ")[0],
      };
    }
    function L(e, t) {
      return { id: E(200 + e, "g.us"), name: t };
    }
    function E(e, t) {
      return o("WAWebWidFactory").createWid("999999999000" + e + "@" + t);
    }
    ((l.sampleActivityChanges = _),
      (l.getSampleActivity = h),
      (l.decideSampleActivity = y));
  },
  98,
);
