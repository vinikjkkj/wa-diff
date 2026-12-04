__d(
  "WAWebContactsAndGroupsLogging",
  [
    "PeopleTabInteractionFalcoEvent",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsTabSession",
    "WAWebFrontendChatGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 36e5,
      u = "recent",
      c = 0,
      d = new Set(["no_results", "other_matches", "search_jump"]),
      m = { nameAscending: "name", nameDescending: "name_descending" },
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
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_contacts_and_groups_logging_enabled",
        ) && !o("WAWebContactsAndGroupsSampleData").isSampleDataOn()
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
      return [j(e), K(e.pendingRequestCount, f), K(e.adminGroupCount, _)].join(
        ":",
      );
    }
    function k(e) {
      q(
        { action: "impression", surface: "rail", target: j(e) },
        {
          admin_group_count_bucket: K(e.adminGroupCount, _),
          is_group_admin: e.adminGroupCount > 0,
          new_dot_shown: e.hasNewDot,
          pending_request_count_bucket: K(e.pendingRequestCount, f),
        },
      );
    }
    function I(e) {
      var t,
        n = b;
      b = null;
      var r = n != null ? n.adminGroupCount > 0 : null;
      ((y = {
        actionCount: 0,
        depths: new Map(),
        impressions: new Set(),
        isGroupAdmin: r,
        isLogged: v(),
        searchCount: 0,
        searchesByTab: new Map(),
        startedAt: o("WATimeUtils").monotonicTime(),
        thingsToDoShownAt: null,
      }),
        q(
          { action: "open", surface: "page" },
          {
            admin_group_count_bucket:
              n != null ? K(n.adminGroupCount, _) : null,
            contact_count_bucket: K(e.contactCount, g),
            entry_point: n != null ? "rail" : null,
            group_count_bucket: K(e.groupCount, h),
            is_group_admin: r,
            new_dot_shown:
              (t = n == null ? void 0 : n.hasNewDot) != null ? t : null,
            pending_request_count_bucket:
              n != null ? K(n.pendingRequestCount, f) : null,
          },
        ));
    }
    function T() {
      var e = y;
      ((y = null),
        e != null &&
          e.isLogged &&
          (G(e),
          q(
            {
              action: "close",
              durationMs: o("WATimeUtils").monotonicTimeSince(e.startedAt),
              surface: "page",
            },
            { action_count: Q(e.actionCount), is_group_admin: e.isGroupAdmin },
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
        z(e) &&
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
        q(e, {
          is_group_admin:
            e.surface === "things_to_do"
              ? t == null
                ? void 0
                : t.isGroupAdmin
              : null,
        }));
    }
    function P() {
      var e = y;
      return (
        e != null && v() && e.actionCount++,
        {
          isGroupAdmin: e == null ? void 0 : e.isGroupAdmin,
          thingsToDoShownMs: W(),
        }
      );
    }
    function N(e, t) {
      q(e, { is_group_admin: M(e, t) });
    }
    function M(e, t) {
      var n;
      return e.surface !== "things_to_do"
        ? null
        : t != null
          ? t.isGroupAdmin
          : (n = y) == null
            ? void 0
            : n.isGroupAdmin;
    }
    function w(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      t != null &&
        ($(t),
        n.forEach(function (e) {
          var t;
          return q(e, {
            is_group_admin:
              e.surface === "things_to_do"
                ? (t = y) == null
                  ? void 0
                  : t.isGroupAdmin
                : null,
          });
        }));
    }
    function A(e, t, n) {
      var r;
      if (v()) {
        var a = y;
        if (a != null) {
          var i = H(e, t, a);
          if (a.impressions.has(i)) return;
          (a.impressions.add(i),
            e === "things_to_do" &&
              a.thingsToDoShownAt == null &&
              (a.thingsToDoShownAt = o("WATimeUtils").monotonicTime()));
        }
        q(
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
    function F(e, t, n) {
      t != null &&
        e.then(
          function (e) {
            return N({
              action: "group_created",
              isSuccessful: e != null,
              itemCount: n,
              surface: t,
            });
          },
          function () {
            return N({
              action: "group_created",
              isSuccessful: !1,
              itemCount: n,
              surface: t,
            });
          },
        );
    }
    function O(e, t) {
      e != null &&
        N({
          action: "group_created",
          errorCode: c,
          isSuccessful: !1,
          itemCount: t,
          surface: e,
        });
    }
    function B(e) {
      return e.kind === "contact"
        ? "contact_info"
        : o("WAWebFrontendChatGetters").getIsCommunity(e.chat)
          ? "community_info"
          : "group_info";
    }
    function W() {
      var e,
        t = (e = y) == null ? void 0 : e.thingsToDoShownAt;
      return t != null ? o("WATimeUtils").monotonicTimeSince(t) : null;
    }
    function q(e, t) {
      if (v()) {
        var n = p.has(e.surface),
          o = n ? C : null,
          a =
            !n ||
            ((o == null ? void 0 : o.sortMode) != null && o.sortMode !== u);
        r("PeopleTabInteractionFalcoEvent").log(function () {
          var n, r, i, l, s, u;
          return babelHelpers.extends(
            {
              action: e.action,
              chip: (n = o == null ? void 0 : o.chip) != null ? n : null,
              duration_ms: X(e.durationMs),
              error_code: e.errorCode != null ? String(e.errorCode) : null,
              failed_count: Q(e.failedCount),
              is_search: (r = e.isSearch) != null ? r : null,
              is_successful: (i = e.isSuccessful) != null ? i : null,
              item_count: Q(e.itemCount),
              position: a ? Q(e.position) : null,
              sort_mode:
                (l = o == null ? void 0 : o.sortMode) != null ? l : null,
              surface: e.surface,
              target: (s = e.target) != null ? s : null,
              view_mode:
                (u = o == null ? void 0 : o.viewMode) != null ? u : null,
            },
            t,
          );
        });
      }
    }
    function U() {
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
    function V(e, t) {
      var n = y;
      if (!(n == null || !v())) {
        var r = "section_seen:" + e;
        n.impressions.has(r) ||
          (n.impressions.add(r),
          q(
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
    function H(e, t, n) {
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
    function G(e) {
      e.depths.forEach(function (e) {
        var t = e.listName,
          n = e.rowCount,
          r = e.view;
        return q(
          {
            action: "scroll_depth",
            itemCount: n,
            surface: "page",
            target: t != null ? r.chip + "_" + t : r.chip,
          },
          { chip: r.chip, sort_mode: r.sortMode, view_mode: r.viewMode },
        );
      });
    }
    function z(e) {
      var t = e.action,
        n = e.surface;
      return !(n === "details" && t === "open");
    }
    function j(e) {
      var t = e.hasNewDot,
        n = e.pendingRequestCount;
      return n > 0 ? "count" : t ? "new_dot" : "none";
    }
    function K(e, t) {
      var n = t.find(function (t) {
        var n = t.max;
        return e <= n;
      });
      return n != null ? n.name : t[t.length - 1].name;
    }
    function Q(t) {
      return t != null ? String(Math.min(Math.max(0, t), e)) : null;
    }
    function X(e) {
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
      (l.logPeopleOutcome = N),
      (l.logPeopleActions = w),
      (l.logPeopleImpression = A),
      (l.logPeopleGroupCreated = F),
      (l.logPeopleGroupNotStarted = O),
      (l.getPeopleDetailsLogTarget = B),
      (l.getTimeSinceThingsToDoShown = W),
      (l.notePeopleSearchMovedToAll = U),
      (l.logPeopleSectionSeen = V));
  },
  98,
);
