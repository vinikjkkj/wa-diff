__d(
  "WAWebSignalE2eFailureReason",
  ["WAWebWamEnumE2eFailureReason"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map([
        [
          "errSignalNoSession",
          (e = o("WAWebWamEnumE2eFailureReason")).E2E_FAILURE_REASON
            .NO_SESSION_AVAILABLE,
        ],
        ["errLoadSenderKeySession", e.E2E_FAILURE_REASON.NO_SESSION_AVAILABLE],
        ["errDuplicateMsg", e.E2E_FAILURE_REASON.DUPLICATE_MESSAGE],
        ["errInvalidMacInvalidCipherKey", e.E2E_FAILURE_REASON.INVALID_MAC],
        [
          "errInvalidMacInvalidCipherKeyNewChain",
          e.E2E_FAILURE_REASON.INVALID_MAC,
        ],
        [
          "errInvalidMacWithDecryptedPlaintext",
          e.E2E_FAILURE_REASON.INVALID_MAC,
        ],
        ["errUnknownInvalidCipherKey", e.E2E_FAILURE_REASON.DECRYPTION_FAILED],
        ["errSignalInvalidMsg", e.E2E_FAILURE_REASON.INVALID_MESSAGE],
        ["errSignalInvalidKey", e.E2E_FAILURE_REASON.INVALID_KEY],
        [
          "errSignalTooManyMessagesInFuture",
          e.E2E_FAILURE_REASON.TOO_MANY_MESSAGES_IN_FUTURE,
        ],
        [
          "errSignalGrpTooManyMessagesInFuture",
          e.E2E_FAILURE_REASON.GRP_TOO_MANY_MESSAGES_IN_FUTURE,
        ],
        [
          "errSignalGrpInvalidProtoFormat",
          e.E2E_FAILURE_REASON.GRP_INVALID_PROTO_FORMAT,
        ],
        [
          "errSignalGrpInvalidKeyFormat",
          e.E2E_FAILURE_REASON.GRP_INVALID_KEY_FORMAT,
        ],
        [
          "errSignalGrpVersionContentEmpty",
          e.E2E_FAILURE_REASON.GRP_VERSION_CONTENT_EMPTY,
        ],
        [
          "errSignalGrpInvalidVersionContentLength",
          e.E2E_FAILURE_REASON.GRP_INVALID_VERSION_CONTENT_LENGTH,
        ],
        [
          "errSignalGrpSenderKeyInvalidProtoFormat",
          e.E2E_FAILURE_REASON.GRP_SENDER_KEY_INVALID_PROTO_FORMAT,
        ],
        [
          "errSignalGrpSenderKeyProtoError",
          e.E2E_FAILURE_REASON.GRP_SENDER_KEY_PROTO_ERROR,
        ],
        [
          "errCryptoDeserialization",
          e.E2E_FAILURE_REASON.DESERIALIZE_INVALID_PROTO_FORMAT,
        ],
        [
          "errSignalContentExceededExpectedLength",
          e.E2E_FAILURE_REASON.CONTENT_EXCEEDED_EXPECTED_LENGTH,
        ],
        [
          "errSignalDeserializeInvalidProtoFormat",
          e.E2E_FAILURE_REASON.DESERIALIZE_INVALID_PROTO_FORMAT,
        ],
        [
          "errSignalDeserializeRatchetKeyBadFormat",
          e.E2E_FAILURE_REASON.DESERIALIZE_RATCHET_KEY_BAD_FORMAT,
        ],
        [
          "errSignalDeserializePkInvalidProtoFormat",
          e.E2E_FAILURE_REASON.DESERIALIZE_PK_INVALID_PROTO_FORMAT,
        ],
        [
          "errSignalDeserializePkKeyBadFormat",
          e.E2E_FAILURE_REASON.DESERIALZE_PK_KEY_BAD_FORMAT,
        ],
        [
          "errSignalEmptyVersionContentSuffix",
          e.E2E_FAILURE_REASON.EMPTY_VERSION_CONTENT_SUFFIX,
        ],
        ["errSignalInvalidVersion", e.E2E_FAILURE_REASON.INVALID_VERSION],
        ["errSignalLegacyMsg", e.E2E_FAILURE_REASON.LEGACY_MESSAGE],
        ["errSignalInvalidSignedPreKey", e.E2E_FAILURE_REASON.INVALID_KEY_ID],
        [
          "errSignalSignedPreKeyIdMismatch",
          e.E2E_FAILURE_REASON.INVALID_KEY_ID,
        ],
        [
          "errSignalSignedPreKeyDeserialization",
          e.E2E_FAILURE_REASON.INVALID_KEY,
        ],
        [
          "errSignalInvalidOneTimeKey",
          e.E2E_FAILURE_REASON.PRE_KEY_MESSAGE_MISSING_PRE_KEY,
        ],
        [
          "errSignalOneTimeKeyMismatch",
          e.E2E_FAILURE_REASON.PRE_KEY_MESSAGE_INVALID_KEY,
        ],
        [
          "errSignalOneTimeKeyDeserialization",
          e.E2E_FAILURE_REASON.PRE_KEY_MESSAGE_INVALID_KEY,
        ],
        ["errSignalBaseKeyIsNotCanonical", e.E2E_FAILURE_REASON.INVALID_KEY],
        [
          "errSignalPQXDHDecapsulationFailed",
          e.E2E_FAILURE_REASON.DECRYPTION_FAILED,
        ],
      ]),
      u = "no-shared-prekey-bundle",
      c = new Map([
        ["errSignalInvalidKey", e.E2E_FAILURE_REASON.NO_SESSION_AVAILABLE],
        ["sender-key-no-session", e.E2E_FAILURE_REASON.NO_SESSION_AVAILABLE],
        ["errLoadSenderKeySession", e.E2E_FAILURE_REASON.NO_SESSION_AVAILABLE],
        [u, e.E2E_FAILURE_REASON.NO_SESSION_AVAILABLE],
        ["identity-mismatch", e.E2E_FAILURE_REASON.UNTRUSTED_IDENTITY],
      ]);
    function d(e) {
      return s.get(e);
    }
    function m(e) {
      return c.get(e);
    }
    ((l.NO_SHARED_PREKEY_BUNDLE_ERROR = u),
      (l.getSignalDecryptE2eFailureReason = d),
      (l.getSignalEncryptE2eFailureReason = m));
  },
  98,
);
