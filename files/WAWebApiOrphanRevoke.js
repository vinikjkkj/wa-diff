__d(
  "WAWebApiOrphanRevoke",
  [
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebProcessBaseMsgInfo",
    "WAWebSchemaOrphanRevoke",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Map(),
      s = !1,
      u = {
        reset: function () {
          ((e = new Map()), (s = !1));
        },
        bulkRemoveOrphans: function (n) {
          return (
            n.forEach(function (t) {
              e.delete(t.msgKey);
            }),
            o("WAWebSchemaOrphanRevoke")
              .getOrphanRevokeTable()
              .bulkRemove(
                n.map(function (e) {
                  return e.msgKey;
                }),
              )
          );
        },
        forgetCommittedRevokes: function (n) {
          for (var t of n) {
            var r = e.get(t.msgKey);
            r != null && _(r, t) && e.delete(t.msgKey);
          }
        },
        bulkCreateOrReplaceOrphanRevokes: function (n) {
          return (
            n.forEach(function (t) {
              (e.has(t.msgKey) && e.delete(t.msgKey), e.set(t.msgKey, t));
            }),
            o("WAWebSchemaOrphanRevoke")
              .getOrphanRevokeTable()
              .bulkCreateOrReplace(n)
          );
        },
        getAllOrphanRevokes: async function () {
          if (!s) {
            var t = await o("WAWebSchemaOrphanRevoke")
              .getOrphanRevokeTable()
              .all();
            ((e = new Map(
              t.map(function (e) {
                return [e.msgKey, e];
              }),
            )),
              (s = !0));
          }
          return e;
        },
      };
    function c(e) {
      return u.bulkCreateOrReplaceOrphanRevokes(e);
    }
    async function d() {
      return u.getAllOrphanRevokes();
    }
    function m(e) {
      return u.bulkRemoveOrphans(e);
    }
    function p(e) {
      u.forgetCommittedRevokes(e);
    }
    function _(e, t) {
      return (
        e.msgKey === t.msgKey &&
        e.timestamp === t.timestamp &&
        e.subtype === t.subtype &&
        e.authenticatedSender === t.authenticatedSender &&
        e.requiresTargetAuthorization === t.requiresTargetAuthorization &&
        f(e.sender, t.sender)
      );
    }
    function f(e, t) {
      return e == null || t == null
        ? e == null && t == null
        : o("WAWebWidFactory")
            .createWidFromWidLike(e)
            .equals(o("WAWebWidFactory").createWidFromWidLike(t));
    }
    function g(e, t) {
      var n;
      return {
        id: e.id,
        to: e.to,
        author: e.author,
        revokeSender: o("WAWebWidFactory").createWidFromWidLike(
          (n = t.sender) != null ? n : o("WAWebMsgGetters").getSender(e),
        ),
        type: o("WAWebMsgType").MSG_TYPE.REVOKED,
        kind: o("WAWebMsgType").MsgKind.RevokedMessage,
        viewMode: r("WAWebWid").isNewsletter(e.id.remote)
          ? o("WAWebViewMode.flow").ViewModeType.NEWSLETTER_TOMBSTONE
          : o("WAWebViewModeUtils").getRevokedViewMode({
              associationType: e.associationType,
              incomingViewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
              msgType: e.type,
              storedViewMode: e.viewMode,
            }),
        subtype: t.subtype === "admin_revoke" ? "admin" : "sender",
        protocolMessageKey: e.id,
        from: e.from,
        t: e.t,
        broadcast: e.broadcast,
      };
    }
    async function h(e) {
      var t = await u.getAllOrphanRevokes(),
        n = [],
        a = [];
      return (
        e.forEach(function (e) {
          var i = e.id.toString();
          if (t.has(i)) {
            var l = r("nullthrows")(t.get(i));
            if (l.requiresTargetAuthorization === !0) {
              n.push(l);
              return;
            }
            (a.push(
              babelHelpers.extends(
                {},
                o("WAWebProcessBaseMsgInfo").msgDataToBaseMsgInfo(e),
                {
                  id: r("WAWebMsgKey").fromString(l.msgKey),
                  type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
                  kind: o("WAWebMsgType").MsgKind.ProtocolRevoke,
                  subtype:
                    l.subtype === "admin_revoke"
                      ? "admin_revoke"
                      : "sender_revoke",
                  protocolMessageKey: e.id,
                  t: l.timestamp,
                },
              ),
            ),
              n.push(l));
          }
        }),
        await u.bulkRemoveOrphans(n),
        a
      );
    }
    ((l.addOrphanRevokes = c),
      (l.getOrphansRevokesCache = d),
      (l.bulkRemoveOrphansUsingOrphansCache = m),
      (l.forgetCommittedOrphanRevokes = p),
      (l.isSameOrphanRevoke = _),
      (l.createRevokeMsgFromOrphanRevoke = g),
      (l.applyAddonRevokes = h));
  },
  98,
);
