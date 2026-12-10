__d(
  "WAWebHandleMsgSendAck",
  [
    "WADeprecatedSendIq",
    "WALogger",
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebCreateNackFromStanza",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([
        o("WAWebCreateNackFromStanza").NackReason.InvalidProtobuf,
        o("WAWebCreateNackFromStanza").NackReason.InvalidReportingToken,
        o("WAWebCreateNackFromStanza").NackReason.MissingReportingToken,
      ]);
    function u(e) {
      var t = e.externalId,
        n = e.from,
        r = e.participant,
        a = e.stanzaClass,
        i = e.type;
      o("WADeprecatedSendIq").deprecatedCastStanza(
        o("WAWap").wap("ack", {
          id: o("WAWap").CUSTOM_STRING(t),
          class: o("WAWap").CUSTOM_STRING(a != null ? a : "message"),
          to: n ? o("WAWebCommsWapMd").JID(n) : o("WAWap").DROP_ATTR,
          participant: r
            ? o("WAWebCommsWapMd").DEVICE_JID(r)
            : o("WAWap").DROP_ATTR,
          type: i != null ? i : o("WAWap").DROP_ATTR,
        }),
      );
    }
    function c(t, n, r, a, i, l, u) {
      var c = null;
      (l != null && s.has(i)
        ? (c = o("WAWap").wap("meta", { failure_reason: o("WAWap").INT(l) }))
        : i === o("WAWebCreateNackFromStanza").NackReason.InvalidProtobuf &&
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "sendNack: InvalidProtobuf error is missing e2eFailureReason",
                ])),
            )
            .sendLogs("invalid-protobuf-nack-missing-failure-reason"),
        o("WADeprecatedSendIq").deprecatedCastStanza(
          o("WAWap").wap(
            "ack",
            {
              id: o("WAWap").CUSTOM_STRING(t),
              class: o("WAWap").CUSTOM_STRING(u != null ? u : "message"),
              to: n ? o("WAWebCommsWapMd").JID(n) : o("WAWap").DROP_ATTR,
              participant: a
                ? o("WAWebCommsWapMd").DEVICE_JID(a)
                : o("WAWap").DROP_ATTR,
              type: r != null ? r : o("WAWap").DROP_ATTR,
              error: o("WAWap").INT(i),
            },
            c,
          ),
        ));
    }
    ((l.sendAck = u), (l.sendNack = c));
  },
  98,
);
