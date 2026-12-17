__d(
  "WAWebGroupRootKeyAppdataValidation",
  [
    "WACryptoPkcs7",
    "WALogger",
    "WAWebHandleMsgError",
    "WAWebHandleMsgProcessUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebSignal",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([
        "$$unknownFieldCount",
        "messageContextInfo",
        "senderKeyDistributionMessage",
        "fastRatchetKeySenderKeyDistributionMessage",
      ]);
    async function u(e, t, n, r, a, i) {
      if (!n.chat.isGroup())
        throw new (o("WAWebHandleMsgError").GroupRootKeyAppdataMismatchError)();
      var l = c(e, t),
        s = a === !0 || i === !0 ? m(l.proto) : null;
      if (a === !0 || s != null) return (await g(l.proto, n, s, r), null);
      if (!d(l.proto))
        throw new (o("WAWebHandleMsgError").GroupRootKeyAppdataMismatchError)();
      var u = l.proto,
        p = u.deviceSentMessage,
        _ = p == null ? void 0 : p.message;
      return {
        plaintext: l.plaintext,
        proto: babelHelpers.extends(
          {},
          u,
          { $$unknownFieldCount: 0 },
          p != null &&
            _ != null && {
              deviceSentMessage: babelHelpers.extends({}, p, {
                message: babelHelpers.extends({}, _, {
                  $$unknownFieldCount: 0,
                }),
              }),
            },
        ),
      };
    }
    function c(t, n) {
      try {
        var r = new Uint8Array(t),
          a = n ? o("WACryptoPkcs7").unpadPkcs7(r) : r;
        return {
          plaintext: a,
          proto: o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsE2E.pb").MessageSpec,
            a,
          ),
        };
      } catch (t) {
        throw (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] could not decode tagged payload",
                ])),
            )
            .tags("messaging"),
          new (o("WAWebHandleMsgError").GroupRootKeyAppdataMismatchError)()
        );
      }
    }
    function d(e) {
      var t = e.deviceSentMessage;
      if (t == null) return p(e);
      var n = t.message;
      return n != null && _(e, "deviceSentMessage") && p(n);
    }
    function m(e) {
      var t = e.senderKeyDistributionMessage,
        n = t == null ? void 0 : t.groupId,
        r = t == null ? void 0 : t.axolotlSenderKeyDistributionMessage;
      return n != null && r != null && _(e, null)
        ? { groupId: n, key: r }
        : null;
    }
    function p(e) {
      var t = e.protocolMessage;
      return t != null && _(e, "protocolMessage") && f(t);
    }
    function _(e, t) {
      return Object.keys(e).every(function (e) {
        return e === t || s.has(e);
      });
    }
    function f(e) {
      var t =
        e.type ===
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_REQUEST
          ? "groupRootKeyRequest"
          : e.type ===
              o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION
            ? "membershipFormKeyFingerprintVerification"
            : e.type ===
                o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                  .GROUP_ROOT_KEY_SHARE
              ? "groupRootKeyShare"
              : null;
      return (
        t != null &&
        (e.type ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
            .GROUP_ROOT_KEY_REQUEST ||
          e[t] != null) &&
        e.additionalPromptIds.length === 0 &&
        Object.keys(e).every(function (e) {
          return (
            e === "type" ||
            e === t ||
            e === "$$unknownFieldCount" ||
            e === "additionalPromptIds"
          );
        })
      );
    }
    async function g(e, t, n, r) {
      if (n == null || n.groupId !== t.chat.toJid())
        throw new (o("WAWebHandleMsgError").GroupRootKeyAppdataMismatchError)();
      (r(e),
        await o("WAWebHandleMsgProcessUtils").preProcessMsg(t, e),
        await o("WAWebSignal").Session.createGroupSignalSession(
          t.author,
          n.groupId,
          n.key,
        ));
    }
    ((l.decodeTaggedGroupRootKeyMessage = u),
      (l.isGroupRootKeyAppdataPayload = d),
      (l.getGroupRootKeyAppdataSenderKey = m),
      (l.isGroupRootKeyAppdataProtocolMessage = p));
  },
  98,
);
