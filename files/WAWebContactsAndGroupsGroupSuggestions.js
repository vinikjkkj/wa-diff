__d(
  "WAWebContactsAndGroupsGroupSuggestions",
  [
    "WALogger",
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
      s = 3600,
      u = 2,
      c = [
        { members: 2, subject: "Sunday League Football" },
        { members: 5, subject: "Yoga in the Park" },
      ],
      d = "1203630000000099",
      m = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(new Set()),
      p = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null);
    function _(e) {
      var t = m.get(),
        n = e.filter(function (e) {
          return !t.has(e.id.toString());
        });
      n.length !== 0 &&
        (m.set(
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
          return f(e, u);
        }));
    }
    function f(t, n) {
      o("WAWebRestoreSubgroupSuggestionsAction")
        .restoreSubgroupSuggestionsFromDb(t)
        .catch(function (a) {
          if (n > 0) {
            f(t, n - 1);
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
          var i = new Set(m.get());
          (i.delete(t.id.toString()), m.set(i));
        });
    }
    function g(e) {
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
              .filter(b)
              .sort(function (e, t) {
                return t.t - e.t;
              });
          return r.length === 0 ? [] : [{ community: e, suggestions: r }];
        })
        .sort(function (e, t) {
          return h(t) - h(e);
        });
    }
    function h(e) {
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
    function y(e, t) {
      var n,
        a =
          (n = e.find(o("WAWebFrontendChatGetters").getIsCommunity)) != null
            ? n
            : e[0],
        i = o("WAWebContactsAndGroupsSampleData").getSampleContacts();
      if (a == null || i.length === 0) return [];
      var l = p.get();
      (l == null ||
        l.communityId !== a.id.toString() ||
        l.sampleDataSession !==
          o("WAWebContactsAndGroupsSampleData").getSampleDataSession()) &&
        ((l = {
          communityId: a.id.toString(),
          sampleDataSession: o(
            "WAWebContactsAndGroupsSampleData",
          ).getSampleDataSession(),
          suggestions: c.map(function (e, n) {
            var l = e.members,
              u = e.subject;
            return new (r("WAWebSubgroupSuggestionModel"))({
              desc: "",
              groupId: o("WAWebWidFactory").createWid("" + d + n + "@g.us"),
              id: "sample-group-suggestion-" + n,
              isExistingGroup: !1,
              owner: i[n % i.length].id,
              parentGroupId: a.id,
              participantCount: l,
              subject: u,
              t: t - (n + 1) * s,
            });
          }),
        }),
        p.set(l));
      var u = l.suggestions.filter(b);
      return u.length === 0 ? [] : [{ community: a, suggestions: u }];
    }
    function C(e) {
      var t;
      return (
        ((t = p.get()) == null ? void 0 : t.suggestions.includes(e)) === !0
      );
    }
    function b(e) {
      var t = e.currentState;
      return (
        t === o("WAWebCellRequestState").State.Pending ||
        t === o("WAWebCellRequestState").State.Loading ||
        t === o("WAWebCellRequestState").State.Error
      );
    }
    ((l.restoreGroupSuggestions = _),
      (l.getPendingGroupSuggestions = g),
      (l.getNewestTime = h),
      (l.getSampleGroupSuggestions = y),
      (l.isSampleGroupSuggestion = C));
  },
  98,
);
