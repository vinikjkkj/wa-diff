__d(
  "WAWebContactsAndGroupsTodoRecency",
  ["WAWebContactsAndGroupsBirthdays"],
  function (t, n, r, o, a, i, l) {
    var e = 86400;
    function s(t, n) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "joinRequests" &&
          "requestTimes" in t
        ) {
          var r = t.requestTimes;
          return Math.max.apply(Math, r);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "birthday" &&
          "daysUntil" in t
        ) {
          var a = t.daysUntil;
          return a <= 1
            ? n
            : n -
                (o(
                  "WAWebContactsAndGroupsBirthdays",
                ).getUpcomingBirthdayDays() -
                  a) *
                  e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "event" &&
          "createdAt" in t &&
          "startTime" in t
        ) {
          var i = t.createdAt,
            l = t.startTime;
          return l - n <= e ? n : i;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "pastEvent" &&
          "startTime" in t
        ) {
          var s = t.startTime;
          return s;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          (t.kind === "pollResults" || t.kind === "openPoll") &&
          "createdAt" in t
        ) {
          var u = t.createdAt;
          return u;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          (t.kind === "newMedia" ||
            t.kind === "mediaAlbum" ||
            t.kind === "personMediaAlbum") &&
          "sentAt" in t
        ) {
          var c = t.sentAt;
          return c;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "groupSetup" &&
          "createdAt" in t
        ) {
          var d = t.createdAt;
          return d;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "adminPromotion" &&
          "promotedAt" in t
        ) {
          var m = t.promotedAt;
          return m;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "groupSuggestions" &&
          "suggestionTimes" in t
        ) {
          var p = t.suggestionTimes;
          return Math.max.apply(Math, p);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "growthSuggestion" &&
          "newestJoin" in t
        ) {
          var _ = t.newestJoin;
          return _;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          (t.kind === "restrictedChats" || t.kind === "saveContact")
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function u(t, n) {
      var r = t.startTime,
        o = t.time;
      return o == null || o <= 0 || t.kind === "birthday"
        ? !1
        : t.kind === "event"
          ? r != null && r - n > e
          : !0;
    }
    ((l.getTodoRecency = s), (l.isTodoTimeReal = u));
  },
  98,
);
