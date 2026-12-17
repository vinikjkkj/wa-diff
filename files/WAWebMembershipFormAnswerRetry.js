__d(
  "WAWebMembershipFormAnswerRetry",
  [
    "WALogger",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyNeededNow",
    "WAWebGroupRootKeyStore",
    "WAWebMexGroupMembershipRequestRetryJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, r) {
      try {
        if (
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          !o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore()
        )
          return "failed";
        var a = await Promise.all([
            o("WAWebGroupRootKeyStore").getGroupRootKeyState(t),
            o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(t),
          ]),
          i = a[0],
          l = a[1];
        if (
          (i == null || l == null || l.keyId !== i.serverKeyId) &&
          (o("WAWebGroupRootKeyNeededNow")
            .requestRootKeyNeededNow(t, i == null ? void 0 : i.serverKeyId)
            .catch(c),
          r == null)
        )
          return "failed";
        var s = await o(
          "WAWebMexGroupMembershipRequestRetryJob",
        ).mexRetryMembershipRequestAnswers(t, n);
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] answer retry in ",
                " (",
                "): ",
                "",
              ])),
            t.toLogString(),
            r != null ? r : "undecryptable",
            s,
          ),
          s
        );
      } catch (e) {
        return (c(e), "failed");
      }
    }
    function c(e) {
      o("WALogger")
        .ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] answer retry failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("group-root-key-answer-retry-failed", { sampling: 0.01 });
    }
    l.requestAnswerRetry = u;
  },
  98,
);
