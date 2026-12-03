__d(
  "WAWebMexPhoneNumberFetch",
  [
    "WAResultOrError",
    "WAWebBackendErrors",
    "WAWebMexClient",
    "WAWebMexPhoneNumberFetchQuery.graphql",
    "WAWebMexRelayEnvironment",
    "WAWebTrustedContactsUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e !== void 0 ? e : (e = n("WAWebMexPhoneNumberFetchQuery.graphql"));
    async function u(e, t) {
      var n = t.commonGroupId,
        r = t.tcToken,
        a = {
          input: {
            lid: e.toJid(),
            tc_token:
              r != null
                ? o("WAWebTrustedContactsUtils").encodeTcTokenForMex(r)
                : void 0,
            common_group_id: n == null ? void 0 : n.toJid(),
          },
        },
        i;
      try {
        i = await o("WAWebMexClient").fetchQuery(s, a);
      } catch (e) {
        return o("WAResultOrError").makeError(c(e));
      }
      return d(e, i.xwa2_phone_number_fetch);
    }
    function c(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? { type: "server-error", statusCode: e.statusCode }
        : e instanceof o("WAWebMexRelayEnvironment").MexPayloadParsingError
          ? { type: "invalid-response", reason: "unparsable payload" }
          : { type: "unknown-error", error: r("getErrorSafe")(e) };
    }
    function d(e, t) {
      return t == null
        ? p("null response")
        : t.lid !== e.toJid()
          ? p("response lid mismatch")
          : t.status === "SHARED"
            ? m(t.pn_jid)
            : t.status === "HIDDEN"
              ? o("WAResultOrError").makeResult({ state: "hidden" })
              : p("unknown status");
    }
    function m(e) {
      if (e == null || !r("WAWebWid").isWid(e))
        return p("SHARED without a valid pn_jid");
      var t = o("WAWebWidFactory").createWid(e);
      return !t.isRegularUserPn() || t.isHosted()
        ? p("SHARED with a non-PN pn_jid")
        : o("WAResultOrError").makeResult({
            state: "shared",
            pn: o("WAWebWidFactory").asUserWidOrThrow(t),
          });
    }
    function p(e) {
      return o("WAResultOrError").makeError({
        type: "invalid-response",
        reason: e,
      });
    }
    l.mexPhoneNumberFetch = u;
  },
  98,
);
