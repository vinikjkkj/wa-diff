__d(
  "WAWebGroupMemberListLogger",
  [
    "GroupMemberListInteractionFalcoEvent",
    "WAWebABProps",
    "WAWebBackendErrors",
    "WAWebGetMaybeChatById",
    "WAWebGroupMembersGating",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
    "WAWebMiscErrors",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1,
      s = {
        member: {
          ascending: "sort_members_member_asc",
          descending: "sort_members_member_desc",
        },
        role: {
          ascending: "sort_members_role_asc",
          descending: "sort_members_role_desc",
        },
        groups_in_common: {
          ascending: "sort_members_groups_in_common_asc",
          descending: "sort_members_groups_in_common_desc",
        },
        joined: {
          ascending: "sort_members_joined_asc",
          descending: "sort_members_joined_desc",
        },
        added_by: {
          ascending: "sort_members_added_by_asc",
          descending: "sort_members_added_by_desc",
        },
      },
      u = {
        member: {
          ascending: "sort_requests_member_asc",
          descending: "sort_requests_member_desc",
        },
        added_by: {
          ascending: "sort_requests_added_by_asc",
          descending: "sort_requests_added_by_desc",
        },
        groups_in_common: {
          ascending: "sort_requests_groups_in_common_asc",
          descending: "sort_requests_groups_in_common_desc",
        },
        requested: {
          ascending: "sort_requests_requested_asc",
          descending: "sort_requests_requested_desc",
        },
      },
      c = 200,
      d = 207,
      m = String(c),
      p = 0,
      _ = -1;
    function f(e, t, n) {
      k(e, { surface: t, action: "open", entry_point: n });
    }
    function g(e, t) {
      var n = o("WAWebGetMaybeChatById").getMaybeChatById(e),
        r =
          n != null && o("WAWebGroupMembersGating").isGroupMembersViewEnabled(n)
            ? "manage_members"
            : "group_member_search";
      f(e, r, t);
    }
    function h(t, n, r) {
      e: {
        var o = r;
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.type === "open"
        ) {
          y(t, n, "menu_open", e);
          break e;
        }
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.type === "item" &&
          "item" in o
        ) {
          var a = o.item;
          y(t, n, a, e);
          break e;
        }
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.type === "change" &&
          "change" in o &&
          "response" in o
        ) {
          var i = o.change,
            l = o.response;
          v(t, n, i, e, S(l, e));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            o,
        );
      }
    }
    function y(e, t, n, r) {
      k(e, {
        surface: t,
        action: n,
        target_count: r != null ? String(r) : null,
      });
    }
    function C(e) {
      return s[e.column][e.direction];
    }
    function b(e) {
      return u[e.column][e.direction];
    }
    function v(e, t, n, r, o, a) {
      k(e, {
        surface: t,
        action: n,
        target_count: String(r),
        failed_count: String(o),
        is_successful: o === 0,
        error_code: a != null ? String(a) : null,
      });
    }
    function S(e, t) {
      return e != null && e.status === d
        ? e.participants.filter(function (e) {
            var t = e.code;
            return t !== m;
          }).length
        : (e == null ? void 0 : e.status) === c
          ? 0
          : t;
    }
    function R(e, t) {
      if (e == null) return L(t);
      if (e.status !== d) return e.status === c ? null : e.status;
      var n = e.participants.find(function (e) {
        var t = e.code;
        return t !== m;
      });
      return n == null ? null : E(n.code);
    }
    function L(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? e.statusCode
        : e instanceof o("WAWebMiscErrors").ActionError
          ? _
          : p;
    }
    function E(e) {
      var t = Number.parseInt(e, 10);
      return Number.isNaN(t) ? p : t;
    }
    function k(e, t) {
      if (
        o("WAWebABProps").getABPropConfigValue(
          "web_group_member_list_logging_enabled",
        )
      ) {
        var n = o("WAWebGetMaybeChatById").getMaybeChatById(e),
          a = n != null ? I(n) : null;
        r("GroupMemberListInteractionFalcoEvent").log(function () {
          return babelHelpers.extends({}, t, a);
        });
      }
    }
    function I(e) {
      var t,
        n = e.groupMetadata;
      return {
        is_admin:
          (t = n == null ? void 0 : n.participants.iAmAdmin()) != null
            ? t
            : null,
        group_size: n != null ? String(T(n)) : null,
        new_view_enabled: o(
          "WAWebGroupMembersGating",
        ).isGroupMembersViewEnabled(e),
      };
    }
    function T(e) {
      var t = e.size;
      return o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(e) ===
        o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP &&
        t != null &&
        t > 0
        ? t
        : e.participants.length;
    }
    ((l.logGroupMemberListOpen = f),
      (l.logGroupParticipantsFlowOpen = g),
      (l.logGroupParticipantMenuEvent = h),
      (l.logGroupMemberListTap = y),
      (l.getGroupMembersSortTap = C),
      (l.getGroupMembersRequestsSortTap = b),
      (l.logGroupMemberListChange = v),
      (l.countFailedMembers = S),
      (l.getFailedMembersErrorCode = R));
  },
  98,
);
