__d(
  "WAWebContactsAndGroupsLogging",
  [
    "PeopleTabInteractionFalcoEvent",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebContactsAndGroupsSampleData",
    "WAWebFrontendChatGetters",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "things_to_do:inventory",
      s = "join_requests_load_failed",
      u = 1e3,
      c = 100,
      d = "WAContactsAndGroupsOpenCount",
      m = 36e5,
      p = "recent",
      _ = 0,
      f = new Set(["no_results", "other_matches", "search_jump"]),
      g = {
        addedBy: "added_by",
        addedByDescending: "added_by_descending",
        detailsDescending: "details_descending",
        groupCount: "group_count",
        groupCountAscending: "group_count_ascending",
        groupsInCommon: "groups_in_common",
        groupsInCommonAscending: "groups_in_common_ascending",
        membersAscending: "members_ascending",
        nameAscending: "name",
        nameDescending: "name_descending",
        newestAscending: "newest_ascending",
        phoneDescending: "phone_descending",
        recentAscending: "recent_ascending",
        roleAscending: "role_ascending",
      },
      h = new Set(["page", "toolbar", "contacts", "groups", "communities"]),
      y = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 1 / 0, name: "21_plus" },
      ],
      C = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 99, name: "21_99" },
        { max: 1 / 0, name: "100_plus" },
      ],
      b = [
        { max: 0, name: "0" },
        { max: 10, name: "1_10" },
        { max: 50, name: "11_50" },
        { max: 200, name: "51_200" },
        { max: 1e3, name: "201_1000" },
        { max: 1 / 0, name: "1001_plus" },
      ],
      v = [
        { max: 0, name: "0" },
        { max: 5, name: "1_5" },
        { max: 20, name: "6_20" },
        { max: 100, name: "21_100" },
        { max: 1 / 0, name: "101_plus" },
      ],
      S = null,
      R = null,
      L = null;
    function E() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_contacts_and_groups_logging_enabled",
      );
    }
    function k(e, t) {
      return e === "all"
        ? "all"
        : typeof t != "string"
          ? e + "_list"
          : t === "all"
            ? e
            : e + "_" + t;
    }
    function I(e) {
      var t;
      return (t = g[e]) != null ? t : e;
    }
    function T(e) {
      L = e;
    }
    function D(e) {
      return [
        se(e),
        ue(e.pendingRequestCount, C),
        ue(e.adminGroupCount, y),
      ].join(":");
    }
    function x(e) {
      j(
        { action: "impression", surface: "rail", target: se(e) },
        {
          admin_group_count_bucket: ue(e.adminGroupCount, y),
          is_group_admin: e.adminGroupCount > 0,
          new_dot_shown: e.hasNewDot,
          pending_request_count_bucket: ue(e.pendingRequestCount, C),
          visit_id: null,
        },
      );
    }
    function $(e) {
      var t,
        n = L;
      L = null;
      var a = n != null ? n.adminGroupCount > 0 : null;
      ((S = {
        actionCount: 0,
        firstActionMs: null,
        depths: new Map(),
        impressions: new Set(),
        isGroupAdmin: a,
        isLogged: E(),
        itemNumbers: new Map(),
        searchCount: 0,
        seenItems: new Set(),
        startedAt: o("WATimeUtils").monotonicTime(),
        thingsToDoShownAt: null,
        todoDepth: 0,
        visitId: r("WAWebPonyfillsCryptoRandomUUID")(),
      }),
        j(
          { action: "open", itemCount: re(), surface: "page" },
          {
            admin_group_count_bucket:
              n != null ? ue(n.adminGroupCount, y) : null,
            contact_count_bucket: ue(e.contactCount, b),
            entry_point: n != null ? "rail" : null,
            group_count_bucket: ue(e.groupCount, v),
            is_group_admin: a,
            new_dot_shown:
              (t = n == null ? void 0 : n.hasNewDot) != null ? t : null,
            pending_request_count_bucket:
              n != null ? ue(n.pendingRequestCount, C) : null,
          },
        ));
    }
    function P() {
      var e = S;
      ((S = null),
        e != null &&
          e.isLogged &&
          (ie(e),
          ae(e),
          j(
            {
              action: "close",
              durationMs: o("WATimeUtils").monotonicTimeSince(e.startedAt),
              itemCount:
                e.firstActionMs != null
                  ? Math.floor(e.firstActionMs / 1e3)
                  : null,
              surface: "page",
            },
            {
              action_count: ce(e.actionCount),
              is_group_admin: e.isGroupAdmin,
              visit_id: e.visitId,
            },
          )),
        (R = null));
    }
    function N(e) {
      var t = S;
      t != null &&
        t.isLogged &&
        j(
          { action: e ? "tab_hidden" : "tab_visible", surface: "page" },
          { is_group_admin: t.isGroupAdmin },
        );
    }
    function M(e) {
      R = e;
    }
    function w(e, t) {
      var n,
        r,
        o,
        a = S,
        i = R;
      if (!(a == null || i == null || !E())) {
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
    function A(e) {
      var t = S;
      (t != null &&
        le(e) &&
        E() &&
        (oe(t), e.action === "search" && t.searchCount++),
        j(e, {
          is_group_admin:
            e.surface === "things_to_do"
              ? t == null
                ? void 0
                : t.isGroupAdmin
              : null,
        }));
    }
    function F(e) {
      var t,
        n = S;
      return (
        n != null && E() && oe(n),
        babelHelpers.extends(
          { isGroupAdmin: n == null ? void 0 : n.isGroupAdmin },
          e != null ? { itemNumber: K(e) } : null,
          {
            thingsToDoShownMs: z(),
            visitId: (t = n == null ? void 0 : n.visitId) != null ? t : null,
          },
        )
      );
    }
    function O(e) {
      var t, n, r;
      return babelHelpers.extends(
        { isGroupAdmin: (t = S) == null ? void 0 : t.isGroupAdmin },
        e != null ? { itemNumber: K(e) } : null,
        {
          thingsToDoShownMs: null,
          visitId:
            (n = (r = S) == null ? void 0 : r.visitId) != null ? n : null,
        },
      );
    }
    function B(e, t) {
      var n, r;
      j(e, {
        is_group_admin: W(e, t),
        visit_id:
          (n = t != null ? t.visitId : (r = S) == null ? void 0 : r.visitId) !=
          null
            ? n
            : null,
      });
    }
    function W(e, t) {
      var n;
      return e.surface !== "things_to_do"
        ? null
        : t != null
          ? t.isGroupAdmin
          : (n = S) == null
            ? void 0
            : n.isGroupAdmin;
    }
    function q(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      t != null &&
        (A(t),
        n.forEach(function (e) {
          var t;
          return j(e, {
            is_group_admin:
              e.surface === "things_to_do"
                ? (t = S) == null
                  ? void 0
                  : t.isGroupAdmin
                : null,
          });
        }));
    }
    function U(e, t, n) {
      var r;
      if (E()) {
        var a = S;
        if (a != null) {
          var i = ne(e, t, a);
          if (a.impressions.has(i)) return;
          (a.impressions.add(i),
            e === "things_to_do" &&
              a.thingsToDoShownAt == null &&
              (a.thingsToDoShownAt = o("WATimeUtils").monotonicTime()));
        }
        j(
          { action: "impression", itemCount: n, surface: e, target: t },
          {
            is_group_admin:
              e === "things_to_do"
                ? (r = S) == null
                  ? void 0
                  : r.isGroupAdmin
                : null,
          },
        );
      }
    }
    function V(e, t, n) {
      if (t != null) {
        var r = O();
        e.then(
          function (e) {
            return B(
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
            return B(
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
    function H(e, t) {
      e != null &&
        B({
          action: "group_created",
          errorCode: _,
          isSuccessful: !1,
          itemCount: t,
          surface: e,
        });
    }
    function G(e) {
      return e.kind === "contact"
        ? "contact_info"
        : o("WAWebFrontendChatGetters").getIsCommunity(e.chat)
          ? "community_info"
          : "group_info";
    }
    function z() {
      var e,
        t = (e = S) == null ? void 0 : e.thingsToDoShownAt;
      return t != null ? o("WATimeUtils").monotonicTimeSince(t) : null;
    }
    function j(e, t) {
      var n, a;
      if (E()) {
        var i = h.has(e.surface),
          l = i ? R : null,
          s =
            !i ||
            ((l == null ? void 0 : l.sortMode) != null && l.sortMode !== p),
          u = o("WAWebContactsAndGroupsSampleData").isSampleDataOn(),
          c = (n = (a = S) == null ? void 0 : a.visitId) != null ? n : null;
        r("PeopleTabInteractionFalcoEvent").log(function () {
          var n, r, o, a, i, d;
          return babelHelpers.extends(
            {
              action: e.action,
              chip: (n = l == null ? void 0 : l.chip) != null ? n : null,
              duration_ms: de(e.durationMs),
              error_code: e.errorCode != null ? String(e.errorCode) : null,
              failed_count: ce(e.failedCount),
              is_sample_data: u,
              is_search: (r = e.isSearch) != null ? r : null,
              is_successful: (o = e.isSuccessful) != null ? o : null,
              item_count: ce(e.itemCount),
              position: s ? ce(e.position) : null,
              sort_mode:
                (a = l == null ? void 0 : l.sortMode) != null ? a : null,
              surface: e.surface,
              target: (i = e.target) != null ? i : null,
              view_mode:
                (d = l == null ? void 0 : l.viewMode) != null ? d : null,
              visit_id: c,
            },
            e.itemNumber != null ? { action_count: ce(e.itemNumber) } : null,
            t,
          );
        });
      }
    }
    function K(e) {
      var t,
        n = S;
      if (n == null || e == null) return null;
      var r = (t = n.itemNumbers.get(e)) != null ? t : n.itemNumbers.size + 1;
      return (n.itemNumbers.set(e, r), r);
    }
    function Q(e, t) {
      return e.itemNumber !== void 0 ? e.itemNumber : X(t, e.visitId);
    }
    function X(e, t) {
      var n;
      return t != null && t === ((n = S) == null ? void 0 : n.visitId)
        ? K(e)
        : null;
    }
    function Y(t) {
      var n = S;
      n == null ||
        !E() ||
        n.impressions.has(e) ||
        (n.impressions.add(e),
        t.forEach(function (e) {
          return j(e, { is_group_admin: n.isGroupAdmin });
        }));
    }
    function J(e, t) {
      var n = S;
      n == null ||
        !E() ||
        n.seenItems.has(e) ||
        (n.seenItems.add(e), j(t, { is_group_admin: n.isGroupAdmin }));
    }
    function Z(e) {
      var t = S;
      t != null && E() && (t.todoDepth = Math.max(t.todoDepth, e));
    }
    function ee() {
      var e = S;
      e == null ||
        !E() ||
        e.impressions.has(s) ||
        (e.impressions.add(s),
        j(
          { action: "impression", surface: "things_to_do", target: s },
          { is_group_admin: e.isGroupAdmin },
        ));
    }
    function te(e, t) {
      var n = S;
      if (!(n == null || !E())) {
        var r = "section_seen:" + e;
        n.impressions.has(r) ||
          (n.impressions.add(r),
          j(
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
    function ne(e, t, n) {
      var r,
        o = h.has(e) ? ((r = R) == null ? void 0 : r.chip) : null,
        a = e === "page" && f.has(t) ? n.searchCount : "";
      return e + ":" + t + ":" + (o != null ? o : "") + ":" + a;
    }
    function re() {
      var e = r("WAWebUserPrefsStore").getUser(d),
        t = typeof e == "number" && e > 0 ? Math.min(Math.floor(e), c) : 0;
      return (t < c && r("WAWebUserPrefsStore").setUser(d, t + 1), t);
    }
    function oe(e) {
      var t;
      (e.actionCount++,
        (t = e.firstActionMs) != null ||
          (e.firstActionMs = o("WATimeUtils").monotonicTimeSince(e.startedAt)));
    }
    function ae(e) {
      e.todoDepth > 0 &&
        j(
          {
            action: "scroll_depth",
            itemCount: e.todoDepth,
            surface: "things_to_do",
            target: "recent",
          },
          { is_group_admin: e.isGroupAdmin, visit_id: e.visitId },
        );
    }
    function ie(e) {
      e.depths.forEach(function (t) {
        var n = t.listName,
          r = t.rowCount,
          o = t.view;
        return j(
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
    function le(e) {
      var t = e.action,
        n = e.surface;
      return !(n === "details" && t === "open");
    }
    function se(e) {
      var t = e.hasNewDot,
        n = e.pendingRequestCount;
      return n > 0 ? "count" : t ? "new_dot" : "none";
    }
    function ue(e, t) {
      var n = t.find(function (t) {
        var n = t.max;
        return e <= n;
      });
      return n != null ? n.name : t[t.length - 1].name;
    }
    function ce(e) {
      return e != null ? String(Math.min(Math.max(0, e), u)) : null;
    }
    function de(e) {
      return e != null ? String(Math.min(Math.max(0, Math.round(e)), m)) : null;
    }
    ((l.isPeopleLoggingEnabled = E),
      (l.getPeopleLogChip = k),
      (l.getPeopleLogSort = I),
      (l.notePeopleRailOpen = T),
      (l.getPeopleRailBadgeKey = D),
      (l.logPeopleRailImpression = x),
      (l.startPeopleVisit = $),
      (l.endPeopleVisit = P),
      (l.logPeopleTabVisibility = N),
      (l.notePeopleLogView = M),
      (l.notePeopleListDepth = w),
      (l.logPeopleAction = A),
      (l.notePeopleTap = F),
      (l.getPeopleVisitContext = O),
      (l.logPeopleOutcome = B),
      (l.logPeopleActions = q),
      (l.logPeopleImpression = U),
      (l.logPeopleGroupCreated = V),
      (l.logPeopleGroupNotStarted = H),
      (l.getPeopleDetailsLogTarget = G),
      (l.getTimeSinceThingsToDoShown = z),
      (l.getPeopleItemNumber = K),
      (l.getPeopleTapItemNumber = Q),
      (l.getPeopleItemNumberInVisit = X),
      (l.logPeopleInventory = Y),
      (l.logPeopleItemSeen = J),
      (l.notePeopleTodoDepth = Z),
      (l.logPeopleJoinRequestsLoadFailed = ee),
      (l.logPeopleSectionSeen = te));
  },
  98,
);
