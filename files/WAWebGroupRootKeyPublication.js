__d(
  "WAWebGroupRootKeyPublication",
  [
    "WABase64",
    "WALogger",
    "WAPromiseQueue",
    "WAWebBackendErrors",
    "WAWebGroupRootKeyCandidate",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebMexUpdateGroupPropertyJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = new Map([
        [409, "conflict"],
        [429, "rateLimited"],
      ]),
      d = 403,
      m = new (o("WAPromiseQueue").PromiseQueueMap)();
    function p(e, t, n) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        n === void 0 &&
          (n = function () {
            return Promise.resolve(!0);
          }),
        m.enqueue(e.toString(), async function () {
          t() &&
            (await n()) &&
            (await o("WAWebGroupRootKeyStore").deleteGroupRootKeyData(e, t));
        })
      );
    }
    async function _(t) {
      return !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        !o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore()
        ? "failed"
        : m.enqueue(t.toString(), async function () {
            try {
              var n = (await o(
                "WAWebGroupRootKeyCompanionRestriction",
              ).isGroupRestrictedForCompanions(t))
                ? "notOnThisDevice"
                : await g(t);
              return (
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] key creation in ",
                      ": ",
                      "",
                    ])),
                  t.toLogString(),
                  n,
                ),
                n
              );
            } catch (e) {
              return (
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[group-root-key] root key publication failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("group-root-key-publication-failed", {
                    sampling: 0.01,
                  }),
                "failed"
              );
            }
          });
    }
    async function f(e, t) {
      try {
        return (
          await o("WAWebMexUpdateGroupPropertyJob").mexUpdateGroupPropertyJob(
            e.toString(),
            { encryption_keys: t },
          ),
          "sent"
        );
      } catch (e) {
        var n =
            e instanceof o("WAWebBackendErrors").ServerStatusCodeError
              ? e.statusCode
              : null,
          a = n != null ? c.get(n) : null;
        return a != null
          ? a
          : (o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] key publication failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-publish-failed", { sampling: 0.01 }),
            n === d ? "forbidden" : "unconfirmed");
      }
    }
    async function g(e) {
      if (
        (await o("WAWebGroupRootKeyServerRefresh").refreshServerGroupKey(e),
        await o("WAWebGroupRootKeyCandidate").adoptPublishedCandidate(e))
      )
        return "ready";
      var t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
      if (t == null) return "failed";
      var n = t.serverKeyId;
      if (n == null) return h(e, t);
      var r = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
      return (r == null ? void 0 : r.keyId) === n
        ? "ready"
        : (o("WAWebGroupRootKeyRecovery").maybeRequestMissingRootKey(
            e,
            "needed_now",
          ),
          "keyUnavailable");
    }
    async function h(e, t) {
      var n = o("WAWebGroupRootKeyTelemetry").startTimer(),
        r = "threw";
      try {
        var a = await o(
          "WAWebGroupRootKeyCandidate",
        ).getOrCreateFirstKeyCandidate(e, t);
        if (
          ((r = await f(e, {
            group_encryption_key: {
              key_id: o("WAWebGroupRootKeyCandidate").FIRST_KEY_ID,
              public_key_payload: o("WABase64").encodeB64(
                await o("WAWebGroupRootKeyCrypto").deriveGroupPublicKey(a),
              ),
            },
          })),
          r === "rateLimited")
        )
          return "rateLimited";
        await o("WAWebGroupRootKeyServerRefresh").refreshServerGroupKey(e);
        var i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
        if ((i == null ? void 0 : i.serverKeyId) == null) return "failed";
        if (await o("WAWebGroupRootKeyCandidate").adoptPublishedCandidate(e))
          return ((r = "accepted"), "ready");
        var l = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
        return l == null || l.keyId !== i.serverKeyId
          ? "keyUnavailable"
          : (o("WAWebGroupRootKeyCrypto").constantTimeEqual(l.rootKey, a) &&
              (r = "accepted"),
            "ready");
      } catch (e) {
        throw ((r = "threw"), e);
      } finally {
        o("WAWebGroupRootKeyTelemetry").logPublication(e, r, n);
      }
    }
    ((l.deleteGroupRootKeyDataAfterPublications = p),
      (l.ensureGroupRootKey = _),
      (l.publishEncryptionKeys = f));
  },
  98,
);
