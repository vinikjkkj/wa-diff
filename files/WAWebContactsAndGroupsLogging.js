__d(
  "WAWebContactsAndGroupsLogging",
  [
    "PeopleTabInteractionFalcoEvent",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebContactsAndGroupsSampleData",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 36e5,
      u = "recent",
      c = new Set(["group_created"]),
      d = { nameAscending: "name", nameDescending: "name_descending" },
      m = new Set(["page", "toolbar", "contacts", "groups", "communities"]),
      p = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 1 / 0, name: "21_plus" },
      ],
      _ = [
        { max: 0, name: "0" },
        { max: 1, name: "1" },
        { max: 5, name: "2_5" },
        { max: 20, name: "6_20" },
        { max: 99, name: "21_99" },
        { max: 1 / 0, name: "100_plus" },
      ],
      f = [
        { max: 0, name: "0" },
        { max: 10, name: "1_10" },
        { max: 50, name: "11_50" },
        { max: 200, name: "51_200" },
        { max: 1e3, name: "201_1000" },
        { max: 1 / 0, name: "1001_plus" },
      ],
      g = [
        { max: 0, name: "0" },
        { max: 5, name: "1_5" },
        { max: 20, name: "6_20" },
        { max: 100, name: "21_100" },
        { max: 1 / 0, name: "101_plus" },
      ],
      h = null,
      y = null,
      C = null;
    function b() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_contacts_and_groups_logging_enabled",
        ) && !o("WAWebContactsAndGroupsSampleData").isSampleDataOn()
      );
    }
    function v(e, t) {
      return e === "all"
        ? "all"
        : typeof t != "string"
          ? e + "_list"
          : t === "all"
            ? e
            : e + "_" + t;
    }
    function S(e) {
      var t;
      return (t = d[e]) != null ? t : e;
    }
    function R(e) {
      C = e;
    }
    function L(e) {
      var t,
        n = C;
      C = null;
      var r = n != null ? n.adminGroupCount > 0 : null;
      ((h = {
        actionCount: 0,
        impressions: new Set(),
        isGroupAdmin: r,
        isLogged: b(),
        startedAt: o("WATimeUtils").monotonicTime(),
        thingsToDoShownAt: null,
      }),
        P(
          { action: "open", surface: "page" },
          {
            admin_group_count_bucket:
              n != null ? N(n.adminGroupCount, p) : null,
            contact_count_bucket: N(e.contactCount, f),
            entry_point: n != null ? "rail" : null,
            group_count_bucket: N(e.groupCount, g),
            is_group_admin: r,
            new_dot_shown:
              (t = n == null ? void 0 : n.hasNewDot) != null ? t : null,
            pending_request_count_bucket:
              n != null ? N(n.pendingRequestCount, _) : null,
          },
        ));
    }
    function E() {
      var e = h;
      ((h = null),
        e != null &&
          e.isLogged &&
          P(
            {
              action: "close",
              durationMs: o("WATimeUtils").monotonicTimeSince(e.startedAt),
              surface: "page",
            },
            { action_count: M(e.actionCount), is_group_admin: e.isGroupAdmin },
          ),
        (y = null));
    }
    function k(e) {
      y = e;
    }
    function I(e) {
      var t = h;
      (t != null && !c.has(e.action) && b() && t.actionCount++,
        P(e, {
          is_group_admin:
            e.surface === "things_to_do"
              ? t == null
                ? void 0
                : t.isGroupAdmin
              : null,
        }));
    }
    function T(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      t != null &&
        (I(t),
        n.forEach(function (e) {
          var t;
          return P(e, {
            is_group_admin:
              e.surface === "things_to_do"
                ? (t = h) == null
                  ? void 0
                  : t.isGroupAdmin
                : null,
          });
        }));
    }
    function D(e, t, n) {
      var r, a;
      if (b()) {
        var i = h,
          l = m.has(e) ? ((r = y) == null ? void 0 : r.chip) : null,
          s = e + ":" + t + ":" + (l != null ? l : "");
        if (i != null) {
          if (i.impressions.has(s)) return;
          (i.impressions.add(s),
            e === "things_to_do" &&
              i.thingsToDoShownAt == null &&
              (i.thingsToDoShownAt = o("WATimeUtils").monotonicTime()));
        }
        P(
          { action: "impression", itemCount: n, surface: e, target: t },
          {
            is_group_admin:
              e === "things_to_do"
                ? (a = h) == null
                  ? void 0
                  : a.isGroupAdmin
                : null,
          },
        );
      }
    }
    function x(e, t) {
      t != null &&
        e.then(
          function (e) {
            return I({
              action: "group_created",
              isSuccessful: e != null,
              surface: t,
            });
          },
          function () {
            return I({ action: "group_created", isSuccessful: !1, surface: t });
          },
        );
    }
    function $() {
      var e,
        t = (e = h) == null ? void 0 : e.thingsToDoShownAt;
      return t != null ? o("WATimeUtils").monotonicTimeSince(t) : null;
    }
    function P(e, t) {
      if (b()) {
        var n = m.has(e.surface),
          o = n ? y : null,
          a =
            !n ||
            ((o == null ? void 0 : o.sortMode) != null && o.sortMode !== u);
        r("PeopleTabInteractionFalcoEvent").log(function () {
          var n, r, i, l, s, u;
          return babelHelpers.extends(
            {
              action: e.action,
              chip: (n = o == null ? void 0 : o.chip) != null ? n : null,
              duration_ms: w(e.durationMs),
              error_code: e.errorCode != null ? String(e.errorCode) : null,
              failed_count: M(e.failedCount),
              is_search: (r = e.isSearch) != null ? r : null,
              is_successful: (i = e.isSuccessful) != null ? i : null,
              item_count: M(e.itemCount),
              position: a ? M(e.position) : null,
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
    function N(e, t) {
      var n = t.find(function (t) {
        var n = t.max;
        return e <= n;
      });
      return n != null ? n.name : t[t.length - 1].name;
    }
    function M(t) {
      return t != null ? String(Math.min(Math.max(0, t), e)) : null;
    }
    function w(e) {
      return e != null ? String(Math.min(Math.max(0, Math.round(e)), s)) : null;
    }
    ((l.isPeopleLoggingEnabled = b),
      (l.getPeopleLogChip = v),
      (l.getPeopleLogSort = S),
      (l.notePeopleRailOpen = R),
      (l.startPeopleVisit = L),
      (l.endPeopleVisit = E),
      (l.notePeopleLogView = k),
      (l.logPeopleAction = I),
      (l.logPeopleActions = T),
      (l.logPeopleImpression = D),
      (l.logPeopleGroupCreated = x),
      (l.getTimeSinceThingsToDoShown = $));
  },
  98,
);
