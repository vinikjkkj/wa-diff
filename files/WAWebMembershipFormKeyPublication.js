__d(
  "WAWebMembershipFormKeyPublication",
  [
    "WABase64",
    "WALogger",
    "WAPromiseQueue",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyPublication",
    "WAWebGroupRootKeyStore",
    "WAWebMembershipFormCrypto",
    "WAWebMexFetchMembershipFormKeyJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new (o("WAPromiseQueue").PromiseQueueMap)();
    async function c(t) {
      var n = await o("WAWebGroupRootKeyPublication").ensureGroupRootKey(t);
      if (n !== "ready") return { type: n };
      var a = await u.enqueue(t.toString(), function () {
        return d(t).catch(function (t) {
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] membership form key publication failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("group-root-key-form-key-publication-failed", {
                sampling: 0.01,
              }),
            { type: "failed" }
          );
        });
      });
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] membership form key in ",
              ": ",
              "",
            ])),
          t.toLogString(),
          a.type,
        ),
        a
      );
    }
    async function d(e) {
      var t = await Promise.all([
          o("WAWebMexFetchMembershipFormKeyJob").mexFetchMembershipFormKey(e),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
        ]),
        n = t[0],
        r = t[1];
      if (r == null || r.keyId !== n.groupKeyId)
        return { type: "keyUnavailable" };
      var a = await o(
        "WAWebMembershipFormCrypto",
      ).deriveMembershipFormPublicKeys(r.rootKey);
      return p(n, r.keyId, a)
        ? { type: "ready", keyId: r.keyId }
        : m(e, r.keyId, a);
    }
    async function m(e, t, n) {
      var r = await o("WAWebGroupRootKeyPublication").publishEncryptionKeys(e, {
        membership_form_key: {
          key_id: t,
          public_key_payload: o("WABase64").encodeB64(
            o("WAWebMembershipFormCrypto").encodeMembershipFormPublicKeys(n),
          ),
        },
      });
      if (r === "rateLimited") return { type: "rateLimited" };
      var a = await o(
        "WAWebMexFetchMembershipFormKeyJob",
      ).mexFetchMembershipFormKey(e);
      return a.groupKeyId !== t
        ? { type: "keyUnavailable" }
        : p(a, t, n)
          ? { type: "ready", keyId: t }
          : { type: "failed" };
    }
    function p(e, t, n) {
      var r = e.formKey;
      if (r == null || r.keyId !== t) return !1;
      var a = o("WAWebMembershipFormCrypto").decodeMembershipFormPublicKeys(
        r.publicKeyPayload,
      );
      return (
        a != null &&
        o("WAWebGroupRootKeyCrypto").constantTimeEqual(
          a.kemPublicKey,
          n.kemPublicKey,
        ) &&
        o("WAWebGroupRootKeyCrypto").constantTimeEqual(
          a.dhPublicKey,
          n.dhPublicKey,
        )
      );
    }
    l.ensureMembershipFormKey = c;
  },
  98,
);
