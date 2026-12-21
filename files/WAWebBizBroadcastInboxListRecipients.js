__d(
  "WAWebBizBroadcastInboxListRecipients",
  [
    "WAWebApiBlocklist",
    "WAWebBizBroadcastInboxListBlocklist",
    "WAWebSchemaChat",
    "WAWebSchemaFavorite",
    "WAWebSchemaLabel",
    "WAWebSchemaLabelAssociation",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
      "blocklist",
      "chat",
      "contact",
      "favorite",
      "label",
      "label-association",
    ];
    async function s(e) {
      var t = Number(e);
      if (!Number.isSafeInteger(t) || t <= 0 || String(t) !== e) return null;
      var n = await o("WAWebSchemaLabel").getLabelTable().get(e),
        r = n == null ? void 0 : n.type;
      if (
        n == null ||
        n.isActive === !1 ||
        n.name.trim() === "" ||
        (r !== o("WAWebSchemaLabel").ListType.CUSTOM &&
          r !== o("WAWebSchemaLabel").ListType.FAVORITES) ||
        (r === o("WAWebSchemaLabel").ListType.FAVORITES &&
          (await o("WAWebSchemaLabel").getLabelTable().all()).some(
            function (t) {
              return (
                t.type === o("WAWebSchemaLabel").ListType.FAVORITES &&
                t.isActive !== !1 &&
                t.id !== e
              );
            },
          )) ||
        r == null
      )
        return null;
      var a = await c(e, r, !0);
      return a == null
        ? null
        : {
            isFavorites: r === o("WAWebSchemaLabel").ListType.FAVORITES,
            listId: e,
            name: n.name,
            recipientLids: a,
          };
    }
    async function u(e) {
      var t = await o("WAWebSchemaLabel").getLabelTable().get(e),
        n = t == null ? void 0 : t.type;
      return n == null ||
        (t == null ? void 0 : t.isActive) === !1 ||
        (n !== o("WAWebSchemaLabel").ListType.CUSTOM &&
          n !== o("WAWebSchemaLabel").ListType.FAVORITES)
        ? null
        : c(e, n, !1);
    }
    async function c(e, t, n) {
      var r = await Promise.all([
          m(e, t),
          o("WAWebApiBlocklist").getBlocklist(),
        ]),
        a = r[0],
        i = r[1],
        l = await p(a),
        s = d(a, l, n);
      if (s == null) return null;
      if (s.size === 0) return [];
      var u = await o(
        "WAWebBizBroadcastInboxListBlocklist",
      ).getVerifiedInboxListBlockedLids(i, l, s);
      return u == null
        ? null
        : Array.from(s).filter(function (e) {
            return !u.has(e);
          });
    }
    function d(e, t, n) {
      var r = new Set();
      for (var a of e)
        if (!(!a.isRegularUser() || o("WAWebUserUtils").isMeAccount(a))) {
          var i = a.isLid() ? a : t.get(a);
          if (i == null && n) return null;
          i != null && !o("WAWebUserUtils").isMeAccount(i) && r.add(i);
        }
      return r;
    }
    async function m(e, t) {
      if (t === o("WAWebSchemaLabel").ListType.FAVORITES) {
        var n = await o("WAWebSchemaFavorite").getFavoriteTable().all();
        return n.map(function (e) {
          return o("WAWebWidFactory").createWid(e.id);
        });
      }
      var r = await o("WAWebSchemaLabelAssociation")
        .getLabelAssociationTable()
        .anyOf(["labelId"], [e]);
      return r
        .filter(function (e) {
          return (
            e.type === o("WAWebSchemaLabelAssociation").LabelAssociationType.Jid
          );
        })
        .map(function (e) {
          return o("WAWebWidFactory").createWid(e.associationId);
        });
    }
    async function p(e) {
      var t = Array.from(
          new Set(
            e.filter(function (e) {
              return e.isRegularUser() && !e.isLid();
            }),
          ),
        ),
        n = new Map();
      if (t.length === 0) return n;
      var r = await o("WAWebSchemaChat")
        .getChatTable()
        .bulkGet(
          t.map(function (e) {
            return e.toString();
          }),
        );
      for (var a of r)
        if ((a == null ? void 0 : a.accountLid) != null) {
          var i = o("WAWebWidFactory").createWid(a.accountLid);
          i.isLid() &&
            i.isRegularUser() &&
            n.set(o("WAWebWidFactory").createWid(a.id), i);
        }
      return n;
    }
    ((l.CORE_INBOX_LIST_SOURCE_STORES = e),
      (l.readCoreInboxListSourceInTransaction = s),
      (l.resolveInboxListRecipientLids = u));
  },
  98,
);
