__d(
  "WAWebContactsAndGroupsGroupSuggestions",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebCellRequestState",
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsSession",
    "WAWebFrontendChatGetters",
    "WAWebRestoreSubgroupSuggestionsAction",
    "WAWebSubgroupSuggestionModel",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 2,
      u = [
        { members: 2, subject: "Sunday League Football" },
        { members: 5, subject: "Yoga in the Park" },
      ],
      c = "1203630000000099",
      d = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(new Set()),
      m = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null);
    function p(e) {
      var t = d.get(),
        n = e.filter(function (e) {
          return !t.has(e.id.toString());
        });
      n.length !== 0 &&
        (d.set(
          new Set(
            [].concat(
              Array.from(t),
              n.map(function (e) {
                return e.id.toString();
              }),
            ),
          ),
        ),
        n.forEach(function (e) {
          return _(e, s);
        }));
    }
    function _(t, n) {
      o("WAWebRestoreSubgroupSuggestionsAction")
        .restoreSubgroupSuggestionsFromDb(t)
        .catch(function (a) {
          if (n > 0) {
            _(t, n - 1);
            return;
          }
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "restoreGroupSuggestions: reading a community's suggestions failed",
                ])),
            )
            .catching(r("getErrorSafe")(a))
            .sendLogs("contacts-and-groups-group-suggestions-read-failed");
          var i = new Set(d.get());
          (i.delete(t.id.toString()), d.set(i));
        });
    }
    function f(e) {
      return e
        .flatMap(function (e) {
          var t,
            n,
            r = (
              (t =
                (n = e.groupMetadata) == null
                  ? void 0
                  : n.getSubgroupSuggestions()) != null
                ? t
                : []
            )
              .filter(C)
              .sort(function (e, t) {
                return t.t - e.t;
              });
          return r.length === 0 ? [] : [{ community: e, suggestions: r }];
        })
        .sort(function (e, t) {
          return g(t) - g(e);
        });
    }
    function g(e) {
      var t = e.suggestions;
      return Math.max.apply(
        Math,
        [0].concat(
          t.map(function (e) {
            var t = e.t;
            return t;
          }),
        ),
      );
    }
    function h(e, t) {
      var n,
        a =
          (n = e.find(o("WAWebFrontendChatGetters").getIsCommunity)) != null
            ? n
            : e[0],
        i = o("WAWebContactsAndGroupsSampleData").getSampleContacts();
      if (a == null || i.length === 0) return [];
      var l = m.get();
      (l == null ||
        l.communityId !== a.id.toString() ||
        l.sampleDataSession !==
          o("WAWebContactsAndGroupsSampleData").getSampleDataSession()) &&
        ((l = {
          communityId: a.id.toString(),
          sampleDataSession: o(
            "WAWebContactsAndGroupsSampleData",
          ).getSampleDataSession(),
          suggestions: u.map(function (e, n) {
            var l = e.members,
              s = e.subject;
            return new (r("WAWebSubgroupSuggestionModel"))({
              desc: "",
              groupId: o("WAWebWidFactory").createWid("" + c + n + "@g.us"),
              id: "sample-group-suggestion-" + n,
              isExistingGroup: !1,
              owner: i[n % i.length].id,
              parentGroupId: a.id,
              participantCount: l,
              subject: s,
              t: t - (n + 1) * o("WATimeUtils").HOUR_SECONDS,
            });
          }),
        }),
        m.set(l));
      var s = l.suggestions.filter(C);
      return s.length === 0 ? [] : [{ community: a, suggestions: s }];
    }
    function y(e) {
      var t;
      return (
        ((t = m.get()) == null ? void 0 : t.suggestions.includes(e)) === !0
      );
    }
    function C(e) {
      var t = e.currentState;
      return (
        t === o("WAWebCellRequestState").State.Pending ||
        t === o("WAWebCellRequestState").State.Loading ||
        t === o("WAWebCellRequestState").State.Error
      );
    }
    ((l.restoreGroupSuggestions = p),
      (l.getPendingGroupSuggestions = f),
      (l.getNewestTime = g),
      (l.getSampleGroupSuggestions = h),
      (l.isSampleGroupSuggestion = y));
  },
  98,
);
