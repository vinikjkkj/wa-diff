__d(
  "WAWebGroupMembersSort",
  [
    "WAWebContactCollection",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebElevatedPushNamesFlag",
    "WAWebFrontendContactGetters",
    "WAWebGroupMemberColumnValues",
    "WAWebGroupMemberJoinTimesFetches",
    "WAWebGroupMembersAddedBy",
    "WAWebGroupMembersCommonGroups",
    "WAWebUserUtils",
    "WAWebWidFormat",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0,
      u = 1,
      c = k([
        (e = o("WAWebFrontendContactGetters")).getShownMemberName,
        o("WAWebContactGetters").getPushname,
        e.getIsMyContact,
        e.getFormattedUser,
        e.getFormattedName,
        e.getFormattedUsernameOrPhone,
        o("WAWebContactGetters").getNotifyName,
      ]),
      d = ["change:commonGroups"],
      m = o("WAWebGroupMemberJoinTimesFetches").JOIN_TIMES_RECORDED_SINCE - 1;
    function p(e) {
      return e === "member" || e === "role" || e === "added_by"
        ? "ascending"
        : e === "groups_in_common" || e === "joined"
          ? "descending"
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function _(e, t, n) {
      return e == null || e.column !== t
        ? { column: t, direction: n }
        : {
            column: t,
            direction: e.direction === "ascending" ? "descending" : "ascending",
          };
    }
    function f(e, t, n, r, o) {
      return {
        direction: e != null && e.column === t ? e.direction : null,
        naturalDirection: n,
        onSort: function () {
          return r(t);
        },
        testid: o,
      };
    }
    function g(e, t, n) {
      if (t == null) return e;
      var r = t.column,
        a = t.direction;
      return [].concat(
        e.filter(function (e) {
          return o("WAWebUserUtils").isMeAccount(e.id);
        }),
        h(
          e.filter(function (e) {
            return !o("WAWebUserUtils").isMeAccount(e.id);
          }),
          function (e) {
            return S(r, e, n);
          },
          a,
        ),
      );
    }
    function h(e, t, n) {
      var r = n === "ascending" ? 1 : -1,
        a = o("WAWebContactComparator").getCollator();
      return e
        .map(function (e) {
          return { item: e, key: t(e) };
        })
        .sort(function (e, t) {
          return C(e.key, t.key, r, a);
        })
        .map(function (e) {
          var t = e.item;
          return t;
        });
    }
    function y(e, t) {
      var n = o("WAWebFrontendContactGetters").getShownMemberName(e);
      if (n != null) return n;
      if (!t) return o("WAWebFrontendContactGetters").getFormattedUser(e);
      var r = o("WAWebContactGetters").getPushname(e);
      if (
        r != null &&
        r !== "" &&
        !o("WAWebFrontendContactGetters").getIsMyContact(e)
      )
        return r;
      var a = o("WAWebContactGetters").getNotifyName(e);
      return a != null && o("WAWebElevatedPushNamesFlag").pushNameCanBeUsed(e)
        ? a
        : o("WAWebFrontendContactGetters").getFormattedUser(e);
    }
    function C(e, t, n, r) {
      return e == null || t == null
        ? +(e == null) - +(t == null)
        : n * (e.value - t.value || r.compare(e.text, t.text));
    }
    function b(e) {
      return e == null ? null : { value: e, text: "" };
    }
    function v(e) {
      return e == null || e === "" ? null : { value: 0, text: e };
    }
    function S(e, t, n) {
      return e === "member"
        ? v(y(t.contact, n.elevatedPushNames))
        : e === "role"
          ? b(t.isAdmin ? s : u)
          : e === "groups_in_common"
            ? b(
                o("WAWebGroupMembersCommonGroups").countOtherCommonGroups(
                  t.contact,
                  n.chatId,
                ),
              )
            : e === "joined"
              ? b(R(t, n))
              : e === "added_by"
                ? v(L(t, n.addedBy))
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    function R(e, t) {
      var n,
        r,
        a = t.addedBy,
        i = t.creation,
        l = t.joinDatesComplete;
      if (e.isSuperAdmin) return i != null && i > 0 ? i : null;
      var s =
        a == null
          ? null
          : (n = o("WAWebGroupMembersAddedBy").getGroupMemberAddedBy(
                a,
                e.id,
              )) == null
            ? void 0
            : n.t;
      return (r = o("WAWebGroupMemberColumnValues").getGroupMemberJoinedTime(
        e.joinTime,
        s,
      )) != null
        ? r
        : l
          ? m
          : null;
    }
    function L(e, t) {
      var n =
        t == null
          ? null
          : o("WAWebGroupMembersAddedBy").getGroupMemberAddedBy(t, e.id);
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "member" &&
          "author" in e
        ) {
          var t = e.author;
          return E(t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "invite_link"
        )
          return o("WAWebGroupMemberColumnValues")
            .getGroupMemberInviteLinkLabel()
            .toString();
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "unattributed") ||
          e == null
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(n);
    }
    function E(e) {
      var t = o("WAWebContactCollection").ContactCollection.get(e);
      return t != null
        ? o("WAWebFrontendContactGetters").getFormattedName(t)
        : o("WAWebWidFormat").widToFormattedUser(e);
    }
    function k(e) {
      var t = new Set(),
        n = function (r) {
          e: {
            if (r.kind === "field") {
              var e;
              t.add("change:" + ((e = r.dependencyKey) != null ? e : ""));
              break e;
            }
            if (r.kind === "identity") {
              t.add("change");
              break e;
            }
            if (r.kind === "computed") {
              r.dependencies.forEach(n);
              break e;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                r.kind,
            );
          }
        };
      return (e.forEach(n), Array.from(t));
    }
    ((l.GROUP_MEMBERS_NAME_EVENTS = c),
      (l.GROUP_MEMBERS_COMMON_GROUPS_EVENTS = d),
      (l.getGroupMembersNaturalDirection = p),
      (l.getNextGroupMembersSort = _),
      (l.getGroupMembersColumnSort = f),
      (l.sortGroupMembers = g),
      (l.sortGroupMembersByKey = h),
      (l.getGroupMemberSortName = y),
      (l.getNumberSortKey = b),
      (l.getTextSortKey = v));
  },
  98,
);
