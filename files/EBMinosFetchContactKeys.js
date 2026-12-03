__d(
  "EBMinosFetchContactKeys",
  [
    "EBBase64Decode",
    "EBGraphQLQueryModule",
    "EBMinosFetchContactKeysQuery.graphql",
    "EBMinosTypes",
    "WALongInt",
    "WAResultOrError",
    "WATimeUtils",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e !== void 0 ? e : (e = n("EBMinosFetchContactKeysQuery.graphql"));
    function u(e, t) {
      var n,
        a,
        i = new TextDecoder().decode(
          (a = r("EBBase64Decode"))(e.epochAnonIdB64),
        );
      return {
        contactFbid: t,
        epochAnonId: (n = o("EBMinosTypes")).unsafeCastToEpochNumber(
          o("WALongInt").decimalStringToLongInt(i),
        ),
        epochHead: n.unsafeCastToEpochHead(a(e.epochHeadB64)),
        epochHeadCreationTime: n.unsafeCastToEpochCreationTime(
          o("WATimeUtils").castToUnixTime(e.epochHeadCtime),
        ),
        mailboxAuthPublicKey: n.unsafeCastToMailboxAuthPK(a(e.authPkB64)),
        mailboxEncryptionPublicKey: n.unsafeCastToMailboxEncryptionPK(
          a(e.encPkB64),
        ),
        mailboxSigningPublicKey: n.unsafeCastToMailboxSigningPK(a(e.signPkB64)),
        previousEpochHead:
          e.prevEpochHeadB64 != null
            ? o("EBMinosTypes").unsafeCastToEpochHead(
                r("EBBase64Decode")(e.prevEpochHeadB64),
              )
            : null,
        publicKeyFbid: o("EBMinosTypes").unsafeCastToMailboxFbId(
          o("WALongInt").decimalStringToLongInt(e.fbid),
        ),
        selfEpochSignature: o("EBMinosTypes").unsafeCastToEpochSelfSig(
          r("EBBase64Decode")(e.selfSignatureB64),
        ),
      };
    }
    async function c(e) {
      var t = e.contactIds,
        n = e.useCase,
        a = {
          input: {
            contact_ids: t.map(function (e) {
              return String(e);
            }),
            request_uuid: r("uuidv4")(),
            use_case: n,
          },
        },
        i = await o("EBGraphQLQueryModule").ebGraphQLQueryModule(s, a),
        l = i == null ? void 0 : i.xfb_minos_fetch_mailbox_public_keys;
      if (l == null)
        return o("WAResultOrError").makeError("GraphQL response is empty");
      if (l.code != null) {
        var c;
        return o("WAResultOrError").makeError(
          "GraphQL error: " +
            l.code +
            " - " +
            ((c = l.message) != null ? c : "Unknown error"),
        );
      }
      if (l.contact_id_to_minos_params == null)
        return o("WAResultOrError").makeError(
          "Missing contact_id_to_minos_params in response",
        );
      var d = l.contact_id_to_minos_params.map(function (e) {
        var t = e.mailbox_public_keys,
          n = e.contact_id,
          r = t == null ? void 0 : t.enc_pk_b64,
          a = t == null ? void 0 : t.epoch_anon_id_b64,
          i = t == null ? void 0 : t.epoch_head_b64,
          l = t == null ? void 0 : t.epoch_head_ctime,
          s = t == null ? void 0 : t.auth_pk_b64,
          c = t == null ? void 0 : t.sign_pk_b64,
          d = t == null ? void 0 : t.prev_epoch_head_b64,
          m = t == null ? void 0 : t.self_signature_b64,
          p = t == null ? void 0 : t.fbid;
        if (n != null) {
          var _ = o("EBMinosTypes").unsafeCastToUserFbId(n);
          return r == null ||
            a == null ||
            i == null ||
            l == null ||
            s == null ||
            c == null ||
            m == null ||
            p == null
            ? { contactId: _, mailboxPublicKeys: null }
            : {
                contactId: _,
                mailboxPublicKeys: u(
                  {
                    authPkB64: s,
                    encPkB64: r,
                    epochAnonIdB64: a,
                    epochHeadB64: i,
                    epochHeadCtime: l,
                    fbid: p,
                    prevEpochHeadB64: d,
                    selfSignatureB64: m,
                    signPkB64: c,
                  },
                  _,
                ),
              };
        }
      });
      return o("WAResultOrError").makeResult({
        contactKeys: d.filter(Boolean),
      });
    }
    l.fetchContactMinosKeys = c;
  },
  98,
);
