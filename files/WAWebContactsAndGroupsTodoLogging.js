__d(
  "WAWebContactsAndGroupsTodoLogging",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    var e = "things_to_do",
      s = {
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
      u = new Set([
        "join_request_approve",
        "join_request_approve_all",
        "join_request_reject",
      ]);
    function c(e) {
      return s[e];
    }
    function d(t, n) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        position: t.position,
        surface: e,
        target: s[t.kind],
      });
    }
    function m(t) {
      o("WAWebContactsAndGroupsLogging").logPeopleActions(
        t.map(function (t) {
          var n = t.itemCount,
            r = t.kind;
          return { action: "hide", itemCount: n, surface: e, target: s[r] };
        }),
      );
    }
    function p(t, n, r) {
      var a = r.errorCode,
        i = r.failedCount,
        l = r.isSuccessful,
        c = r.itemCount;
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        durationMs: u.has(n)
          ? o("WAWebContactsAndGroupsLogging").getTimeSinceThingsToDoShown()
          : null,
        errorCode: l ? null : a,
        failedCount: i,
        isSuccessful: l,
        itemCount: c,
        position: t.position,
        surface: e,
        target: s[t.kind],
      });
    }
    function _() {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "panel_close",
        surface: e,
      });
    }
    ((l.getTodoLogTarget = c),
      (l.logTodoAction = d),
      (l.logTodoKindsHidden = m),
      (l.logTodoDecision = p),
      (l.logTodoPanelClose = _));
  },
  98,
);
