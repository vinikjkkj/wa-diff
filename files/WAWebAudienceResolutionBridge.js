__d(
  "WAWebAudienceResolutionBridge",
  [
    "WAArrayBufferUtils",
    "WACryptoUtils",
    "WADeepEquals",
    "WAJids",
    "WALongInt",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastProListUtils",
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
      p = 2e4;
    async function _(e, t) {
      if (!v(e, t)) return null;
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
        !S(i, e, t) ||
        s.length !== 0 ||
        l == null ||
        l.index !== n
      )
        return null;
      var u = A(l);
      return u == null ? null : F(u, t);
    }
    async function f(e, t, n) {
      var r = g(e);
      if (r == null || !v(e, t)) return !1;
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
                b(),
                C(),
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
        !S(s.audiences.get(a), e, t)
      )
        return !1;
      for (var d of s.audiences.values())
        if (d.id !== e && !h(d, t, r)) return !1;
      var m = A(c),
        p = m == null ? null : F(m, t);
      return (
        p != null &&
        p.originalRuleJson === n.originalRuleJson &&
        p.savedRecipientLids.length === n.savedRecipientLids.length &&
        p.savedRecipientLids.every(function (e, t) {
          return e.toString() === n.savedRecipientLids[t].toString();
        })
      );
    }
    function g(e) {
      var t = Number(e.split("@")[0]);
      return o("WAJids").validateBroadcastJid(e) != null &&
        Number.isSafeInteger(t)
        ? t
        : null;
    }
    function h(e, t, n) {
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
      if (!R(e.audienceExpression, t))
        return r.includes(t) && new Set(r).size !== r.length
          ? !1
          : e.labels.length !== 1 || e.labels[0] !== t;
      var a = g(e.id);
      return a != null && a < n && L(e.labels, t);
    }
    function y() {
      return o("WAWebSyncdActionUtils")
        .buildIndex(o("WAWebSyncdConst").Actions.BusinessBroadcastList, [])
        .slice(0, -1);
    }
    async function C() {
      var e = o("WAWebSchemaPendingMutations").getPendingMutationsTable(),
        t = await Promise.all([
          e.equalsPrimaryKeys(
            ["action"],
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            { limit: 1 },
          ),
          e.startsWithAnyOf(["index"], [y()], { limit: 1 }),
        ]),
        n = t[0],
        r = t[1];
      return n.length !== 0 || r.length !== 0;
    }
    async function b() {
      var e = o("WAWebSchemaBroadcastMetadata").getBroadcastMetadataTable(),
        t = o("WAWebSchemaSyncActions").getSyncActionsTable(),
        n = y(),
        r = n + "\uFFFF",
        a = m + 1,
        i = 0,
        l = 0,
        s = await Promise.all([
          e.count(),
          e.all({ limit: a }, function (e) {
            return ((i += e.recipients.length), i > p);
          }),
          t.betweenCount(["index"], n, r, { limit: a }),
          t.between(["index"], n, r, { limit: a }, function (e) {
            var t, n;
            return (
              (l +=
                (t = (n = e.binarySyncData) == null ? void 0 : n.byteLength) !=
                null
                  ? t
                  : d + 1),
              l > d
            );
          }),
        ]),
        c = s[0],
        _ = s[1],
        f = s[2],
        g = s[3],
        h = new Map(
          _.map(function (e) {
            return [
              o("WAWebSyncdActionUtils").buildIndex(
                o("WAWebSyncdConst").Actions.BusinessBroadcastList,
                [e.id],
              ),
              e,
            ];
          }),
        ),
        C =
          c <= m &&
          c === _.length &&
          c === h.size &&
          i <= p &&
          l <= d &&
          f <= m &&
          f === g.length &&
          g.every(function (e) {
            return (
              h.has(e.index) &&
              e.action === o("WAWebSyncdConst").Actions.BusinessBroadcastList &&
              e.actionState === o("WAWebSyncdConst").SyncActionState.Success &&
              e.collection === o("WAWebSyncdConst").CollectionName.Regular &&
              e.version === u
            );
          });
      return C ? { audiences: h, synced: g } : null;
    }
    function v(e, t) {
      return (
        o("WAJids").validateBroadcastJid(e) != null &&
        String(e) !== "status@broadcast" &&
        String(e) !== "location@broadcast" &&
        t.length > 0 &&
        t.trim() === t
      );
    }
    function S(e, t, n) {
      return (
        e != null &&
        e.id === t &&
        !o("WAWebBizBroadcastProListUtils").isBizBroadcastProList(
          e.customAudienceFbid,
        ) &&
        R(e.audienceExpression, n) &&
        L(e.labels, n)
      );
    }
    function R(e, t) {
      if (e == null) return !1;
      var n = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(e);
      return Array.isArray(n) && n.length === 1 && n[0] === t;
    }
    function L(e, t) {
      return e.length === 0 || (e.length === 1 && e[0] === t);
    }
    function E(e, t, n) {
      var r = A(e, "explicit"),
        a = r == null ? void 0 : r.audienceExpression;
      return (
        w(n) &&
        g(t.id) != null &&
        e.index ===
          o("WAWebSyncdActionUtils").buildIndex(
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            [t.id],
          ) &&
        r != null &&
        a != null &&
        k(r, t) &&
        D(a, t, n)
      );
    }
    function k(e, t) {
      var n;
      return (
        e.deleted !== !0 &&
        e.$$unknownFieldCount === 0 &&
        e.labelIds.length === 0 &&
        o("WADeepEquals").deepEqual(t.labels, []) &&
        (((n = e.customAudienceFbid) == null ? void 0 : n.trim()) || void 0) ===
          t.customAudienceFbid &&
        I(e.participants, t)
      );
    }
    function I(e, t) {
      var n,
        r = t.audienceExpression,
        a = Array.from((n = O(e)) != null ? n : [], String);
      return (
        r.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        a.length === e.length &&
        T(r.userJids, a) &&
        T(t.recipients, a)
      );
    }
    function T(e, t) {
      return (
        Array.isArray(e) &&
        e.length === t.length &&
        new Set(e).size === t.length &&
        new Set([].concat(t, e)).size === t.length
      );
    }
    function D(e, t, n) {
      var a = t.audienceExpression,
        i = r("tryParseJSONMixed")(e);
      return (
        a.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        $(e, i) &&
        x(i, a) &&
        (P(i, a) || M(i, a, n))
      );
    }
    function x(e, t) {
      return (
        e != null &&
        typeof e == "object" &&
        "type" in e &&
        e.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        (!("userJids" in e) || T(e.userJids, t.userJids)) &&
        (!("params" in e) ||
          JSON.stringify(e.params) === JSON.stringify(t.params))
      );
    }
    function $(e, t) {
      var n,
        r =
          (n = e.match(/\"(?:[^\"\\]|\\.)*\"|[^\"\t\n\r ]+/g)) == null
            ? void 0
            : n.join("");
      return r === JSON.stringify(t);
    }
    function P(e, t) {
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
          N(e, n))
      );
    }
    function N(e, t) {
      var n =
        e != null && typeof e == "object" && "user_jids" in e && e.user_jids;
      return (
        T(n, t) &&
        o("WADeepEquals").deepEqual(e, {
          excludedJids: [],
          type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT,
          user_jids: n,
        })
      );
    }
    function M(e, t, n) {
      var r,
        a = (r = t.params) == null ? void 0 : r.retiredFromLabelID,
        i = { retiredFromLabelID: a };
      return (
        a != null &&
        w(a) &&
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
    function w(e) {
      var t = Number(e);
      return t > 0 && Number.isSafeInteger(t) && String(t) === e;
    }
    function A(t, n) {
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
    function F(e, t) {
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
        !L(e.labelIds, t) ||
        a == null ||
        !R(o("WAWebAudienceExpressionTypes").parseAudienceExpressionJson(a), t)
      )
        return null;
      var l = O(i);
      return l == null ? null : { originalRuleJson: a, savedRecipientLids: l };
    }
    function O(e) {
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
      (l.readCoreInboxListLink = _),
      (l.isCurrentCoreInboxListLink = f),
      (l.isUnrelatedExplicitBroadcastSet = E));
  },
  98,
);
