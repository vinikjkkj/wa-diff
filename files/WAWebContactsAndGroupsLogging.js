__d(
  "WAWebContactsAndGroupsLogging",
  [
    "PeopleTabInteractionFalcoEvent",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsTabSession",
    "WAWebFrontendChatGetters",
    "WAWebPonyfillsCryptoRandomUUID",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 36e5,
      u = "recent",
      c = 0,
      d = new Set(["no_results", "other_matches", "search_jump"]),
      m = {
        groupsInCommon: "groups_in_common",
        groupsInCommonAscending: "groups_in_common_ascending",
        nameAscending: "name",
        nameDescending: "name_descending",
      },
      p = new Set(["page", "toolbar", "contacts", "groups", "communities"]),
      _ = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 1 / 0, name: "21_plus" },
      ],
      f = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 99, name: "21_99" },
        { max: 1 / 0, name: "100_plus" },
      ],
      g = [
        { max: 0, name: "0" },
        { max: 10, name: "1_10" },
        { max: 50, name: "11_50" },
        { max: 200, name: "51_200" },
        { max: 1e3, name: "201_1000" },
        { max: 1 / 0, name: "1001_plus" },
      ],
      h = [
        { max: 0, name: "0" },
        { max: 5, name: "1_5" },
        { max: 20, name: "6_20" },
        { max: 100, name: "21_100" },
        { max: 1 / 0, name: "101_plus" },
      ],
      y = null,
      C = null,
      b = null;
    function v() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_contacts_and_groups_logging_enabled",
      );
    }
    function S(e, t) {
      return e === "all"
        ? "all"
        : typeof t != "string"
          ? e + "_list"
          : t === "all"
            ? e
            : e + "_" + t;
    }
    function R(e) {
      var t;
      return (t = m[e]) != null ? t : e;
    }
    function L(e) {
      b = e;
    }
    function E(e) {
      return [K(e), Q(e.pendingRequestCount, f), Q(e.adminGroupCount, _)].join(
        ":",
      );
    }
    function k(e) {
      U(
        { action: "impression", surface: "rail", target: K(e) },
        {
          admin_group_count_bucket: Q(e.adminGroupCount, _),
          is_group_admin: e.adminGroupCount > 0,
          new_dot_shown: e.hasNewDot,
          pending_request_count_bucket: Q(e.pendingRequestCount, f),
          visit_id: null,
        },
      );
    }
    function I(e) {
      var t,
        n = b;
      b = null;
      var a = n != null ? n.adminGroupCount > 0 : null;
      ((y = {
        actionCount: 0,
        depths: new Map(),
        impressions: new Set(),
        isGroupAdmin: a,
        isLogged: v(),
        searchCount: 0,
        searchesByTab: new Map(),
        startedAt: o("WATimeUtils").monotonicTime(),
        thingsToDoShownAt: null,
        visitId: r("WAWebPonyfillsCryptoRandomUUID")(),
      }),
        U(
          { action: "open", surface: "page" },
          {
            admin_group_count_bucket:
              n != null ? Q(n.adminGroupCount, _) : null,
            contact_count_bucket: Q(e.contactCount, g),
            entry_point: n != null ? "rail" : null,
            group_count_bucket: Q(e.groupCount, h),
            is_group_admin: a,
            new_dot_shown:
              (t = n == null ? void 0 : n.hasNewDot) != null ? t : null,
            pending_request_count_bucket:
              n != null ? Q(n.pendingRequestCount, f) : null,
          },
        ));
    }
    function T() {
      var e = y;
      ((y = null),
        e != null &&
          e.isLogged &&
          (z(e),
          U(
            {
              action: "close",
              durationMs: o("WATimeUtils").monotonicTimeSince(e.startedAt),
              surface: "page",
            },
            {
              action_count: X(e.actionCount),
              is_group_admin: e.isGroupAdmin,
              visit_id: e.visitId,
            },
          )),
        (C = null));
    }
    function D(e) {
      C = e;
    }
    function x(e, t) {
      var n,
        r,
        o,
        a = y,
        i = C;
      if (!(a == null || i == null || !v())) {
        var l =
          i.chip +
          ":" +
          ((n = i.viewMode) != null ? n : "") +
          ":" +
          (t != null ? t : "");
        e >
          ((r = (o = a.depths.get(l)) == null ? void 0 : o.rowCount) != null
            ? r
            : 0) && a.depths.set(l, { listName: t, rowCount: e, view: i });
      }
    }
    function $(e) {
      var t = y;
      (t != null &&
        j(e) &&
        v() &&
        (t.actionCount++,
        e.action === "search" &&
          (t.searchCount++,
          t.searchesByTab.set(
            o(
              "WAWebContactsAndGroupsTabSession",
            ).contactsAndGroupsTabSession.get(),
            t.searchCount,
          ))),
        U(e, {
          is_group_admin:
            e.surface === "things_to_do"
              ? t == null
                ? void 0
                : t.isGroupAdmin
              : null,
        }));
    }
    function P() {
      var e,
        t = y;
      return (
        t != null && v() && t.actionCount++,
        {
          isGroupAdmin: t == null ? void 0 : t.isGroupAdmin,
          thingsToDoShownMs: q(),
          visitId: (e = t == null ? void 0 : t.visitId) != null ? e : null,
        }
      );
    }
    function N() {
      var e, t, n;
      return {
        isGroupAdmin: (e = y) == null ? void 0 : e.isGroupAdmin,
        thingsToDoShownMs: null,
        visitId: (t = (n = y) == null ? void 0 : n.visitId) != null ? t : null,
      };
    }
    function M(e, t) {
      var n, r;
      U(e, {
        is_group_admin: w(e, t),
        visit_id:
          (n = t != null ? t.visitId : (r = y) == null ? void 0 : r.visitId) !=
          null
            ? n
            : null,
      });
    }
    function w(e, t) {
      var n;
      return e.surface !== "things_to_do"
        ? null
        : t != null
          ? t.isGroupAdmin
          : (n = y) == null
            ? void 0
            : n.isGroupAdmin;
    }
    function A(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      t != null &&
        ($(t),
        n.forEach(function (e) {
          var t;
          return U(e, {
            is_group_admin:
              e.surface === "things_to_do"
                ? (t = y) == null
                  ? void 0
                  : t.isGroupAdmin
                : null,
          });
        }));
    }
    function F(e, t, n) {
      var r;
      if (v()) {
        var a = y;
        if (a != null) {
          var i = G(e, t, a);
          if (a.impressions.has(i)) return;
          (a.impressions.add(i),
            e === "things_to_do" &&
              a.thingsToDoShownAt == null &&
              (a.thingsToDoShownAt = o("WATimeUtils").monotonicTime()));
        }
        U(
          { action: "impression", itemCount: n, surface: e, target: t },
          {
            is_group_admin:
              e === "things_to_do"
                ? (r = y) == null
                  ? void 0
                  : r.isGroupAdmin
                : null,
          },
        );
      }
    }
    function O(e, t, n) {
      if (t != null) {
        var r = N();
        e.then(
          function (e) {
            return M(
              {
                action: "group_created",
                isSuccessful: e != null,
                itemCount: n,
                surface: t,
              },
              r,
            );
          },
          function () {
            return M(
              {
                action: "group_created",
                isSuccessful: !1,
                itemCount: n,
                surface: t,
              },
              r,
            );
          },
        );
      }
    }
    function B(e, t) {
      e != null &&
        M({
          action: "group_created",
          errorCode: c,
          isSuccessful: !1,
          itemCount: t,
          surface: e,
        });
    }
    function W(e) {
      return e.kind === "contact"
        ? "contact_info"
        : o("WAWebFrontendChatGetters").getIsCommunity(e.chat)
          ? "community_info"
          : "group_info";
    }
    function q() {
      var e,
        t = (e = y) == null ? void 0 : e.thingsToDoShownAt;
      return t != null ? o("WATimeUtils").monotonicTimeSince(t) : null;
    }
    function U(e, t) {
      var n, a;
      if (v()) {
        var i = p.has(e.surface),
          l = i ? C : null,
          s =
            !i ||
            ((l == null ? void 0 : l.sortMode) != null && l.sortMode !== u),
          c = o("WAWebContactsAndGroupsSampleData").isSampleDataOn(),
          d = (n = (a = y) == null ? void 0 : a.visitId) != null ? n : null;
        r("PeopleTabInteractionFalcoEvent").log(function () {
          var n, r, o, a, i, u;
          return babelHelpers.extends(
            {
              action: e.action,
              chip: (n = l == null ? void 0 : l.chip) != null ? n : null,
              duration_ms: Y(e.durationMs),
              error_code: e.errorCode != null ? String(e.errorCode) : null,
              failed_count: X(e.failedCount),
              is_sample_data: c,
              is_search: (r = e.isSearch) != null ? r : null,
              is_successful: (o = e.isSuccessful) != null ? o : null,
              item_count: X(e.itemCount),
              position: s ? X(e.position) : null,
              sort_mode:
                (a = l == null ? void 0 : l.sortMode) != null ? a : null,
              surface: e.surface,
              target: (i = e.target) != null ? i : null,
              view_mode:
                (u = l == null ? void 0 : l.viewMode) != null ? u : null,
              visit_id: d,
            },
            t,
          );
        });
      }
    }
    function V() {
      var e = y,
        t =
          e == null
            ? void 0
            : e.searchesByTab.get(
                o(
                  "WAWebContactsAndGroupsTabSession",
                ).contactsAndGroupsTabSession.get(),
              );
      e != null && t != null && e.searchesByTab.set("all", t);
    }
    function H(e, t) {
      var n = y;
      if (!(n == null || !v())) {
        var r = "section_seen:" + e;
        n.impressions.has(r) ||
          (n.impressions.add(r),
          U(
            {
              action: "section_seen",
              itemCount: t,
              surface: "things_to_do",
              target: e,
            },
            { is_group_admin: n.isGroupAdmin },
          ));
      }
    }
    function G(e, t, n) {
      var r,
        a,
        i = p.has(e) ? ((r = C) == null ? void 0 : r.chip) : null,
        l =
          e === "page" && d.has(t)
            ? (a = n.searchesByTab.get(
                o(
                  "WAWebContactsAndGroupsTabSession",
                ).contactsAndGroupsTabSession.get(),
              )) != null
              ? a
              : 0
            : "";
      return e + ":" + t + ":" + (i != null ? i : "") + ":" + l;
    }
    function z(e) {
      e.depths.forEach(function (t) {
        var n = t.listName,
          r = t.rowCount,
          o = t.view;
        return U(
          {
            action: "scroll_depth",
            itemCount: r,
            surface: "page",
            target: n != null ? o.chip + "_" + n : o.chip,
          },
          {
            chip: o.chip,
            sort_mode: o.sortMode,
            view_mode: o.viewMode,
            visit_id: e.visitId,
          },
        );
      });
    }
    function j(e) {
      var t = e.action,
        n = e.surface;
      return !(n === "details" && t === "open");
    }
    function K(e) {
      var t = e.hasNewDot,
        n = e.pendingRequestCount;
      return n > 0 ? "count" : t ? "new_dot" : "none";
    }
    function Q(e, t) {
      var n = t.find(function (t) {
        var n = t.max;
        return e <= n;
      });
      return n != null ? n.name : t[t.length - 1].name;
    }
    function X(t) {
      return t != null ? String(Math.min(Math.max(0, t), e)) : null;
    }
    function Y(e) {
      return e != null ? String(Math.min(Math.max(0, Math.round(e)), s)) : null;
    }
    ((l.isPeopleLoggingEnabled = v),
      (l.getPeopleLogChip = S),
      (l.getPeopleLogSort = R),
      (l.notePeopleRailOpen = L),
      (l.getPeopleRailBadgeKey = E),
      (l.logPeopleRailImpression = k),
      (l.startPeopleVisit = I),
      (l.endPeopleVisit = T),
      (l.notePeopleLogView = D),
      (l.notePeopleListDepth = x),
      (l.logPeopleAction = $),
      (l.notePeopleTap = P),
      (l.getPeopleVisitContext = N),
      (l.logPeopleOutcome = M),
      (l.logPeopleActions = A),
      (l.logPeopleImpression = F),
      (l.logPeopleGroupCreated = O),
      (l.logPeopleGroupNotStarted = B),
      (l.getPeopleDetailsLogTarget = W),
      (l.getTimeSinceThingsToDoShown = q),
      (l.notePeopleSearchMovedToAll = V),
      (l.logPeopleSectionSeen = H));
  },
  98,
);
