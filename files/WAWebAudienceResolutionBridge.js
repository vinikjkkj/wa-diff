__d(
  "WAWebAudienceResolutionBridge",
  [
    "WAArrayBufferUtils",
    "WACryptoUtils",
    "WADeepEquals",
    "WAJids",
    "WALongInt",
    "WAWeb-dexie",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastProListUtils",
    "WAWebLidAwareContactsDB",
    "WAWebModelStorageUtils",
    "WAWebProtobufSyncAction.pb",
    "WAWebSchemaBroadcastMetadata",
    "WAWebSchemaChat",
    "WAWebSchemaLabelAssociation",
    "WAWebSchemaPendingMutations",
    "WAWebSchemaSyncActions",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdDb",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "decodeProtobuf",
    "shallowArrayEqual",
    "tryParseJSONMixed",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["$$unknownFieldCount", "businessBroadcastListAction", "timestamp"];
    async function s() {
      var e = await o("WAWebSchemaLabelAssociation")
          .getLabelAssociationTable()
          .all(),
        t = new Map();
      for (var n of e)
        if (
          n.type === o("WAWebSchemaLabelAssociation").LabelAssociationType.Jid
        ) {
          var r;
          t.set(n.labelId, ((r = t.get(n.labelId)) != null ? r : 0) + 1);
        }
      var a = null,
        i = 0;
      for (var l of t) {
        var s = l[0],
          u = l[1];
        u > i && ((i = u), (a = s));
      }
      return a;
    }
    var u = 1,
      c = 7,
      d = 4 * 1024 * 1024,
      m = 200,
      p = 4096,
      _ = 2e4;
    async function f(e, t) {
      if (!N(e, t)) return null;
      var n = o("WAWebSyncdActionUtils").buildIndex(
          o("WAWebSyncdConst").Actions.BusinessBroadcastList,
          [e],
        ),
        r = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["chat", "broadcast-metadata", "sync-actions", "pending-mutations"],
            function () {
              return Promise.all([
                o("WAWebSchemaChat").getChatTable().get(e),
                o("WAWebSchemaBroadcastMetadata")
                  .getBroadcastMetadataTable()
                  .get(e),
                o("WAWebSyncdDb").getSyncAction(n),
                o("WAWebSyncdDb").getPendingMutationsRowsByIndex(["index"], n),
              ]);
            },
            "readCoreInboxListLink",
          ),
        a = r[0],
        i = r[1],
        l = r[2],
        s = r[3];
      if (
        (a == null ? void 0 : a.id) !== e ||
        !M(i, e, t) ||
        s.length !== 0 ||
        l == null ||
        l.index !== n
      )
        return null;
      var u = K(l);
      return u == null ? null : Q(u, t);
    }
    async function g(e, t, n) {
      var r = T(e);
      if (r == null || !N(e, t)) return !1;
      var a = o("WAWebSyncdActionUtils").buildIndex(
          o("WAWebSyncdConst").Actions.BusinessBroadcastList,
          [e],
        ),
        i = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["chat", "broadcast-metadata", "sync-actions", "pending-mutations"],
            function () {
              return Promise.all([
                o("WAWebSchemaChat").getChatTable().get(e),
                P(),
                $(),
              ]);
            },
            "isCurrentCoreInboxListLink",
          ),
        l = i[0],
        s = i[1],
        u = i[2],
        c =
          s == null
            ? void 0
            : s.synced.find(function (e) {
                return e.index === a;
              });
      if (
        u ||
        (l == null ? void 0 : l.id) !== e ||
        s == null ||
        c == null ||
        !M(s.audiences.get(a), e, t)
      )
        return !1;
      for (var d of s.audiences.values())
        if (d.id !== e && !D(d, t, r)) return !1;
      var m = K(c),
        p = m == null ? null : Q(m, t);
      return (
        p != null &&
        p.originalRuleJson === n.originalRuleJson &&
        p.savedRecipientLids.length === n.savedRecipientLids.length &&
        p.savedRecipientLids.every(function (e, t) {
          return e.toString() === n.savedRecipientLids[t].toString();
        })
      );
    }
    async function h(e, t) {
      var n = r("WAWeb-dexie").currentTransaction;
      return (
        n != null &&
        typeof n == "object" &&
        y(n) &&
        T(e) != null &&
        j(t) &&
        (await C(e, t))
      );
    }
    function y(e) {
      var t = e.active,
        n = e.db,
        a = e.mode,
        i = e.storeNames,
        l = t === !0 && a === "readwrite",
        s =
          n instanceof r("WAWeb-dexie") &&
          n.name === o("WAWebModelStorageUtils").DATABASE_NAME;
      return (
        l &&
        s &&
        Array.isArray(i) &&
        i.includes("chat") &&
        i.includes("contact") &&
        i.includes("broadcast-metadata") &&
        i.includes("sync-actions") &&
        i.includes("pending-mutations")
      );
    }
    async function C(e, t) {
      var n = await Promise.all([
          o("WAWebSchemaChat").getChatTable().get(e),
          r("WAWebLidAwareContactsDB").get(e),
          P("creation"),
          b(),
        ]),
        a = n[0],
        i = n[1],
        l = n[2],
        s = n[3];
      return (
        a == null &&
        i == null &&
        l != null &&
        s.complete &&
        s.listCount === l.synced.length &&
        l.synced.length === l.audiences.size &&
        (await v(e, t, l, s))
      );
    }
    async function b() {
      var e = o("WAWebSchemaSyncActions").getSyncActionsTable(),
        t = o("WAWebSchemaPendingMutations").getPendingMutationsTable(),
        n = p + 1,
        r = o("WAWebSyncdConst").Actions.BusinessBroadcastList,
        a = await Promise.all([
          e.equalsPrimaryKeys(["action"], r, { limit: m + 1 }),
          t.equalsPrimaryKeys(["action"], r, { limit: 1 }),
          e.count(),
          e.allKeys({ limit: n, returnKeyType: "primary_key" }),
          t.count(),
          t.allKeys({ index: ["index"], limit: n, returnKeyType: "keys" }),
        ]),
        i = a[0],
        l = a[1],
        s = a[2],
        u = a[3],
        c = a[4],
        d = a[5],
        _ =
          l.length === 0 &&
          s <= p &&
          u.length === s &&
          c <= p &&
          d.length === c;
      return { complete: _, keys: u, listCount: i.length, pendingKeys: d };
    }
    async function v(e, t, n, r) {
      var a = r.keys,
        i = r.pendingKeys,
        l = new Set(a),
        s = [];
      for (var u of n.synced) {
        var c = n.audiences.get(u.index);
        if (c == null || c.id === e || !l.delete(u.index) || !R(c, u, t))
          return !1;
        s.push(c.id);
      }
      return (
        Array.from(l).concat(i).every(S) &&
        (await o("WAWebSchemaChat").getChatTable().anyOfPrimaryKeys(["id"], s))
          .length === s.length
      );
    }
    function S(e) {
      var t = r("tryParseJSONMixed")(e);
      return (
        Array.isArray(t) &&
        typeof t[0] == "string" &&
        t[0].length > 0 &&
        t[0].trim() === t[0] &&
        t[0] !== String(o("WAWebSyncdConst").Actions.BusinessBroadcastList)
      );
    }
    function R(e, t, n) {
      if (
        e.audienceExpression.type ===
        o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT
      )
        return F(t, e, n);
      var r = K(t),
        a = r == null ? void 0 : r.audienceExpression;
      return (
        T(e.id) != null &&
        r != null &&
        a != null &&
        L(r, e) &&
        E(e, r, n) &&
        k(a, e.audienceExpression)
      );
    }
    function L(e, t) {
      var n,
        r = e.participants,
        o = r.length === 0 || X(r) != null;
      return (
        o &&
        e.deleted !== !0 &&
        e.$$unknownFieldCount === 0 &&
        (((n = e.customAudienceFbid) == null ? void 0 : n.trim()) || void 0) ===
          t.customAudienceFbid
      );
    }
    function E(e, t, n) {
      var a = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(
        e.audienceExpression,
      );
      return (
        Array.isArray(a) &&
        !a.includes(n) &&
        Array.isArray(e.labels) &&
        r("shallowArrayEqual")(e.labels, a) &&
        (t.labelIds.length === 0 || r("shallowArrayEqual")(t.labelIds, a))
      );
    }
    function k(e, t) {
      var n = r("tryParseJSONMixed")(e),
        a = o("WAWebAudienceExpressionTypes").parseAudienceExpressionJson(e);
      return (
        I(t) &&
        a != null &&
        I(a) &&
        V(e, n) &&
        (o("WADeepEquals").deepEqual(n, t) ||
          o("WADeepEquals").deepEqual(
            n,
            babelHelpers.extends({}, t, { excludedJids: [] }),
          ))
      );
    }
    function I(e) {
      var t = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(e);
      return (
        Array.isArray(t) &&
        t.length > 0 &&
        t.every(j) &&
        new Set(t).size === t.length &&
        o("WADeepEquals").deepEqual(
          e,
          o("WAWebAudienceExpressionTypes").createLabelPredicateExpression(t),
        )
      );
    }
    function T(e) {
      var t = Number(e.split("@")[0]);
      return o("WAJids").validateBroadcastJid(e) != null &&
        Number.isSafeInteger(t)
        ? t
        : null;
    }
    function D(e, t, n) {
      if (
        o("WAWebBizBroadcastProListUtils").isBizBroadcastProList(
          e.customAudienceFbid,
        )
      )
        return !0;
      var r = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(
        e.audienceExpression,
      );
      if (!Array.isArray(r) || !Array.isArray(e.labels)) return !1;
      if (!w(e.audienceExpression, t))
        return r.includes(t) && new Set(r).size !== r.length
          ? !1
          : e.labels.length !== 1 || e.labels[0] !== t;
      var a = T(e.id);
      return a != null && a < n && A(e.labels, t);
    }
    function x() {
      return o("WAWebSyncdActionUtils")
        .buildIndex(o("WAWebSyncdConst").Actions.BusinessBroadcastList, [])
        .slice(0, -1);
    }
    async function $() {
      var e = o("WAWebSchemaPendingMutations").getPendingMutationsTable(),
        t = await Promise.all([
          e.equalsPrimaryKeys(
            ["action"],
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            { limit: 1 },
          ),
          e.startsWithAnyOf(["index"], [x()], { limit: 1 }),
        ]),
        n = t[0],
        r = t[1];
      return n.length !== 0 || r.length !== 0;
    }
    async function P(e) {
      e === void 0 && (e = "ownership");
      var t = o("WAWebSchemaBroadcastMetadata").getBroadcastMetadataTable(),
        n = o("WAWebSchemaSyncActions").getSyncActionsTable(),
        r = x(),
        a = r + "\uFFFF",
        i = m + 1,
        l = 0,
        s = 0,
        p = await Promise.all([
          t.count(),
          t.all({ limit: i }, function (e) {
            return ((l += e.recipients.length), l > _);
          }),
          n.betweenCount(["index"], r, a, { limit: i }),
          n.between(["index"], r, a, { limit: i }, function (e) {
            var t, n;
            return (
              (s +=
                (t = (n = e.binarySyncData) == null ? void 0 : n.byteLength) !=
                null
                  ? t
                  : d + 1),
              s > d
            );
          }),
        ]),
        f = p[0],
        g = p[1],
        h = p[2],
        y = p[3],
        C = new Map(
          g.map(function (e) {
            return [
              o("WAWebSyncdActionUtils").buildIndex(
                o("WAWebSyncdConst").Actions.BusinessBroadcastList,
                [e.id],
              ),
              e,
            ];
          }),
        ),
        b =
          f <= m &&
          f === g.length &&
          f === C.size &&
          l <= _ &&
          s <= d &&
          h <= m &&
          h === y.length &&
          y.every(function (t) {
            return (
              C.has(t.index) &&
              t.action === o("WAWebSyncdConst").Actions.BusinessBroadcastList &&
              t.actionState === o("WAWebSyncdConst").SyncActionState.Success &&
              t.collection === o("WAWebSyncdConst").CollectionName.Regular &&
              (t.version === u || (e === "creation" && t.version === c))
            );
          });
      return b ? { audiences: C, synced: y } : null;
    }
    function N(e, t) {
      return (
        o("WAJids").validateBroadcastJid(e) != null &&
        String(e) !== "status@broadcast" &&
        String(e) !== "location@broadcast" &&
        t.length > 0 &&
        t.trim() === t
      );
    }
    function M(e, t, n) {
      return (
        e != null &&
        e.id === t &&
        !o("WAWebBizBroadcastProListUtils").isBizBroadcastProList(
          e.customAudienceFbid,
        ) &&
        w(e.audienceExpression, n) &&
        A(e.labels, n)
      );
    }
    function w(e, t) {
      if (e == null) return !1;
      var n = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(e);
      return Array.isArray(n) && n.length === 1 && n[0] === t;
    }
    function A(e, t) {
      return e.length === 0 || (e.length === 1 && e[0] === t);
    }
    function F(e, t, n) {
      var r = K(e, "explicit"),
        a = r == null ? void 0 : r.audienceExpression;
      return (
        j(n) &&
        T(t.id) != null &&
        e.index ===
          o("WAWebSyncdActionUtils").buildIndex(
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            [t.id],
          ) &&
        r != null &&
        a != null &&
        O(r, t) &&
        q(a, t, n)
      );
    }
    function O(e, t) {
      var n;
      return (
        e.deleted !== !0 &&
        e.$$unknownFieldCount === 0 &&
        e.labelIds.length === 0 &&
        o("WADeepEquals").deepEqual(t.labels, []) &&
        (((n = e.customAudienceFbid) == null ? void 0 : n.trim()) || void 0) ===
          t.customAudienceFbid &&
        B(e.participants, t)
      );
    }
    function B(e, t) {
      var n,
        r = t.audienceExpression,
        a = Array.from((n = X(e)) != null ? n : [], String);
      return (
        r.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        a.length === e.length &&
        W(r.userJids, a) &&
        W(t.recipients, a)
      );
    }
    function W(e, t) {
      return (
        Array.isArray(e) &&
        e.length === t.length &&
        new Set(e).size === t.length &&
        new Set([].concat(t, e)).size === t.length
      );
    }
    function q(e, t, n) {
      var a = t.audienceExpression,
        i = r("tryParseJSONMixed")(e);
      return (
        a.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        V(e, i) &&
        U(i, a) &&
        (H(i, a) || z(i, a, n))
      );
    }
    function U(e, t) {
      return (
        e != null &&
        typeof e == "object" &&
        "type" in e &&
        e.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        (!("userJids" in e) || W(e.userJids, t.userJids)) &&
        (!("params" in e) ||
          JSON.stringify(e.params) === JSON.stringify(t.params))
      );
    }
    function V(e, t) {
      var n,
        r =
          (n = e.match(/\"(?:[^\"\\]|\\.)*\"|[^\"\t\n\r ]+/g)) == null
            ? void 0
            : n.join("");
      return r === JSON.stringify(t);
    }
    function H(e, t) {
      var n = t.userJids,
        r = o("WAWebAudienceExpressionTypes").createExplicitExpression(n);
      return (
        o("WADeepEquals").deepEqual(t, r) &&
        (o("WADeepEquals").deepEqual(e, r) ||
          o("WADeepEquals").deepEqual(
            e,
            babelHelpers.extends({}, r, { excludedJids: [] }),
          ) ||
          (n.length === 0 &&
            o("WADeepEquals").deepEqual(e, {
              type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT,
            })) ||
          G(e, n))
      );
    }
    function G(e, t) {
      var n =
        e != null && typeof e == "object" && "user_jids" in e && e.user_jids;
      return (
        W(n, t) &&
        o("WADeepEquals").deepEqual(e, {
          excludedJids: [],
          type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT,
          user_jids: n,
        })
      );
    }
    function z(e, t, n) {
      var r,
        a = (r = t.params) == null ? void 0 : r.retiredFromLabelID,
        i = { retiredFromLabelID: a };
      return (
        a != null &&
        j(a) &&
        a !== n &&
        o("WADeepEquals").deepEqual(
          t,
          babelHelpers.extends(
            {},
            o("WAWebAudienceExpressionTypes").createExplicitExpression([]),
            { params: i },
          ),
        ) &&
        o("WADeepEquals").deepEqual(e, {
          excludedJids: [],
          params: i,
          type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT,
          user_jids: [],
        })
      );
    }
    function j(e) {
      var t = Number(e);
      return t > 0 && Number.isSafeInteger(t) && String(t) === e;
    }
    function K(t, n) {
      n === void 0 && (n = "ownership");
      var r = n === "explicit" && t.version === c;
      if (
        t.action !== o("WAWebSyncdConst").Actions.BusinessBroadcastList ||
        t.collection !== o("WAWebSyncdConst").CollectionName.Regular ||
        t.actionState !== o("WAWebSyncdConst").SyncActionState.Success ||
        (t.version !== u && !r)
      )
        return null;
      var a = o("decodeProtobuf").decodeProtobuf(
        o("WAWebProtobufSyncAction.pb").SyncActionDataSpec,
        t.binarySyncData,
      );
      if (
        a.$$unknownFieldCount !== 0 ||
        a.index == null ||
        !o("WACryptoUtils").arrayBuffersEqual(
          a.index,
          o("WAArrayBufferUtils").stringToArrayBuffer(t.index),
        ) ||
        a.version !== t.version ||
        a.value == null
      )
        return null;
      var i = a.value,
        l = i.$$unknownFieldCount,
        s = i.businessBroadcastListAction,
        d = i.timestamp,
        m = babelHelpers.objectWithoutPropertiesLoose(i, e);
      return l === 0 &&
        o("WALongInt").maybeNumberOrThrowIfTooLarge(d) === t.timestamp &&
        Object.keys(m).length === 0
        ? s
        : null;
    }
    function Q(e, t) {
      var n,
        r,
        a = e.audienceExpression,
        i = e.participants;
      if (
        e.$$unknownFieldCount !== 0 ||
        e.deleted === !0 ||
        ((n = (r = e.customAudienceFbid) == null ? void 0 : r.trim().length) !=
        null
          ? n
          : 0) > 0 ||
        !A(e.labelIds, t) ||
        a == null ||
        !w(o("WAWebAudienceExpressionTypes").parseAudienceExpressionJson(a), t)
      )
        return null;
      var l = X(i);
      return l == null ? null : { originalRuleJson: a, savedRecipientLids: l };
    }
    function X(e) {
      var t = o("WAWebUserUtils").getMeLidUserOrThrow().toString(),
        n = new Set();
      for (var r of e) {
        var a = r.$$unknownFieldCount,
          i = r.lidJid,
          l = o("WAJids").validateLidUserJid(i);
        if (a !== 0 || l == null || l === t || n.has(l)) return null;
        n.add(l);
      }
      return n.size === 0
        ? null
        : Array.from(n, function (e) {
            return o("WAWebWidFactory").createUserLidOrThrow(e);
          });
    }
    ((l.findLargestLabelId = s),
      (l.readCoreInboxListLink = f),
      (l.isCurrentCoreInboxListLink = g),
      (l.canCreateCoreInboxListLinkInTransaction = h),
      (l.isUnrelatedExplicitBroadcastSet = F));
  },
  98,
);
