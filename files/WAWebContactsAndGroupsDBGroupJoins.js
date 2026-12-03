__d(
  "WAWebContactsAndGroupsDBGroupJoins",
  [
    "WAWebCommonMsgSubtypeTypes",
    "WAWebDBMessageRangeIndex",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageStoreUtils",
    "WAWebMsgType",
    "WAWebSchemaMessage",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "invite",
      u = 500,
      c = new Set([
        "add",
        "auto_add",
        s,
        "invite_auto_add",
        "community_invite_auto_add_rich",
        "subgroup_admin_triggered_invite_auto_add",
        "linked_group_join",
        "v4_add_invite_join",
      ]),
      d = new Set(
        [].concat(Array.from(c), [
          (e = o("WAWebCommonMsgSubtypeTypes")).MsgSubtype.Demote,
          e.MsgSubtype.Leave,
          e.MsgSubtype.Promote,
          e.MsgSubtype.Remove,
        ]),
      );
    async function m(e, t) {
      var n = await o("WAWebSchemaMessage")
        .getMessageTable()
        .between(
          ["messageRangeIndex"],
          o("WAWebDBMessageStoreUtils").beginningOfMessageRange(
            e,
            o("WAWebDBMessageRangeIndex").MessagePropertyType.SystemMessage,
            t,
          ),
          o("WAWebDBMessageStoreUtils").endOfMessageRange(
            e,
            o("WAWebDBMessageRangeIndex").MessagePropertyType.SystemMessage,
          ),
          { lowerInclusive: !0 },
        );
      return y(n);
    }
    async function p(e, t) {
      return h(await g(e, t), o("WAWebUserUtils").isMeAccount);
    }
    async function _(e, t) {
      return f(await g(e, t), o("WAWebUserUtils").isMeAccount);
    }
    function f(e, t) {
      var n = null;
      e.forEach(function (e) {
        var r = e.author,
          a = e.recipients,
          i = e.subtype,
          l = e.t,
          s = e.type;
        s !== o("WAWebMsgType").MSG_TYPE.GP2 ||
          i == null ||
          l == null ||
          !d.has(i) ||
          (a == null ? void 0 : a.some(t)) !== !0 ||
          ((n == null || l > n.t) && (n = { author: r, subtype: i, t: l }));
      });
      var r = n;
      return r == null ||
        r.subtype !== o("WAWebCommonMsgSubtypeTypes").MsgSubtype.Promote ||
        (r.author != null && t(r.author))
        ? null
        : { author: r.author, t: r.t };
    }
    async function g(e, t) {
      var n = await o("WAWebSchemaMessage")
        .getMessageTable()
        .between(
          ["messageRangeIndex"],
          o("WAWebDBMessageStoreUtils").beginningOfMessageRange(
            e,
            o("WAWebDBMessageRangeIndex").MessagePropertyType.SystemMessage,
            t,
          ),
          o("WAWebDBMessageStoreUtils").endOfMessageRange(
            e,
            o("WAWebDBMessageRangeIndex").MessagePropertyType.SystemMessage,
          ),
          { limit: u, lowerInclusive: !0, reverse: !0 },
        );
      return n
        .filter(function (e) {
          return e.type === o("WAWebMsgType").MSG_TYPE.GP2;
        })
        .map(function (e) {
          return o("WAWebDBMessageSerialization").messageFromDbRow(e);
        });
    }
    function h(e, t) {
      var n = null;
      return (
        e.forEach(function (e) {
          var r = e.author,
            a = e.recipients,
            i = e.subtype,
            l = e.t,
            s = e.type;
          s !== o("WAWebMsgType").MSG_TYPE.GP2 ||
            i == null ||
            l == null ||
            !c.has(i) ||
            (a == null ? void 0 : a.some(t)) !== !0 ||
            ((n == null || l > n.t) && (n = { author: r, subtype: i, t: l }));
        }),
        n
      );
    }
    function y(e) {
      var t = 0,
        n = 0;
      return (
        e.forEach(function (e) {
          var r,
            a = e.recipients,
            i = e.subtype,
            l = e.type;
          if (l === o("WAWebMsgType").MSG_TYPE.GP2) {
            var u = Math.max(
              (r = a == null ? void 0 : a.length) != null ? r : 0,
              1,
            );
            (i === s && (n += u), i != null && c.has(i) && (t += u));
          }
        }),
        { joinCount: t, linkJoinCount: n }
      );
    }
    ((l.INVITE_LINK_JOIN_SUBTYPE = s),
      (l.getGroupJoinsSince = m),
      (l.getMyGroupJoinSince = p),
      (l.getMyAdminPromotionSince = _),
      (l.findMyAdminPromotion = f),
      (l.findMyGroupJoin = h),
      (l.countGroupJoins = y));
  },
  98,
);
