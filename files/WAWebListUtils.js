__d(
  "WAWebListUtils",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebChatListVisibilityUtils",
    "WAWebChatMessageSearch",
    "WAWebChatSearchFilters",
    "WAWebConnModel",
    "WAWebCustomerManagerGating",
    "WAWebFrontendChatGetters",
    "WAWebLabelCollection",
    "WAWebLabelConstants",
    "WAWebLabelPillColors",
    "WAWebLeadListConstants",
    "WAWebListsGatingUtils",
    "WAWebMobilePlatforms",
    "WAWebSchemaLabel",
    "cr:34788",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = (e = n("cr:34788")) != null ? e : null,
      m = 20,
      p = 22;
    function _() {
      return o("WAWebListsGatingUtils").isListsChatListRowPillEnabled()
        ? Array.from(
            { length: o("WAWebLabelPillColors").PILL_COLOR_PALETTE_SIZE },
            function (e, t) {
              return o("WAWebLabelPillColors").getDotColor(t);
            },
          )
        : o("WAWebConnModel").Conn.platform ===
            o("WAWebMobilePlatforms").PLATFORMS.SMBI
          ? o("WAWebLabelConstants").IPHONE_LABEL_COLOR_PALETTE
          : o("WAWebLabelConstants").ANDROID_LABEL_COLOR_PALETTE;
    }
    function f(e) {
      var t,
        n = _();
      return (t = n[e]) != null ? t : n[0];
    }
    function g() {
      var e = o("WAWebListsGatingUtils").isListsChatListRowPillEnabled();
      return e
        ? o("WAWebLabelPillColors")
            .getCustomLabelColorIndices()
            .map(function (e) {
              return {
                hexColor: o("WAWebLabelPillColors").getDotColor(e),
                originalIndex: e,
              };
            })
        : _().map(function (e, t) {
            return { hexColor: e, originalIndex: t };
          });
    }
    function h(e, t) {
      var n = parseInt(e.id, 10),
        r = parseInt(t.id, 10);
      return Number.isNaN(n) || Number.isNaN(r) ? 0 : n - r;
    }
    function y(e) {
      e.sort(function (e, t) {
        var n = e.orderIndex - t.orderIndex;
        return n === 0 ? h(e, t) : n;
      });
    }
    var C = o("WAWebChatListVisibilityUtils").createChatListVisibilityPolicy({
      UNREAD: o("WAWebSchemaLabel").ListType.UNREAD,
      GROUPS: o("WAWebSchemaLabel").ListType.GROUPS,
      FAVORITES: o("WAWebSchemaLabel").ListType.FAVORITES,
      COMMUNITY: o("WAWebSchemaLabel").ListType.COMMUNITY,
      MENTIONS_AND_REPLIES: o("WAWebSchemaLabel").ListType.MENTIONS_AND_REPLIES,
      SERVER_ASSIGNED: o("WAWebSchemaLabel").ListType.SERVER_ASSIGNED,
      CHANNELS: o("WAWebSchemaLabel").ListType.CHANNELS,
      AI_HANDOFF: o("WAWebSchemaLabel").ListType.AI_HANDOFF,
      AI_RESPONDING: o("WAWebSchemaLabel").ListType.AI_RESPONDING,
    });
    function b(e) {
      return C.isBuiltInList(e);
    }
    function v(e) {
      return e == null || o("WAWebSchemaLabel").ListType.isValid(e)
        ? !1
        : (o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[Lists] skipped a list of unknown type ",
                  "",
                ])),
              String(e),
            )
            .sendLogs("unknown-list-type-skipped", { sampling: 0.01 }),
          !0);
    }
    function S(e) {
      return (
        e === o("WAWebSchemaLabel").ListType.AI_HANDOFF ||
        e === o("WAWebSchemaLabel").ListType.AI_RESPONDING
      );
    }
    function R(e) {
      return (
        (e == null ? void 0 : e.predefinedId) ===
          o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID &&
        o("WAWebCustomerManagerGating").customerManagerEnabled()
      );
    }
    function L(e) {
      return (
        b(e == null ? void 0 : e.type) ||
        S(e == null ? void 0 : e.type) ||
        R(e) ||
        K(e)
      );
    }
    function E(e) {
      return (
        e.filter === o("WAWebChatSearchFilters").SearchFilters.TO_YOU &&
        e.listId == null
      );
    }
    function k(e, t) {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        (e === o("WAWebSchemaLabel").ListType.CUSTOM ||
          e === o("WAWebSchemaLabel").ListType.PREDEFINED) &&
        t != null
      );
    }
    function I(e) {
      return (
        (b(e) && e !== o("WAWebSchemaLabel").ListType.FAVORITES) ||
        S(e) ||
        e === o("WAWebSchemaLabel").ListType.META_AI_THREAD
      );
    }
    function T(e) {
      return e === o("WAWebSchemaLabel").ListType.UNREAD
        ? s._(/*BTDS*/ "")
        : e === o("WAWebSchemaLabel").ListType.GROUPS
          ? s._(/*BTDS*/ "")
          : e === o("WAWebSchemaLabel").ListType.FAVORITES
            ? s._(/*BTDS*/ "")
            : e === o("WAWebSchemaLabel").ListType.COMMUNITY
              ? s._(/*BTDS*/ "")
              : e === o("WAWebSchemaLabel").ListType.AI_HANDOFF
                ? s._(/*BTDS*/ "")
                : e === o("WAWebSchemaLabel").ListType.AI_RESPONDING
                  ? s._(/*BTDS*/ "")
                  : e === o("WAWebSchemaLabel").ListType.MENTIONS_AND_REPLIES
                    ? s._(/*BTDS*/ "")
                    : e === o("WAWebSchemaLabel").ListType.META_AI_THREAD
                      ? s._(/*BTDS*/ "")
                      : null;
    }
    function D(e) {
      return e === o("WAWebSchemaLabel").ListType.MENTIONS_AND_REPLIES
        ? s._(/*BTDS*/ "")
        : null;
    }
    function x(e) {
      return e === o("WAWebSchemaLabel").ListType.UNREAD
        ? s._(/*BTDS*/ "")
        : e === o("WAWebSchemaLabel").ListType.GROUPS
          ? s._(/*BTDS*/ "")
          : e === o("WAWebSchemaLabel").ListType.FAVORITES
            ? s._(/*BTDS*/ "")
            : e === o("WAWebSchemaLabel").ListType.COMMUNITY
              ? s._(/*BTDS*/ "")
              : e === o("WAWebSchemaLabel").ListType.META_AI_THREAD
                ? s._(/*BTDS*/ "")
                : e === o("WAWebSchemaLabel").ListType.AI_HANDOFF
                  ? s._(/*BTDS*/ "")
                  : e === o("WAWebSchemaLabel").ListType.AI_RESPONDING
                    ? s._(/*BTDS*/ "")
                    : e === o("WAWebSchemaLabel").ListType.MENTIONS_AND_REPLIES
                      ? s._(/*BTDS*/ "")
                      : null;
    }
    function $(e, t) {
      if (I(t)) {
        var n;
        return s._(/*BTDS*/ "", [
          s._param("listName", (n = T(t)) != null ? n : e),
        ]);
      }
      return e;
    }
    function P(e) {
      return e === "AI_HANDOFF"
        ? s._(/*BTDS*/ "").toString()
        : s._(/*BTDS*/ "").toString();
    }
    function N() {
      return o(
        "WAWebLabelCollection",
      ).LabelCollection.getServerAssignedLabelIdMap().size > 0
        ? p
        : m;
    }
    function M() {
      var e = o("WAWebLabelCollection").LabelCollection.countWhere(
        function (e) {
          return e.type === o("WAWebSchemaLabel").ListType.CUSTOM;
        },
      );
      return e >= N();
    }
    function w() {
      var e = N();
      return s._(/*BTDS*/ "", [s._param("max_count", e)]);
    }
    function A() {
      return s._(/*BTDS*/ "");
    }
    function F(e) {
      return typeof e == "function" ? e() : e;
    }
    function O(e, t) {
      if (!t) {
        var n = D(e.listType);
        if (n != null) return n;
      }
      return F(e.getLabel);
    }
    function B(e, t) {
      var n, r, a, i;
      return e.filter === o("WAWebChatSearchFilters").SearchFilters.UNREAD ||
        e.filter === o("WAWebChatSearchFilters").SearchFilters.GROUP ||
        e.filter === o("WAWebChatSearchFilters").SearchFilters.FAVORITES ||
        e.filter === o("WAWebChatSearchFilters").SearchFilters.COMMUNITY ||
        e.filter === o("WAWebChatSearchFilters").SearchFilters.CHANNELS ||
        e.filter === o("WAWebChatSearchFilters").SearchFilters.TO_YOU ||
        e.filter === o("WAWebChatSearchFilters").SearchFilters.META_AI
        ? (n = t.get(String(e.filter))) != null
          ? n
          : 0
        : e.filter === o("WAWebChatSearchFilters").SearchFilters.NETWORK
          ? (r = t.get(W((a = e.orgId) != null ? a : ""))) != null
            ? r
            : 0
          : (i = t.get(String(e.listId))) != null
            ? i
            : 0;
    }
    function W(e) {
      return "network:" + e;
    }
    var q = { channelsPillCount: 0, unreadPillCount: 0 };
    function U(e, t) {
      var n;
      (e === void 0 && (e = q), t === void 0 && (t = []));
      var r = o("WAWebLabelCollection").LabelCollection.toArray(),
        a = new Map(),
        i = 0,
        l = 0,
        s = 0,
        u = 0,
        c = 0,
        m = 0,
        p = e.channelsPillCount;
      return (
        r.forEach(function (e) {
          a.set(e.id, 0);
        }),
        t.forEach(function (e) {
          a.set(W(e), 0);
        }),
        ((n =
          d == null
            ? void 0
            : d.chatsThatMayChangeUnreadCounts(
                o("WAWebChatCollection").ChatCollection.getModelsArray(),
              )) != null
          ? n
          : o("WAWebChatCollection").ChatCollection
        ).forEach(function (e) {
          e.archive ||
            !o("WAWebFrontendChatGetters").getShouldAppearInList(e) ||
            (o("WAWebChatMessageSearch").matchFilter(e, {
              kind: o("WAWebChatSearchFilters").SearchFilters.UNREAD,
            }) && i++,
            o("WAWebChatMessageSearch").matchFilter(e, {
              kind: o("WAWebChatSearchFilters").SearchFilters.TO_YOU,
            }) && c++,
            o("WAWebChatGetters").getHasUnread(e) &&
              (o("WAWebChatMessageSearch").matchFilter(e, {
                kind: o("WAWebChatSearchFilters").SearchFilters.GROUP,
              }) && l++,
              o("WAWebChatMessageSearch").matchFilter(e, {
                kind: o("WAWebChatSearchFilters").SearchFilters.COMMUNITY,
              }) && u++,
              o("WAWebChatMessageSearch").matchFilter(e, {
                kind: o("WAWebChatSearchFilters").SearchFilters.FAVORITES,
              }) && s++,
              o("WAWebChatMessageSearch").matchFilter(e, {
                kind: o("WAWebChatSearchFilters").SearchFilters.META_AI,
              }) && m++,
              t.forEach(function (t) {
                if (
                  o("WAWebChatMessageSearch").matchFilter(e, {
                    kind: o("WAWebChatSearchFilters").SearchFilters.NETWORK,
                    orgId: t,
                  })
                ) {
                  var n,
                    r = W(t);
                  a.set(r, ((n = a.get(r)) != null ? n : 0) + 1);
                }
              }),
              e.labels != null &&
                e.labels.length > 0 &&
                e.labels.forEach(function (e) {
                  var t,
                    n = (t = a.get(e)) != null ? t : 0;
                  a.set(e, n + 1);
                })));
        }),
        a.set(
          String(o("WAWebChatSearchFilters").SearchFilters.UNREAD),
          i + e.unreadPillCount,
        ),
        a.set(String(o("WAWebChatSearchFilters").SearchFilters.GROUP), l),
        a.set(String(o("WAWebChatSearchFilters").SearchFilters.FAVORITES), s),
        a.set(String(o("WAWebChatSearchFilters").SearchFilters.COMMUNITY), u),
        a.set(String(o("WAWebChatSearchFilters").SearchFilters.CHANNELS), p),
        a.set(String(o("WAWebChatSearchFilters").SearchFilters.TO_YOU), c),
        a.set(String(o("WAWebChatSearchFilters").SearchFilters.META_AI), m),
        a
      );
    }
    function V(e) {
      if (e != null)
        switch (e) {
          case o("WAWebChatSearchFilters").SearchFilters.UNREAD:
            return o("WAWebSchemaLabel").ListType.UNREAD;
          case o("WAWebChatSearchFilters").SearchFilters.GROUP:
            return o("WAWebSchemaLabel").ListType.GROUPS;
          case o("WAWebChatSearchFilters").SearchFilters.FAVORITES:
            return o("WAWebSchemaLabel").ListType.FAVORITES;
          case o("WAWebChatSearchFilters").SearchFilters.COMMUNITY:
            return o("WAWebSchemaLabel").ListType.COMMUNITY;
          case o("WAWebChatSearchFilters").SearchFilters.TO_YOU:
            return o("WAWebSchemaLabel").ListType.MENTIONS_AND_REPLIES;
          case o("WAWebChatSearchFilters").SearchFilters.LABELS:
            return o("WAWebSchemaLabel").ListType.CUSTOM;
          default:
            return null;
        }
    }
    function H(e) {
      var t;
      if (
        (e.label != null
          ? (t = o("WAWebLabelCollection").LabelCollection.get(e.label))
          : e.kind ===
              o("WAWebChatSearchFilters").SearchFilters.AI_RESPONDING &&
            (t = o("WAWebLabelCollection")
              .LabelCollection.toArray()
              .find(function (e) {
                return e.type === o("WAWebSchemaLabel").ListType.AI_RESPONDING;
              })),
        t != null && t.name != null)
      ) {
        var n,
          r = T(t.type);
        return {
          listId: t.id,
          listName:
            (n = r == null ? void 0 : r.toString()) != null ? n : t.name,
        };
      }
      return null;
    }
    function G() {
      return s._(/*BTDS*/ "");
    }
    function z() {
      return s._(/*BTDS*/ "");
    }
    var j = "-1004";
    function K(e) {
      return (
        e != null &&
        (e.type === o("WAWebSchemaLabel").ListType.META_AI_THREAD || e.id === j)
      );
    }
    function Q() {
      return r("justknobx")._("7781");
    }
    var X = r("JSResourceForInteraction")(
      "WAWebMetaAiListActionsImpl",
    ).__setRef("WAWebListUtils");
    function Y() {
      return X.load().catch(function () {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[Lists] loading the Meta AI list module failed",
                ])),
            )
            .sendLogs("meta-ai-list-load-failed", { sampling: 0.01 }),
          null
        );
      });
    }
    ((l.getAllLabelColors = _),
      (l.colorIndexToHex = f),
      (l.getSelectableLabelColors = g),
      (l.sortLabels = y),
      (l.isBuiltInList = b),
      (l.skipsListOfUnknownType = v),
      (l.isAiList = S),
      (l.isLeadList = R),
      (l.hasFixedIdentity = L),
      (l.isOverflowOnlyToYouPill = E),
      (l.shouldShowListIcon = k),
      (l.isDisableablePresetList = I),
      (l.getPresetListLocalizedName = T),
      (l.getPresetListShortName = D),
      (l.getPresetListHelperText = x),
      (l.getListDisplayName = $),
      (l.getExpectedAiLabelName = P),
      (l.isListFlowMaxListsCountReached = M),
      (l.getReachMaxLabelCountTextForBizLabelDrawer = w),
      (l.getReachMaxLabelCountText = A),
      (l.resolvePillLabel = F),
      (l.resolvePillLabelForState = O),
      (l.getUnreadChatsCountForFilter = B),
      (l.getListsUnreadChatCountMap = U),
      (l.getListTypeFromFilter = V),
      (l.getManageListInfo = H),
      (l.getLeadStageListName = G),
      (l.getLeadListManagerDisplayName = z),
      (l.META_AI_LIST_ID = j),
      (l.isDeviceLocalList = K),
      (l.isMetaAiListEnabled = Q),
      (l.loadMetaAiList = Y));
  },
  226,
);
