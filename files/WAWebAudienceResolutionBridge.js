__d(
  "WAWebAudienceResolutionBridge",
  [
    "WAArrayBufferUtils",
    "WACryptoUtils",
    "WADeepEquals",
    "WAJids",
    "WALongInt",
    "WAWeb-dexie",
    "WAWebABProps",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastInboxListRecipients",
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
    async function f(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "smbw_bb_audience_picker_inbox_lists_enabled",
      )
        ? o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              Array.from(
                o("WAWebBizBroadcastInboxListRecipients")
                  .CORE_INBOX_LIST_SOURCE_STORES,
              ),
              function () {
                return o(
                  "WAWebBizBroadcastInboxListRecipients",
                ).readCoreInboxListSourceInTransaction(e);
              },
              "readCoreInboxListSource",
            )
        : null;
    }
    async function g(e) {
      return e.length === 0 ||
        !o("WAWebABProps").getABPropConfigValue(
          "smbw_bb_audience_picker_inbox_lists_enabled",
        )
        ? []
        : o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              [].concat(
                o("WAWebBizBroadcastInboxListRecipients")
                  .CORE_INBOX_LIST_SOURCE_STORES,
                ["broadcast-metadata", "sync-actions", "pending-mutations"],
              ),
              async function () {
                var t = (await B()) ? null : await W(),
                  n = await Promise.all(
                    Array.from(new Set(e), async function (e) {
                      var n = await o(
                        "WAWebBizBroadcastInboxListRecipients",
                      ).readCoreInboxListSourceInTransaction(e);
                      if (n == null) return null;
                      var r = await R(t, e);
                      return {
                        broadcastJid: r == null ? void 0 : r.broadcastJid,
                        isFavorites: n.isFavorites,
                        listId: e,
                        name: n.name,
                        recipientCount: n.recipientLids.length,
                      };
                    }),
                  );
                return n.filter(Boolean);
              },
              "readCoreInboxListSummaries",
            );
    }
    async function h(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          [].concat(
            o("WAWebBizBroadcastInboxListRecipients")
              .CORE_INBOX_LIST_SOURCE_STORES,
            ["broadcast-metadata", "sync-actions"],
          ),
          async function () {
            var t = await Promise.all(
              e.map(async function (e) {
                var t = e.broadcastJid,
                  n = e.recipientJids,
                  r = e.recipientsCount,
                  a = await o("WAWebSchemaBroadcastMetadata")
                    .getBroadcastMetadataTable()
                    .get(t);
                if (
                  a == null ||
                  o("WAWebAudienceExpressionTypes").isRetiredInboxListAudience(
                    a.audienceExpression,
                  )
                )
                  return !1;
                var i = await G(a);
                if (i == null) return !0;
                var l = await o(
                  "WAWebBizBroadcastInboxListRecipients",
                ).readCoreInboxListSourceInTransaction(i);
                return (
                  l != null &&
                  r === n.length &&
                  J(
                    n,
                    l.recipientLids.map(function (e) {
                      return e.toString();
                    }),
                  )
                );
              }),
            );
            return t.every(Boolean);
          },
          "areCoreInboxListAudienceSnapshotsCurrent",
        );
    }
    async function y(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["broadcast-metadata", "sync-actions"],
          async function () {
            return G(
              await o("WAWebSchemaBroadcastMetadata")
                .getBroadcastMetadataTable()
                .get(e),
            );
          },
          "readLinkedCoreInboxListId",
        );
    }
    async function C(e, t) {
      if (!q(e, t)) return null;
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
        !U(i, e, t) ||
        s.length !== 0 ||
        l == null ||
        l.index !== n
      )
        return null;
      var u = ie(l);
      return u == null ? null : le(u, t);
    }
    async function b(e, t, n) {
      var r = w(e);
      if (r == null || !q(e, t)) return !1;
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
                W(),
                B(),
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
        !U(s.audiences.get(a), e, t) ||
        !A(s, e, t, r)
      )
        return !1;
      var d = ie(c),
        m = d == null ? null : le(d, t);
      return (
        m != null &&
        m.originalRuleJson === n.originalRuleJson &&
        m.savedRecipientLids.length === n.savedRecipientLids.length &&
        m.savedRecipientLids.every(function (e, t) {
          return e.toString() === n.savedRecipientLids[t].toString();
        })
      );
    }
    async function v(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["chat", "broadcast-metadata", "sync-actions", "pending-mutations"],
          function () {
            return S(e);
          },
          "readCoreInboxListOwner",
        );
    }
    async function S(e) {
      return (await B()) ? null : R(await W(), e);
    }
    async function R(e, t) {
      if (e == null) return null;
      var n = null,
        r = 0;
      for (var a of e.audiences.values()) {
        var i;
        if (
          a.audienceExpression.type ===
            o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
          ((i = a.audienceExpression.params) == null
            ? void 0
            : i.retiredFromLabelID) === t
        )
          return null;
        if (U(a, a.id, t)) {
          var l = w(a.id);
          if (l == null) return null;
          l > r && ((n = a), (r = l));
        }
      }
      if (
        n == null ||
        !o("WADeepEquals").deepEqual(
          n.audienceExpression,
          o("WAWebAudienceExpressionTypes").createLabelPredicateExpression([t]),
        )
      )
        return null;
      var s = n.id;
      if (!A(e, s, t, r)) return null;
      var u = o("WAWebSyncdActionUtils").buildIndex(
          o("WAWebSyncdConst").Actions.BusinessBroadcastList,
          [s],
        ),
        c = e.synced.find(function (e) {
          return e.index === u;
        }),
        d = c == null ? null : Q(c, n, t);
      if (d == null) return null;
      var m = await o("WAWebSchemaChat").getChatTable().get(s),
        p = m == null ? void 0 : m.name;
      return (m == null ? void 0 : m.id) === s && p != null
        ? {
            broadcastJid: s,
            name: p,
            savedRecipientLids: d,
            storedRecipientJids: n.recipients,
          }
        : null;
    }
    async function L(e, t) {
      var n = r("WAWeb-dexie").currentTransaction;
      return (
        n != null &&
        typeof n == "object" &&
        E(n) &&
        w(e) != null &&
        ae(t) &&
        (await k(e, t))
      );
    }
    function E(e) {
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
    async function k(e, t) {
      var n = await Promise.all([
          o("WAWebSchemaChat").getChatTable().get(e),
          r("WAWebLidAwareContactsDB").get(e),
          W(),
          I(),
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
        (await T(e, t, l, s))
      );
    }
    async function I() {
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
    async function T(e, t, n, r) {
      var a = r.keys,
        i = r.pendingKeys,
        l = new Set(a),
        s = [];
      for (var u of n.synced) {
        var c = n.audiences.get(u.index);
        if (c == null || c.id === e || !l.delete(u.index) || !x(c, u, t))
          return !1;
        var d = c.audienceExpression;
        (d.type !==
          o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT ||
          o("WAWebAudienceExpressionTypes").isRetiredInboxListAudience(d)) &&
          s.push(c.id);
      }
      return (
        Array.from(l).concat(i).every(D) &&
        (await o("WAWebSchemaChat").getChatTable().anyOfPrimaryKeys(["id"], s))
          .length === s.length
      );
    }
    function D(e) {
      var t = r("tryParseJSONMixed")(e);
      return (
        Array.isArray(t) &&
        typeof t[0] == "string" &&
        t[0].length > 0 &&
        t[0].trim() === t[0] &&
        t[0] !== String(o("WAWebSyncdConst").Actions.BusinessBroadcastList)
      );
    }
    function x(e, t, n) {
      if (
        e.audienceExpression.type ===
        o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT
      )
        return z(t, e, n);
      if (t.version === c) {
        var r;
        return ((r = j(t, e)) == null ? void 0 : r.includes(n)) === !1;
      }
      var a = ie(t),
        i = a == null ? void 0 : a.audienceExpression;
      return (
        w(e.id) != null &&
        a != null &&
        i != null &&
        $(a, e) &&
        P(e, a, n) &&
        N(i, e.audienceExpression)
      );
    }
    function $(e, t) {
      var n,
        r = e.participants,
        o = r.length === 0 || se(r) != null;
      return (
        o &&
        e.deleted !== !0 &&
        e.$$unknownFieldCount === 0 &&
        (((n = e.customAudienceFbid) == null ? void 0 : n.trim()) || void 0) ===
          t.customAudienceFbid
      );
    }
    function P(e, t, n) {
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
    function N(e, t) {
      var n = r("tryParseJSONMixed")(e),
        a = o("WAWebAudienceExpressionTypes").parseAudienceExpressionJson(e);
      return (
        M(t) &&
        a != null &&
        M(a) &&
        te(e, n) &&
        (o("WADeepEquals").deepEqual(n, t) ||
          o("WADeepEquals").deepEqual(
            n,
            babelHelpers.extends({}, t, { excludedJids: [] }),
          ))
      );
    }
    function M(e) {
      var t = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(e);
      return (
        Array.isArray(t) &&
        t.length > 0 &&
        t.every(ae) &&
        new Set(t).size === t.length &&
        o("WADeepEquals").deepEqual(
          e,
          o("WAWebAudienceExpressionTypes").createLabelPredicateExpression(t),
        )
      );
    }
    function w(e) {
      var t = Number(e.split("@")[0]);
      return o("WAJids").validateBroadcastJid(e) != null &&
        Number.isSafeInteger(t)
        ? t
        : null;
    }
    function A(e, t, n, r) {
      var a = e.audiences,
        i = e.synced;
      for (var l of a.values()) if (l.id !== t && !F(l, n, r)) return !1;
      return i.every(function (e) {
        if (e.version !== c) return !0;
        var r = a.get(e.index);
        if (r == null) return !1;
        if (
          r.audienceExpression.type ===
          o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT
        )
          return z(e, r, n);
        var i = j(e, r);
        return i != null && (r.id === t || !i.includes(n));
      });
    }
    function F(e, t, n) {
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
      if (!V(e.audienceExpression, t))
        return r.includes(t) && new Set(r).size !== r.length
          ? !1
          : e.labels.length !== 1 || e.labels[0] !== t;
      var a = w(e.id);
      return a != null && a < n && H(e.labels, t);
    }
    function O() {
      return o("WAWebSyncdActionUtils")
        .buildIndex(o("WAWebSyncdConst").Actions.BusinessBroadcastList, [])
        .slice(0, -1);
    }
    async function B() {
      var e = o("WAWebSchemaPendingMutations").getPendingMutationsTable(),
        t = await Promise.all([
          e.equalsPrimaryKeys(
            ["action"],
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            { limit: 1 },
          ),
          e.startsWithAnyOf(["index"], [O()], { limit: 1 }),
        ]),
        n = t[0],
        r = t[1];
      return n.length !== 0 || r.length !== 0;
    }
    async function W() {
      var e = o("WAWebSchemaBroadcastMetadata").getBroadcastMetadataTable(),
        t = o("WAWebSchemaSyncActions").getSyncActionsTable(),
        n = O(),
        r = n + "\uFFFF",
        a = m + 1,
        i = 0,
        l = 0,
        s = await Promise.all([
          e.count(),
          e.all({ limit: a }, function (e) {
            return ((i += e.recipients.length), i > _);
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
        p = s[0],
        f = s[1],
        g = s[2],
        h = s[3],
        y = new Map(
          f.map(function (e) {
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
          p <= m &&
          p === f.length &&
          p === y.size &&
          i <= _ &&
          l <= d &&
          g <= m &&
          g === h.length &&
          h.every(function (e) {
            return (
              y.has(e.index) &&
              e.action === o("WAWebSyncdConst").Actions.BusinessBroadcastList &&
              e.actionState === o("WAWebSyncdConst").SyncActionState.Success &&
              e.collection === o("WAWebSyncdConst").CollectionName.Regular &&
              (e.version === u || e.version === c)
            );
          });
      return C ? { audiences: y, synced: h } : null;
    }
    function q(e, t) {
      return (
        o("WAJids").validateBroadcastJid(e) != null &&
        String(e) !== "status@broadcast" &&
        String(e) !== "location@broadcast" &&
        t.length > 0 &&
        t.trim() === t
      );
    }
    function U(e, t, n) {
      return (
        e != null &&
        e.id === t &&
        !o("WAWebBizBroadcastProListUtils").isBizBroadcastProList(
          e.customAudienceFbid,
        ) &&
        V(e.audienceExpression, n) &&
        H(e.labels, n)
      );
    }
    function V(e, t) {
      if (e == null) return !1;
      var n = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(e);
      return Array.isArray(n) && n.length === 1 && n[0] === t;
    }
    function H(e, t) {
      return e.length === 0 || (e.length === 1 && e[0] === t);
    }
    async function G(e) {
      if (e == null) return null;
      var t = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(
          e.audienceExpression,
        ),
        n = t[0];
      if (
        n == null ||
        !ae(n) ||
        !U(e, e.id, n) ||
        !o("WADeepEquals").deepEqual(
          e.audienceExpression,
          o("WAWebAudienceExpressionTypes").createLabelPredicateExpression([n]),
        )
      )
        return null;
      if (e.isWebCreatedList) return n;
      var r = await o("WAWebSyncdDb").getSyncAction(
          o("WAWebSyncdActionUtils").buildIndex(
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            [e.id],
          ),
        ),
        a = r == null ? null : ie(r),
        i = a == null ? void 0 : a.audienceExpression;
      return a != null &&
        i != null &&
        N(i, e.audienceExpression) &&
        le(a, n) != null
        ? n
        : null;
    }
    function z(e, t, n) {
      var r = ie(e, "web_or_mobile"),
        a = e.version === c;
      return (
        ae(n) &&
        w(t.id) != null &&
        e.index ===
          o("WAWebSyncdActionUtils").buildIndex(
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            [t.id],
          ) &&
        r != null &&
        X(r, t, a) &&
        Z(r.audienceExpression, t.audienceExpression, n, a)
      );
    }
    function j(e, t) {
      var n = e.version === c ? ie(e, "web_or_mobile") : null;
      if (
        n == null ||
        t.customAudienceFbid != null ||
        w(t.id) == null ||
        e.index !==
          o("WAWebSyncdActionUtils").buildIndex(
            o("WAWebSyncdConst").Actions.BusinessBroadcastList,
            [t.id],
          ) ||
        !$(n, t)
      )
        return null;
      var a = t.audienceExpression,
        i = o("WAWebAudienceExpressionTypes").getLabelIdsFromExpression(a);
      return M(a) && r("shallowArrayEqual")(t.labels, i) && K(n, a, i)
        ? i
        : null;
    }
    function K(e, t, n) {
      var o = e.audienceExpression,
        a = e.labelIds,
        i = e.participants;
      return o == null
        ? i.length === 0 && r("shallowArrayEqual")(a, n)
        : (a.length === 0 || r("shallowArrayEqual")(a, n)) && N(o, t);
    }
    function Q(e, t, n) {
      var r;
      if (e.version === c) {
        var o;
        return ((o = j(e, t)) == null ? void 0 : o.includes(n)) === !0
          ? []
          : null;
      }
      var a = ie(e);
      return (a == null ? void 0 : a.audienceExpression) != null &&
        N(a.audienceExpression, t.audienceExpression)
        ? (r = le(a, n)) == null
          ? void 0
          : r.savedRecipientLids
        : null;
    }
    function X(e, t, n) {
      var r;
      return (
        e.deleted !== !0 &&
        e.$$unknownFieldCount === 0 &&
        e.labelIds.length === 0 &&
        o("WADeepEquals").deepEqual(t.labels, []) &&
        (((r = e.customAudienceFbid) == null ? void 0 : r.trim()) || void 0) ===
          t.customAudienceFbid &&
        Y(e.participants, t, n && e.audienceExpression == null)
      );
    }
    function Y(e, t, n) {
      var r = t.audienceExpression,
        a = ue(e);
      if (
        r.type !== o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT ||
        a == null
      )
        return !1;
      var i = n ? o("WAWebUserUtils").getMeLidUserOrThrow().toString() : null,
        l = Array.from(a).filter(function (e) {
          return e !== i;
        });
      return J(r.userJids, l) && J(t.recipients, l);
    }
    function J(e, t) {
      return (
        Array.isArray(e) &&
        e.length === t.length &&
        new Set(e).size === t.length &&
        new Set([].concat(t, e)).size === t.length
      );
    }
    function Z(e, t, n, a) {
      if (t.type !== o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT)
        return !1;
      if (e == null)
        return (
          a &&
          o("WADeepEquals").deepEqual(
            t,
            o("WAWebAudienceExpressionTypes").createExplicitExpression(
              t.userJids,
            ),
          )
        );
      var i = r("tryParseJSONMixed")(e);
      return te(e, i) && ee(i, t) && (ne(i, t) || oe(i, t, n));
    }
    function ee(e, t) {
      return (
        e != null &&
        typeof e == "object" &&
        "type" in e &&
        e.type === o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT &&
        (!("userJids" in e) || J(e.userJids, t.userJids)) &&
        (!("params" in e) ||
          JSON.stringify(e.params) === JSON.stringify(t.params))
      );
    }
    function te(e, t) {
      var n,
        r =
          (n = e.match(/\"(?:[^\"\\]|\\.)*\"|[^\"\t\n\r ]+/g)) == null
            ? void 0
            : n.join("");
      return r === JSON.stringify(t);
    }
    function ne(e, t) {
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
          re(e, n))
      );
    }
    function re(e, t) {
      var n =
        e != null && typeof e == "object" && "user_jids" in e && e.user_jids;
      return (
        J(n, t) &&
        o("WADeepEquals").deepEqual(e, {
          excludedJids: [],
          type: o("WAWebAudienceExpressionTypes").EXPRESSION_TYPE_EXPLICIT,
          user_jids: n,
        })
      );
    }
    function oe(e, t, n) {
      var r,
        a = (r = t.params) == null ? void 0 : r.retiredFromLabelID,
        i = { retiredFromLabelID: a };
      return (
        a != null &&
        ae(a) &&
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
    function ae(e) {
      var t = Number(e);
      return t > 0 && Number.isSafeInteger(t) && String(t) === e;
    }
    function ie(t, n) {
      n === void 0 && (n = "web");
      var r = t.version === u || (n === "web_or_mobile" && t.version === c);
      if (
        t.action !== o("WAWebSyncdConst").Actions.BusinessBroadcastList ||
        t.collection !== o("WAWebSyncdConst").CollectionName.Regular ||
        t.actionState !== o("WAWebSyncdConst").SyncActionState.Success ||
        !r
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
    function le(e, t) {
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
        !H(e.labelIds, t) ||
        a == null ||
        !V(o("WAWebAudienceExpressionTypes").parseAudienceExpressionJson(a), t)
      )
        return null;
      var l = se(i);
      return l == null ? null : { originalRuleJson: a, savedRecipientLids: l };
    }
    function se(e) {
      var t = ue(e),
        n = o("WAJids").validateLidUserJid(
          o("WAWebUserUtils").getMeLidUserOrThrow().toString(),
        );
      return t == null || t.size === 0 || (n != null && t.has(n))
        ? null
        : Array.from(t, function (e) {
            return o("WAWebWidFactory").createUserLidOrThrow(e);
          });
    }
    function ue(e) {
      var t = new Set();
      for (var n of e) {
        var r = n.$$unknownFieldCount,
          a = n.lidJid,
          i = o("WAJids").validateLidUserJid(a);
        if (r !== 0 || i == null || t.has(i)) return null;
        t.add(i);
      }
      return t;
    }
    ((l.findLargestLabelId = s),
      (l.readCoreInboxListSource = f),
      (l.readCoreInboxListSummaries = g),
      (l.areCoreInboxListAudienceSnapshotsCurrent = h),
      (l.readLinkedCoreInboxListId = y),
      (l.readCoreInboxListLink = C),
      (l.isCurrentCoreInboxListLink = b),
      (l.readCoreInboxListOwner = v),
      (l.readCoreInboxListOwnerInTransaction = S),
      (l.canCreateCoreInboxListLinkInTransaction = L),
      (l.isUnrelatedExplicitBroadcastSet = z));
  },
  98,
);
