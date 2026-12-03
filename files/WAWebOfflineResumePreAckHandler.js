__d(
  "WAWebOfflineResumePreAckHandler",
  [
    "WABatcher",
    "WADeprecatedSendIq",
    "WALogger",
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebSchemaDanglingReceipt",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = o("WAWap").S_WHATSAPP_NET.toString(),
      c = o("WAWap").G_US.toString();
    function d(t) {
      var n = o("WABatcher").batch(
        { delayMs: 3e3, maxSize: 400 },
        async function (n) {
          try {
            t() &&
              (await o("WAWebSchemaDanglingReceipt")
                .getTable()
                .create({ receipts: [], acks: n }));
          } catch (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "persistPreAcksBatched: failed for ",
                    " pre-acks: ",
                    ", stack: ",
                    "",
                  ])),
                n.length,
                t,
                t instanceof Error ? t.stack : "",
              )
              .sendLogs("persist-pre-acks-batched-failed", { sampling: 0.01 });
          }
          return [];
        },
      );
      return async function (e) {
        var t = e.attrs.class.toString();
        (t !== "notification" && t !== "receipt") || n(m(e));
      };
    }
    function m(e) {
      var t, n, r, o;
      return {
        ackClass: e.attrs.class.toString(),
        ackId: e.attrs.id.toString(),
        to: e.attrs.to.toString(),
        tag: e.tag,
        participant: (t = e.attrs.participant) == null ? void 0 : t.toString(),
        type: (n = e.attrs.type) == null ? void 0 : n.toString(),
        error:
          (r = e.attrs) != null && r.error
            ? parseInt((o = e.attrs) == null ? void 0 : o.error.toString(), 10)
            : void 0,
      };
    }
    function p(e) {
      switch (e) {
        case c:
          return o("WAWap").G_US;
        case u:
          return o("WAWap").S_WHATSAPP_NET;
        default:
          return o("WAWebCommsWapMd").JID(
            o("WAWebWidFactory").createWidFromWidLike(e),
          );
      }
    }
    async function _(e) {
      var t =
        e.type != null
          ? o("WAWap").CUSTOM_STRING(e.type)
          : o("WAWap").DROP_ATTR;
      try {
        var n = o("WAWap").wap("ack", {
          id: o("WAWap").CUSTOM_STRING(e.ackId),
          class: o("WAWap").CUSTOM_STRING(e.ackClass),
          to: p(e.to),
          type: t,
          participant:
            e.participant != null
              ? o("WAWebCommsWapMd").DEVICE_JID(
                  o("WAWebWidFactory").createWid(e.participant),
                )
              : o("WAWap").DROP_ATTR,
          error:
            e.error != null ? o("WAWap").INT(e.error) : o("WAWap").DROP_ATTR,
        });
        return o("WADeprecatedSendIq").deprecatedCastStanza(n, { preAck: !0 });
      } catch (t) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to send offline pre-ack for envelope: ",
                " with error: ",
                "",
              ])),
            e.ackClass,
            t,
          )
          .sendLogs("offline-pre-ack");
      }
    }
    ((l.createParseAndSerializeOfflinePreAck = d),
      (l.toDanglingAck = m),
      (l.sendOfflinePreAck = _));
  },
  98,
);
