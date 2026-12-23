__d(
  "WAWebContactsAndGroupsTodoLogging",
  ["WAWebContactsAndGroupsJoinRequestKind", "WAWebContactsAndGroupsLogging"],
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
        mention: "mention",
        newMedia: "new_media",
        openPoll: "open_poll",
        pastEvent: "past_event",
        personMediaAlbum: "media_album_person",
        pollResults: "poll_results",
        reply: "reply",
        restrictedChats: "restricted_chats",
        saveContact: "save_suggestion",
      },
      c = { forYou: "for_you", updates: "updates" },
      d = new Set([
        "join_request_approve",
        "join_request_approve_all",
        "join_request_reject",
      ]);
    function m(e) {
      return u[e];
    }
    function p(t, n) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleItemNumber(
          t.key,
        ),
        joinRequestKind: E(t, n),
        position: t.position,
        surface: e,
        target: u[t.kind],
      });
    }
    function _(t, n) {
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
    function f(t, n) {
      var r = [
        { action: "inventory", itemCount: t.length, surface: e, target: "all" },
      ].concat(
        g(t).map(function (t) {
          var n = t[0],
            r = t[1];
          return {
            action: "inventory",
            itemCount: r,
            surface: e,
            target: u[n],
          };
        }),
        g(n).map(function (t) {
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
    function g(e) {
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
    function h(t, n, r) {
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
    function y(t, n) {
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
    function C(t) {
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
    function b(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleSectionSeen(u[e], t);
    }
    function v(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleSectionSeen(c[e], t);
    }
    function S(t, n, r, a) {
      var i = r.errorCode,
        l = r.failedCount,
        s = r.isSuccessful,
        c = r.itemCount;
      o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
        {
          action: n,
          durationMs: d.has(n) ? a.thingsToDoShownMs : null,
          errorCode: s ? null : i,
          failedCount: l,
          isSuccessful: s,
          itemCount: c,
          itemNumber: o("WAWebContactsAndGroupsLogging").getPeopleTapItemNumber(
            a,
            t.key,
          ),
          joinRequestKind: E(t, n),
          position: t.position,
          surface: e,
          target: u[t.kind],
        },
        a,
      );
    }
    function R(t, n, r, a) {
      var i = r.errorCode,
        l = r.failedCount,
        s = r.isSuccessful,
        c = r.itemCount;
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: n,
        durationMs: d.has(n)
          ? o("WAWebContactsAndGroupsLogging").getTimeSinceThingsToDoShown()
          : null,
        errorCode: s ? null : i,
        failedCount: l,
        isSuccessful: s,
        itemCount: c,
        itemNumber: o(
          "WAWebContactsAndGroupsLogging",
        ).getPeopleItemNumberInVisit(t.key, a.visitId),
        joinRequestKind: E(t, n),
        position: t.position,
        surface: e,
        target: u[t.kind],
      });
    }
    function L() {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "panel_close",
        surface: e,
      });
    }
    function E(e, t) {
      return e.kind === "joinRequests" && t.startsWith("join_request_")
        ? o("WAWebContactsAndGroupsJoinRequestKind").getTodoJoinRequestKind(
            e.key,
          )
        : null;
    }
    ((l.getTodoLogTarget = m),
      (l.logTodoAction = p),
      (l.logTodoKindsHidden = _),
      (l.logTodoInventory = f),
      (l.logTodoVoteOutcome = h),
      (l.logTodoItemHidden = y),
      (l.logTodoItemSeen = C),
      (l.logTodoKindSeen = b),
      (l.logTodoHeadingSeen = v),
      (l.logTodoDecisionOutcome = S),
      (l.logTodoDecision = R),
      (l.logTodoPanelClose = L));
  },
  98,
);
