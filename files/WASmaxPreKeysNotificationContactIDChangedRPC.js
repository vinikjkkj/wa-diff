__d(
  "WASmaxPreKeysNotificationContactIDChangedRPC",
  [
    "WAResultOrError",
    "WASmaxInPreKeysServerNotificationMixin",
    "WASmaxJsx",
    "WASmaxOutPreKeysNotificationClientAckMixin",
    "WASmaxParseJid",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = s(e);
      if (!t.success)
        throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
          o("WASmaxRpcUtils").errorMessageRpcParsing(
            "NotificationContactIDChanged",
            { Request: t },
          ),
        );
      return {
        parsedRequest: t.value,
        makeNotificationContactIDChangedResponseAck: function () {
          return u(e);
        },
      };
    }
    function s(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "identity");
      if (!n.success) return n;
      var r = o("WASmaxParseJid").attrDeviceJid(e, "from");
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrString,
        e,
        "type",
        "encrypt",
      );
      if (!a.success) return a;
      var i = o(
        "WASmaxInPreKeysServerNotificationMixin",
      ).parseServerNotificationMixin(e);
      if (!i.success) return i;
      var l = d(e),
        s = m(e);
      return o("WAResultOrError").makeResult(
        babelHelpers.extends({ from: r.value, type: a.value }, i.value, {
          cloudAPIGroupListMixin: l.success ? l.value : null,
          notificationContactIDChangedLIDAttrOrDisplayNameMixinGroup: s.success
            ? s.value
            : null,
        }),
      );
    }
    function u(e) {
      var t = o(
        "WASmaxOutPreKeysNotificationClientAckMixin",
      ).mergeNotificationClientAckMixin(o("WASmaxJsx").smax("ack", null), e);
      return t;
    }
    function c(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "group");
      if (!t.success) return t;
      var n = o("WASmaxParseJid").attrGroupJid(e, "jid");
      return n.success ? o("WAResultOrError").makeResult({ jid: n.value }) : n;
    }
    function d(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "groups");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").mapChildrenWithTag(
        n.value,
        "group",
        1,
        1e4,
        c,
      );
      return r.success
        ? o("WAResultOrError").makeResult({ groupsGroup: r.value })
        : r;
    }
    function m(e) {
      var t = _(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "NotificationContactIDChangedLIDAttr",
          value: t.value,
        });
      var n = p(e);
      return n.success
        ? o("WAResultOrError").makeResult({
            name: "DisplayName",
            value: n.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            ["LIDAttr", "DisplayName"],
            [t, n],
          );
    }
    function p(e) {
      var t = o("WASmaxParseUtils").attrString(e, "display_name");
      return t.success
        ? o("WAResultOrError").makeResult({ displayName: t.value })
        : t;
    }
    function _(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseJid").attrDeviceJid(e, "lid");
      return n.success ? o("WAResultOrError").makeResult({ lid: n.value }) : n;
    }
    ((l.receiveNotificationContactIDChangedRPC = e),
      (l.parseNotificationContactIDChangedRequest = s),
      (l.makeNotificationContactIDChangedResponseAck = u));
  },
  98,
);
