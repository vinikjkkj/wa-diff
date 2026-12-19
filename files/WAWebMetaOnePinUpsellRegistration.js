__d(
  "WAWebMetaOnePinUpsellRegistration",
  [
    "WALogger",
    "WAWebMetaOnePinUpsellRegistrationQuery.graphql",
    "WAWebMexClient",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebMetaOnePinUpsellRegistrationQuery.graphql"));
    async function c() {
      var e = o("WAWebUserUtils").getStableMaybeMeUser();
      if (e == null) return null;
      try {
        var t,
          n,
          a = await o("WAWebMexClient").fetchQueryWithoutRetry(u, {
            input: { query_input: [{ jid: e.toJid() }] },
          });
        if (
          ((t = o("WAWebUserUtils").getStableMaybeMeUser()) == null
            ? void 0
            : t.equals(e)) !== !0
        )
          return null;
        var i = (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "XWA2AccountCreationInfo"
            ) {
              var t = e;
              return t.last_reg_timestamp;
            }
            return null;
          })(
            (n = a.xwa2_fetch_wa_users) == null || (n = n[0]) == null
              ? void 0
              : n.account_creation_info,
          ),
          l = Number(i);
        return Number.isSafeInteger(l) && l > 0 ? l : null;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta One pin upsell registration query failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("meta-one-pin-upsell-registration-query-failed"),
          null
        );
      }
    }
    l.fetchMetaOnePinUpsellRegistrationTimestamp = c;
  },
  98,
);
