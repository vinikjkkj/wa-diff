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
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "things_to_do:inventory",
      s = 1e3,
      u = 100,
      c = "WAContactsAndGroupsOpenCount",
      d = 36e5,
      m = "recent",
      p = 0,
      _ = new Set(["no_results", "other_matches", "search_jump"]),
      f = {
        groupsInCommon: "groups_in_common",
        groupsInCommonAscending: "groups_in_common_ascending",
        membersAscending: "members_ascending",
        nameAscending: "name",
        nameDescending: "name_descending",
        recentAscending: "recent_ascending",
      },
      g = new Set(["page", "toolbar", "contacts", "groups", "communities"]),
      h = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 1 / 0, name: "21_plus" },
      ],
      y = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 99, name: "21_99" },
        { max: 1 / 0, name: "100_plus" },
      ],
      C = [
        { max: 0, name: "0" },
        { max: 10, name: "1_10" },
        { max: 50, name: "11_50" },
        { max: 200, name: "51_200" },
        { max: 1e3, name: "201_1000" },
        { max: 1 / 0, name: "1001_plus" },
      ],
      b = [
        { max: 0, name: "0" },
        { max: 5, name: "1_5" },
        { max: 20, name: "6_20" },
        { max: 100, name: "21_100" },
        { max: 1 / 0, name: "101_plus" },
      ],
      v = null,
      S = null,
      R = null;
    function L() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_contacts_and_groups_logging_enabled",
      );
    }
    function E(e, t) {
      return e === "all"
        ? "all"
        : typeof t != "string"
          ? e + "_list"
          : t === "all"
            ? e
            : e + "_" + t;
    }
    function k(e) {
      var t;
      return (t = f[e]) != null ? t : e;
    }
    function I(e) {
      R = e;
    }
    function T(e) {
      return [
        le(e),
        se(e.pendingRequestCount, y),
        se(e.adminGroupCount, h),
      ].join(":");
    }
    function D(e) {
      z(
        { action: "impression", surface: "rail", target: le(e) },
        {
          admin_group_count_bucket: se(e.adminGroupCount, h),
          is_group_admin: e.adminGroupCount > 0,
          new_dot_shown: e.hasNewDot,
          pending_request_count_bucket: se(e.pendingRequestCount, y),
          visit_id: null,
        },
      );
    }
    function x(e) {
      var t,
        n = R;
      R = null;
      var a = n != null ? n.adminGroupCount > 0 : null;
      ((v = {
        actionCount: 0,
        firstActionMs: null,
        depths: new Map(),
        impressions: new Set(),
        isGroupAdmin: a,
        isLogged: L(),
        itemNumbers: new Map(),
        searchCount: 0,
        searchesByTab: new Map(),
        seenItems: new Set(),
        startedAt: o("WATimeUtils").monotonicTime(),
        thingsToDoShownAt: null,
        todoDepth: 0,
        visitId: r("WAWebPonyfillsCryptoRandomUUID")(),
      }),
        z(
          { action: "open", itemCount: ne(), surface: "page" },
          {
            admin_group_count_bucket:
              n != null ? se(n.adminGroupCount, h) : null,
            contact_count_bucket: se(e.contactCount, C),
            entry_point: n != null ? "rail" : null,
            group_count_bucket: se(e.groupCount, b),
            is_group_admin: a,
            new_dot_shown:
              (t = n == null ? void 0 : n.hasNewDot) != null ? t : null,
            pending_request_count_bucket:
              n != null ? se(n.pendingRequestCount, y) : null,
          },
        ));
    }
    function $() {
      var e = v;
      ((v = null),
        e != null &&
          e.isLogged &&
          (ae(e),
          oe(e),
          z(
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
              action_count: ue(e.actionCount),
              is_group_admin: e.isGroupAdmin,
              visit_id: e.visitId,
            },
          )),
        (S = null));
    }
    function P(e) {
      var t = v;
      t != null &&
        t.isLogged &&
        z(
          { action: e ? "tab_hidden" : "tab_visible", surface: "page" },
          { is_group_admin: t.isGroupAdmin },
        );
    }
    function N(e) {
      S = e;
    }
    function M(e, t) {
      var n,
        r,
        o,
        a = v,
        i = S;
      if (!(a == null || i == null || !L())) {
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
    function w(e) {
      var t = v;
      (t != null &&
        ie(e) &&
        L() &&
        (re(t),
        e.action === "search" &&
          (t.searchCount++,
          t.searchesByTab.set(
            o(
              "WAWebContactsAndGroupsTabSession",
            ).contactsAndGroupsTabSession.get(),
            t.searchCount,
          ))),
        z(e, {
          is_group_admin:
            e.surface === "things_to_do"
              ? t == null
                ? void 0
                : t.isGroupAdmin
              : null,
        }));
    }
    function A(e) {
      var t,
        n = v;
      return (
        n != null && L() && re(n),
        babelHelpers.extends(
          { isGroupAdmin: n == null ? void 0 : n.isGroupAdmin },
          e != null ? { itemNumber: K(e) } : null,
          {
            thingsToDoShownMs: G(),
            visitId: (t = n == null ? void 0 : n.visitId) != null ? t : null,
          },
        )
      );
    }
    function F(e) {
      var t, n, r;
      return babelHelpers.extends(
        { isGroupAdmin: (t = v) == null ? void 0 : t.isGroupAdmin },
        e != null ? { itemNumber: K(e) } : null,
        {
          thingsToDoShownMs: null,
          visitId:
            (n = (r = v) == null ? void 0 : r.visitId) != null ? n : null,
        },
      );
    }
    function O(e, t) {
      var n, r;
      z(e, {
        is_group_admin: B(e, t),
        visit_id:
          (n = t != null ? t.visitId : (r = v) == null ? void 0 : r.visitId) !=
          null
            ? n
            : null,
      });
    }
    function B(e, t) {
      var n;
      return e.surface !== "things_to_do"
        ? null
        : t != null
          ? t.isGroupAdmin
          : (n = v) == null
            ? void 0
            : n.isGroupAdmin;
    }
    function W(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      t != null &&
        (w(t),
        n.forEach(function (e) {
          var t;
          return z(e, {
            is_group_admin:
              e.surface === "things_to_do"
                ? (t = v) == null
                  ? void 0
                  : t.isGroupAdmin
                : null,
          });
        }));
    }
    function q(e, t, n) {
      var r;
      if (L()) {
        var a = v;
        if (a != null) {
          var i = te(e, t, a);
          if (a.impressions.has(i)) return;
          (a.impressions.add(i),
            e === "things_to_do" &&
              a.thingsToDoShownAt == null &&
              (a.thingsToDoShownAt = o("WATimeUtils").monotonicTime()));
        }
        z(
          { action: "impression", itemCount: n, surface: e, target: t },
          {
            is_group_admin:
              e === "things_to_do"
                ? (r = v) == null
                  ? void 0
                  : r.isGroupAdmin
                : null,
          },
        );
      }
    }
    function U(e, t, n) {
      if (t != null) {
        var r = F();
        e.then(
          function (e) {
            return O(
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
            return O(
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
    function V(e, t) {
      e != null &&
        O({
          action: "group_created",
          errorCode: p,
          isSuccessful: !1,
          itemCount: t,
          surface: e,
        });
    }
    function H(e) {
      return e.kind === "contact"
        ? "contact_info"
        : o("WAWebFrontendChatGetters").getIsCommunity(e.chat)
          ? "community_info"
          : "group_info";
    }
    function G() {
      var e,
        t = (e = v) == null ? void 0 : e.thingsToDoShownAt;
      return t != null ? o("WATimeUtils").monotonicTimeSince(t) : null;
    }
    function z(e, t) {
      var n, a;
      if (L()) {
        var i = g.has(e.surface),
          l = i ? S : null,
          s =
            !i ||
            ((l == null ? void 0 : l.sortMode) != null && l.sortMode !== m),
          u = o("WAWebContactsAndGroupsSampleData").isSampleDataOn(),
          c = (n = (a = v) == null ? void 0 : a.visitId) != null ? n : null;
        r("PeopleTabInteractionFalcoEvent").log(function () {
          var n, r, o, a, i, d;
          return babelHelpers.extends(
            {
              action: e.action,
              chip: (n = l == null ? void 0 : l.chip) != null ? n : null,
              duration_ms: ce(e.durationMs),
              error_code: e.errorCode != null ? String(e.errorCode) : null,
              failed_count: ue(e.failedCount),
              is_sample_data: u,
              is_search: (r = e.isSearch) != null ? r : null,
              is_successful: (o = e.isSuccessful) != null ? o : null,
              item_count: ue(e.itemCount),
              position: s ? ue(e.position) : null,
              sort_mode:
                (a = l == null ? void 0 : l.sortMode) != null ? a : null,
              surface: e.surface,
              target: (i = e.target) != null ? i : null,
              view_mode:
                (d = l == null ? void 0 : l.viewMode) != null ? d : null,
              visit_id: c,
            },
            e.itemNumber != null ? { action_count: ue(e.itemNumber) } : null,
            t,
          );
        });
      }
    }
    function j() {
      var e = v,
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
    function K(e) {
      var t,
        n = v;
      if (n == null || e == null) return null;
      var r = (t = n.itemNumbers.get(e)) != null ? t : n.itemNumbers.size + 1;
      return (n.itemNumbers.set(e, r), r);
    }
    function Q(e, t) {
      return e.itemNumber !== void 0 ? e.itemNumber : X(t, e.visitId);
    }
    function X(e, t) {
      var n;
      return t != null && t === ((n = v) == null ? void 0 : n.visitId)
        ? K(e)
        : null;
    }
    function Y(t) {
      var n = v;
      n == null ||
        !L() ||
        n.impressions.has(e) ||
        (n.impressions.add(e),
        t.forEach(function (e) {
          return z(e, { is_group_admin: n.isGroupAdmin });
        }));
    }
    function J(e, t) {
      var n = v;
      n == null ||
        !L() ||
        n.seenItems.has(e) ||
        (n.seenItems.add(e), z(t, { is_group_admin: n.isGroupAdmin }));
    }
    function Z(e) {
      var t = v;
      t != null && L() && (t.todoDepth = Math.max(t.todoDepth, e));
    }
    function ee(e, t) {
      var n = v;
      if (!(n == null || !L())) {
        var r = "section_seen:" + e;
        n.impressions.has(r) ||
          (n.impressions.add(r),
          z(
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
    function te(e, t, n) {
      var r,
        a,
        i = g.has(e) ? ((r = S) == null ? void 0 : r.chip) : null,
        l =
          e === "page" && _.has(t)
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
    function ne() {
      var e = r("WAWebUserPrefsStore").getUser(c),
        t = typeof e == "number" && e > 0 ? Math.min(Math.floor(e), u) : 0;
      return (t < u && r("WAWebUserPrefsStore").setUser(c, t + 1), t);
    }
    function re(e) {
      var t;
      (e.actionCount++,
        (t = e.firstActionMs) != null ||
          (e.firstActionMs = o("WATimeUtils").monotonicTimeSince(e.startedAt)));
    }
    function oe(e) {
      e.todoDepth > 0 &&
        z(
          {
            action: "scroll_depth",
            itemCount: e.todoDepth,
            surface: "things_to_do",
            target: "recent",
          },
          { is_group_admin: e.isGroupAdmin, visit_id: e.visitId },
        );
    }
    function ae(e) {
      e.depths.forEach(function (t) {
        var n = t.listName,
          r = t.rowCount,
          o = t.view;
        return z(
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
    function ie(e) {
      var t = e.action,
        n = e.surface;
      return !(n === "details" && t === "open");
    }
    function le(e) {
      var t = e.hasNewDot,
        n = e.pendingRequestCount;
      return n > 0 ? "count" : t ? "new_dot" : "none";
    }
    function se(e, t) {
      var n = t.find(function (t) {
        var n = t.max;
        return e <= n;
      });
      return n != null ? n.name : t[t.length - 1].name;
    }
    function ue(e) {
      return e != null ? String(Math.min(Math.max(0, e), s)) : null;
    }
    function ce(e) {
      return e != null ? String(Math.min(Math.max(0, Math.round(e)), d)) : null;
    }
    ((l.isPeopleLoggingEnabled = L),
      (l.getPeopleLogChip = E),
      (l.getPeopleLogSort = k),
      (l.notePeopleRailOpen = I),
      (l.getPeopleRailBadgeKey = T),
      (l.logPeopleRailImpression = D),
      (l.startPeopleVisit = x),
      (l.endPeopleVisit = $),
      (l.logPeopleTabVisibility = P),
      (l.notePeopleLogView = N),
      (l.notePeopleListDepth = M),
      (l.logPeopleAction = w),
      (l.notePeopleTap = A),
      (l.getPeopleVisitContext = F),
      (l.logPeopleOutcome = O),
      (l.logPeopleActions = W),
      (l.logPeopleImpression = q),
      (l.logPeopleGroupCreated = U),
      (l.logPeopleGroupNotStarted = V),
      (l.getPeopleDetailsLogTarget = H),
      (l.getTimeSinceThingsToDoShown = G),
      (l.notePeopleSearchMovedToAll = j),
      (l.getPeopleItemNumber = K),
      (l.getPeopleTapItemNumber = Q),
      (l.getPeopleItemNumberInVisit = X),
      (l.logPeopleInventory = Y),
      (l.logPeopleItemSeen = J),
      (l.notePeopleTodoDepth = Z),
      (l.logPeopleSectionSeen = ee));
  },
  98,
);
