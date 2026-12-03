__d(
  "WAWebContactsAndGroupsTodoKinds",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = [
        "joinRequests",
        "birthdays",
        "events",
        "yourGroups",
        "polls",
        "suggestedContacts",
      ],
      c = [
        "joinRequests",
        "birthday",
        "event",
        "pastEvent",
        "groupSetup",
        "adminPromotion",
        "groupSuggestions",
        "growthSuggestion",
        "restrictedChats",
        "newMedia",
        "pollResults",
        "openPoll",
        "pollGroup",
        "saveContact",
      ],
      d = new Set(["joinRequests", "groupSuggestions"]);
    function m(e) {
      return [].concat(e).sort(function (e, t) {
        return c.indexOf(e.kind) - c.indexOf(t.kind);
      });
    }
    function p(e) {
      return u
        .map(function (t) {
          return {
            items: e.filter(function (e) {
              return f(e.kind) === t;
            }),
            section: t,
          };
        })
        .filter(function (e) {
          var t = e.items;
          return t.length > 0;
        });
    }
    function _(e) {
      return d.has(e);
    }
    function f(e) {
      return e === "joinRequests"
        ? "joinRequests"
        : e === "birthday"
          ? "birthdays"
          : e === "event" || e === "pastEvent"
            ? "events"
            : e === "groupSetup" ||
                e === "adminPromotion" ||
                e === "groupSuggestions" ||
                e === "growthSuggestion" ||
                e === "restrictedChats" ||
                e === "newMedia"
              ? "yourGroups"
              : e === "pollResults" || e === "openPoll" || e === "pollGroup"
                ? "polls"
                : e === "saveContact"
                  ? "suggestedContacts"
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    ((l.TODO_SECTION_ORDER = u),
      (l.TODO_KIND_ORDER = c),
      (l.sortTodoItems = m),
      (l.groupTodoItemsBySection = p),
      (l.isTodoDecisionKind = _));
  },
  98,
);
