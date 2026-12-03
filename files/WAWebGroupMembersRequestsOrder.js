__d(
  "WAWebGroupMembersRequestsOrder",
  [
    "WAWebFrontendContactGetters",
    "WAWebGroupAgentParticipant",
    "WAWebGroupMembersSort",
    "WAWebRequestMethodType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e === "member" || e === "added_by"
        ? "ascending"
        : e === "groups_in_common" || e === "requested"
          ? "descending"
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function s(e) {
      return e === "time"
        ? { column: "requested", direction: "descending" }
        : e === "source"
          ? { column: "added_by", direction: "ascending" }
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function u(e) {
      return e == null ||
        (((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.column === "requested" &&
          e.direction === "descending")
        ? "time"
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.column === "added_by" &&
            e.direction === "ascending"
          ? "source"
          : null;
    }
    function c(e, t, n) {
      if (t == null) return e;
      var r = t.column,
        a = t.direction;
      return o("WAWebGroupMembersSort").sortGroupMembersByKey(
        e,
        function (e) {
          return d(r, e, n);
        },
        a,
      );
    }
    function d(e, t, n) {
      var r,
        a = o("WAWebGroupAgentParticipant").isStandardBotProfileGroupAgent(
          t.id,
        );
      return e === "member"
        ? o("WAWebGroupMembersSort").getTextSortKey(
            o("WAWebGroupMembersSort").getGroupMemberSortName(t.contact, n),
          )
        : e === "added_by"
          ? a
            ? null
            : m(t)
          : e === "groups_in_common"
            ? a
              ? null
              : o("WAWebGroupMembersSort").getNumberSortKey(
                  (r = t.contact.commonGroups) == null ? void 0 : r.length,
                )
            : e === "requested"
              ? o("WAWebGroupMembersSort").getNumberSortKey(
                  t.t > 0 ? t.t : null,
                )
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function m(e) {
      var t = e.requestMethod;
      return {
        value: p(t),
        text:
          t === o("WAWebRequestMethodType").RequestMethod.NonAdminAdd
            ? o("WAWebFrontendContactGetters").getFormattedName(
                e.addedByContact,
              )
            : "",
      };
    }
    function p(e) {
      return e === o("WAWebRequestMethodType").RequestMethod.NonAdminAdd
        ? 0
        : e === o("WAWebRequestMethodType").RequestMethod.LinkedGroupJoin
          ? 1
          : e === o("WAWebRequestMethodType").RequestMethod.InviteLink ||
              e === null ||
              e === void 0
            ? 2
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.getGroupMembersRequestsNaturalDirection = e),
      (l.getGroupMembersRequestsOrderSort = s),
      (l.getGroupMembersRequestsOrder = u),
      (l.sortGroupMembersRequests = c));
  },
  98,
);
