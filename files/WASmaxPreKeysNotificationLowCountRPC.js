__d(
  "WASmaxPreKeysNotificationLowCountRPC",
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
          o("WASmaxRpcUtils").errorMessageRpcParsing("NotificationLowCount", {
            Request: t,
          }),
        );
      return {
        parsedRequest: t.value,
        makeNotificationLowCountResponseAck: function () {
          return u(e);
        },
      };
    }
    function s(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseJid").literalJid(
        o("WASmaxParseJid").attrDomainJid,
        e,
        "from",
        "s.whatsapp.net",
      );
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrString,
        e,
        "type",
        "encrypt",
      );
      if (!r.success) return r;
      var a = o(
        "WASmaxInPreKeysServerNotificationMixin",
      ).parseServerNotificationMixin(e);
      if (!a.success) return a;
      var i = c(e);
      return i.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({ from: n.value, type: r.value }, a.value, {
              lowCountNotificationLowCountBothOrNotificationLowCountLegacyOnlyOrNotificationLowCountPQOnlyMixinGroup:
                i.value,
            }),
          )
        : i;
    }
    function u(e) {
      var t = o(
        "WASmaxOutPreKeysNotificationClientAckMixin",
      ).mergeNotificationClientAckMixin(o("WASmaxJsx").smax("ack", null), e);
      return t;
    }
    function c(e) {
      var t = d(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "NotificationLowCountLowCountBoth",
          value: t.value,
        });
      var n = m(e);
      if (n.success)
        return o("WAResultOrError").makeResult({
          name: "NotificationLowCountLowCountLegacyOnly",
          value: n.value,
        });
      var r = p(e);
      return r.success
        ? o("WAResultOrError").makeResult({
            name: "NotificationLowCountLowCountPQOnly",
            value: r.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            ["LowCountBoth", "LowCountLegacyOnly", "LowCountPQOnly"],
            [t, n, r],
          );
    }
    function d(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = m(e);
      if (!n.success) return n;
      var r = p(e);
      return r.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, n.value, r.value),
          )
        : r;
    }
    function m(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "count");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrIntRange,
        n.value,
        "value",
        0,
        2e4,
      );
      return r.success
        ? o("WAResultOrError").makeResult({ countValue: r.value })
        : r;
    }
    function p(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "pq_count");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrIntRange,
        n.value,
        "value",
        0,
        5e3,
      );
      return r.success
        ? o("WAResultOrError").makeResult({ pqCountValue: r.value })
        : r;
    }
    ((l.receiveNotificationLowCountRPC = e),
      (l.parseNotificationLowCountRequest = s),
      (l.makeNotificationLowCountResponseAck = u));
  },
  98,
);
