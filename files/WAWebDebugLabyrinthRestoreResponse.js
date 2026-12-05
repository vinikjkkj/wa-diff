__d(
  "WAWebDebugLabyrinthRestoreResponse",
  [
    "WAResultOrError",
    "WATimeUtils",
    "WAWebDebugLabyrinthRestoreResponse_epochEdge.graphql",
    "WAWebDebugLabyrinthRestoreResponse_message.graphql",
    "WAWebDecodeLabyrinthEncryptedEntropy",
    "WAWebDecodeLabyrinthEncryptedEpochRootKey",
    "WAWebDecodeLabyrinthEncryptedMessagePayload",
    "WAWebGraphQLServerError",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebLabyrinthParseBinary",
    "WAWebLabyrinthParseEpochAnonId",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 1545011,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebDebugLabyrinthRestoreResponse_message.graphql")),
      d =
        s !== void 0
          ? s
          : (s = n("WAWebDebugLabyrinthRestoreResponse_epochEdge.graphql"));
    function m(e, t, n) {
      if (t == null)
        return o("WAResultOrError").makeError({
          edgeIndex: n,
          field: "node",
          kind: "malformed-message",
        });
      var r = e(c, t);
      if (r.encryption_version == null)
        return o("WAResultOrError").makeError({
          edgeIndex: n,
          field: "encryptionVersion",
          kind: "malformed-message",
        });
      if (r.id == null)
        return o("WAResultOrError").makeError({
          edgeIndex: n,
          field: "messageId",
          kind: "malformed-message",
        });
      var a = r.encryption_version,
        i = r.id,
        l = o("WAWebLabyrinthParseEpochAnonId").parseLabyrinthEpochAnonId(
          r.epoch_anon_id,
        );
      return o("WAResultOrError").makeResult({
        encryptedPayload: o(
          "WAWebDecodeLabyrinthEncryptedMessagePayload",
        ).decodeLabyrinthEncryptedMessagePayload(r.encrypted_payload),
        encryptionVersion: o("WAWebLabyrinthOpaqueTypes").makeEncryptionVersion(
          a,
        ),
        epochAnonId: l.success ? l.value : null,
        messageId: o("WAWebLabyrinthOpaqueTypes").makeMessageId(i),
        offlineThreadingId: o(
          "WAWebLabyrinthOpaqueTypes",
        ).makeOfflineThreadingId(r.offline_threading_id),
        timestampMs: o("WATimeUtils").decimalStringToMillisTime(r.timestamp_ms),
      });
    }
    function p(e, t) {
      var n = e(d, t),
        r = n.backward_edge,
        a = n.forward_edge,
        i = n.from_epoch,
        l = n.to_epoch;
      return {
        backwardEdge:
          r == null
            ? r
            : o(
                "WAWebDecodeLabyrinthEncryptedEpochRootKey",
              ).decodeLabyrinthEncryptedEpochRootKey(r),
        forwardEdge:
          a == null
            ? null
            : {
                authPublicKey:
                  a.auth_public_key == null
                    ? o("WAResultOrError").makeResult(null)
                    : o("WAWebLabyrinthParseBinary").parseLabyrinthBinary(
                        a.auth_public_key,
                        o("WAWebLabyrinthOpaqueTypes")
                          .makeEpochStorageAuthPublicKey,
                      ),
                encryptedEntropy: o(
                  "WAWebDecodeLabyrinthEncryptedEntropy",
                ).decodeLabyrinthEncryptedEntropy(a.encrypted_entropy),
              },
        fromEpoch: f(i),
        toEpoch: f(l),
      };
    }
    function _(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return t === u;
        })
      );
    }
    function f(e) {
      return e == null
        ? null
        : {
            epochAnonId: o(
              "WAWebLabyrinthParseEpochAnonId",
            ).parseLabyrinthEpochAnonId(e.epoch_anon_id),
            serverEpochId:
              e.epoch_id == null
                ? null
                : o("WAWebLabyrinthOpaqueTypes").makeEpochId(e.epoch_id),
          };
    }
    ((l.readLabyrinthRestoreMessage = m),
      (l.readLabyrinthEpochEdge = p),
      (l.isLabyrinthThreadNotFoundError = _));
  },
  98,
);
