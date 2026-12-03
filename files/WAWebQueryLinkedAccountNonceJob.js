__d(
  "WAWebQueryLinkedAccountNonceJob",
  [
    "JSResource",
    "WALogger",
    "WASmaxBizLinkingGetAccountNonceRPC",
    "WAWebFetchWithAdAccountToken",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResource")("WAWebBizProfileFacebookConnectPageJob").__setRef(
        "WAWebQueryLinkedAccountNonceJob",
      );
    async function u() {
      if (r("justknobx")._("8771")) return c();
      var e = await o(
        "WASmaxBizLinkingGetAccountNonceRPC",
      ).sendGetAccountNonceRPC({});
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.name === "GetAccountNonceResponseSuccess"
        ? e.value.detailNonceElementValue
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.name === "GetAccountNonceResponseError"
          ? null
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    async function c() {
      try {
        return await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
          async function (e) {
            if (e.type !== "WAA") return null;
            var t = await s.load(),
              n = t.requestWhatsAppAccountProof,
              r = await n(e.token);
            return r.nonce;
          },
        );
      } catch (t) {
        if (
          t instanceof
          o("WAWebFetchWithAdAccountToken").FetchAdAccountTokenError
        )
          return (
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ctwa] Linked account nonce has no business token: ",
                  "",
                ])),
              t.tokenResult.type,
            ),
            null
          );
        throw t;
      }
    }
    l.queryNonce = u;
  },
  98,
);
