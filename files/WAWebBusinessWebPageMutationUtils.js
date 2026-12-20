__d(
  "WAWebBusinessWebPageMutationUtils",
  ["WALogger", "WAWebFetchAdAccountToken", "err", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s() {
      var e = await o("WAWebFetchAdAccountToken").fetchToken();
      if (e.type !== "success")
        throw r("err")("Access token unavailable: " + e.type);
      return e.token;
    }
    function u(t, n) {
      var a = r("getErrorSafe")(t);
      (o("WAWebFetchAdAccountToken").hasGraphQLAuthError(a) &&
        o("WAWebFetchAdAccountToken").markTokenAsInvalid(),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[business-web-page] mutation failed",
              ])),
          )
          .catching(a)
          .sendLogs(n));
    }
    ((l.getBusinessWebPageAccessToken = s),
      (l.logBusinessWebPageMutationError = u));
  },
  98,
);
