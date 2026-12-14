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
        mediaAlbum: "media_album",
        newMedia: "new_media",
        openPoll: "open_poll",
        pastEvent: "past_event",
        personMediaAlbum: "media_album_person",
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
        itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleItemNumber(
          t.key,
        ),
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
    function _(t, n) {
      var r = [
        { action: "inventory", itemCount: t.length, surface: e, target: "all" },
      ].concat(
        f(t).map(function (t) {
          var n = t[0],
            r = t[1];
          return {
            action: "inventory",
            itemCount: r,
            surface: e,
            target: u[n],
          };
        }),
        f(n).map(function (t) {
          var n = t[0],
            r = t[1];
          return {
            action: "inventory_hidden",
            itemCount: r,
            surface: e,
            target: u[n],
          };
        }),
      );
      o("WAWebContactsAndGroupsLogging").logPeopleInventory(r);
    }
    function f(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = e.kind;
          return t.set(r, ((n = t.get(r)) != null ? n : 0) + 1);
        }),
        Array.from(t)
      );
    }
    function g(t, n, r) {
      o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
        {
          action: "poll_vote",
          errorCode: n ? null : 0,
          isSuccessful: n,
          itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleTapItemNumber(
            r,
            t.key,
          ),
          position: t.position,
          surface: e,
          target: u[t.kind],
        },
        r,
      );
    }
    function h(t, n) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        itemCount: 1,
        itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleItemNumber(
          t.key,
        ),
        position: t.position,
        surface: e,
        target: u[t.kind],
      });
    }
    function y(t) {
      var n = t.key;
      n != null &&
        o("WAWebContactsAndGroupsLogging").logPeopleItemSeen(n, {
          action: "item_seen",
          itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleItemNumber(n),
          position: t.position,
          surface: e,
          target: u[t.kind],
        });
    }
    function C(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleSectionSeen(u[e], t);
    }
    function b(t, n, r, a) {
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
          itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleTapItemNumber(
            a,
            t.key,
          ),
          position: t.position,
          surface: e,
          target: u[t.kind],
        },
        a,
      );
    }
    function v(t, n, r, a) {
      var i = r.errorCode,
        l = r.failedCount,
        s = r.isSuccessful,
        d = r.itemCount;
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        durationMs: c.has(n)
          ? o("WAWebContactsAndGroupsLogging").getTimeSinceThingsToDoShown()
          : null,
        errorCode: s ? null : i,
        failedCount: l,
        isSuccessful: s,
        itemCount: d,
        itemNumber: o(
          "WAWebContactsAndGroupsLogging",
        ).getPeopleItemNumberInVisit(t.key, a.visitId),
        position: t.position,
        surface: e,
        target: u[t.kind],
      });
    }
    function S() {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "panel_close",
        surface: e,
      });
    }
    ((l.getTodoLogTarget = d),
      (l.logTodoAction = m),
      (l.logTodoKindsHidden = p),
      (l.logTodoInventory = _),
      (l.logTodoVoteOutcome = g),
      (l.logTodoItemHidden = h),
      (l.logTodoItemSeen = y),
      (l.logTodoKindSeen = C),
      (l.logTodoDecisionOutcome = b),
      (l.logTodoDecision = v),
      (l.logTodoPanelClose = S));
  },
  98,
);
