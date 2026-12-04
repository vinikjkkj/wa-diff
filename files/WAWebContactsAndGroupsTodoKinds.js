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
        "events",
        "birthdays",
        "polls",
        "yourGroups",
        "restrictedChats",
        "suggestedContacts",
        "media",
      ],
      d = ["current", "fixed", "sectionsByRecency", "feed"],
      m = [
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
      p = new Set(["joinRequests", "groupSuggestions"]);
    function _(e) {
      return [].concat(e).sort(function (e, t) {
        return m.indexOf(e.kind) - m.indexOf(t.kind);
      });
    }
    function f(e, t) {
      return (
        t === void 0 && (t = "current"),
        t === "current"
          ? h(e, u, R)
          : t === "fixed"
            ? h(e, c, L)
            : t === "sectionsByRecency"
              ? y(e)
              : t === "feed"
                ? b(e)
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })()
      );
    }
    function g(e) {
      return p.has(e);
    }
    function h(e, t, n) {
      return t
        .map(function (t) {
          return {
            items: e.filter(function (e) {
              return n(e.kind) === t;
            }),
            section: t,
          };
        })
        .filter(function (e) {
          var t = e.items;
          return t.length > 0;
        });
    }
    function y(e) {
      return h(v(e), c, L).sort(function (e, t) {
        return C(e.section) - C(t.section) || S(e.items[0], t.items[0]);
      });
    }
    function C(e) {
      return e === "joinRequests" ? -1 : e === "media" ? 1 : 0;
    }
    function b(e) {
      var t = v(e),
        n = [
          {
            items: t.filter(function (e) {
              var t = e.kind;
              return t === "joinRequests";
            }),
            section: "joinRequests",
          },
          {
            items: t.filter(function (e) {
              var t = e.kind;
              return t !== "joinRequests";
            }),
            section: "recent",
          },
        ];
      return n.filter(function (e) {
        var t = e.items;
        return t.length > 0;
      });
    }
    function v(e) {
      return [].concat(e).sort(S);
    }
    function S(e, t) {
      var n, r;
      return (
        ((n = t.time) != null ? n : -1 / 0) -
          ((r = e.time) != null ? r : -1 / 0) || 0
      );
    }
    function R(e) {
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
    function L(e) {
      return e === "newMedia"
        ? "media"
        : e === "restrictedChats"
          ? "restrictedChats"
          : R(e);
    }
    ((l.TODO_SECTION_ORDER = u),
      (l.TODO_ORDERS = d),
      (l.TODO_KIND_ORDER = m),
      (l.sortTodoItems = _),
      (l.groupTodoItemsBySection = f),
      (l.isTodoDecisionKind = g));
  },
  98,
);
