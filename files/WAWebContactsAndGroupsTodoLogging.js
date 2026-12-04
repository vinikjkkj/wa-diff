__d(
  "WAWebContactsAndGroupsTodoLogging",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    var e = "things_to_do",
      s = { hide: "hide_also", hide_undo: "hide_undo_also" },
      u = {
        adminPromotion: "admin_promotion",
        birthday: "birthday",
        event: "event",
        groupSetup: "group_setup",
        groupSuggestions: "group_suggestions",
        growthSuggestion: "growth",
        joinRequests: "join_requests",
        newMedia: "new_media",
        openPoll: "open_poll",
        pastEvent: "past_event",
        pollGroup: "poll_group",
        pollResults: "poll_results",
        restrictedChats: "restricted_chats",
        saveContact: "save_suggestion",
      },
      c = new Set([
        "join_request_approve",
        "join_request_approve_all",
        "join_request_reject",
      ]);
    function d(e) {
      return u[e];
    }
    function m(t, n) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        position: t.position,
        surface: e,
        target: u[t.kind],
      });
    }
    function p(t, n) {
      (n === void 0 && (n = "hide"),
        o("WAWebContactsAndGroupsLogging").logPeopleActions(
          t.map(function (t, r) {
            var o = t.itemCount,
              a = t.kind;
            return {
              action: r === 0 ? n : s[n],
              itemCount: o,
              surface: e,
              target: u[a],
            };
          }),
        ));
    }
    function _(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleSectionSeen(u[e], t);
    }
    function f(t, n, r, a) {
      var i = r.errorCode,
        l = r.failedCount,
        s = r.isSuccessful,
        d = r.itemCount;
      o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
        {
          action: n,
          durationMs: c.has(n) ? a.thingsToDoShownMs : null,
          errorCode: s ? null : i,
          failedCount: l,
          isSuccessful: s,
          itemCount: d,
          position: t.position,
          surface: e,
          target: u[t.kind],
        },
        a,
      );
    }
    function g(t, n, r) {
      var a = r.errorCode,
        i = r.failedCount,
        l = r.isSuccessful,
        s = r.itemCount;
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        durationMs: c.has(n)
          ? o("WAWebContactsAndGroupsLogging").getTimeSinceThingsToDoShown()
          : null,
        errorCode: l ? null : a,
        failedCount: i,
        isSuccessful: l,
        itemCount: s,
        position: t.position,
        surface: e,
        target: u[t.kind],
      });
    }
    function h() {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "panel_close",
        surface: e,
      });
    }
    ((l.getTodoLogTarget = d),
      (l.logTodoAction = m),
      (l.logTodoKindsHidden = p),
      (l.logTodoKindSeen = _),
      (l.logTodoDecisionOutcome = f),
      (l.logTodoDecision = g),
      (l.logTodoPanelClose = h));
  },
  98,
);
