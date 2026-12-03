__d(
  "WASmaxPreKeysAddRPC",
  [
    "WAComms",
    "WAResultOrError",
    "WASmaxInPreKeysIQErrorResponseMixin",
    "WASmaxInPreKeysIQResultResponseMixin",
    "WASmaxInPreKeysPQPreKeyListCountLowMixin",
    "WASmaxInPreKeysPreKeyListCountLowMixin",
    "WASmaxInPreKeysRequestErrors",
    "WASmaxInPreKeysServerErrors",
    "WASmaxJsx",
    "WASmaxMixins",
    "WASmaxOutPreKeysClientRequestMixin",
    "WASmaxOutPreKeysPQPreKeyListMixin",
    "WASmaxOutPreKeysPreKeyListMixin",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = d(e),
        r = await o("WAComms").sendSmaxStanza(n, t),
        a = c(r, n);
      if (a.success) return { name: "AddResponseSuccess", value: a.value };
      var i = s(r, n);
      if (i.success) return { name: "AddResponseRequestError", value: i.value };
      var l = u(r, n);
      if (l.success) return { name: "AddResponseServerError", value: l.value };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("Add", {
          Success: a,
          RequestError: i,
          ServerError: l,
        }),
      );
    }
    function s(e, t) {
      var n = o("WASmaxParseUtils").assertTag(e, "iq");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!r.success) return r;
      var a = o(
        "WASmaxInPreKeysIQErrorResponseMixin",
      ).parseIQErrorResponseMixin(e, t);
      if (!a.success) return a;
      var i = o("WASmaxInPreKeysRequestErrors").parseRequestErrors(r.value);
      return i.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, a.value, { errorRequestErrors: i.value }),
          )
        : i;
    }
    function u(e, t) {
      var n = o("WASmaxParseUtils").assertTag(e, "iq");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!r.success) return r;
      var a = o(
        "WASmaxInPreKeysIQErrorResponseMixin",
      ).parseIQErrorResponseMixin(e, t);
      if (!a.success) return a;
      var i = o("WASmaxInPreKeysServerErrors").parseServerErrors(r.value);
      return i.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, a.value, { errorServerErrors: i.value }),
          )
        : i;
    }
    function c(e, t) {
      var n = o("WASmaxParseUtils").assertTag(e, "iq");
      if (!n.success) return n;
      var r = o(
        "WASmaxInPreKeysIQResultResponseMixin",
      ).parseIQResultResponseMixin(e, t);
      if (!r.success) return r;
      var a = o(
          "WASmaxInPreKeysPreKeyListCountLowMixin",
        ).parsePreKeyListCountLowMixin(e),
        i = o(
          "WASmaxInPreKeysPQPreKeyListCountLowMixin",
        ).parsePQPreKeyListCountLowMixin(e);
      return o("WAResultOrError").makeResult(
        babelHelpers.extends({}, r.value, {
          preKeyListCountLowMixin: a.success ? a.value : null,
          pQPreKeyListCountLowMixin: i.success ? i.value : null,
        }),
      );
    }
    function d(e) {
      var t = e.preKeyListMixinArgs,
        n = e.pQPreKeyListMixinArgs,
        r = p(
          o("WASmaxMixins").optionalMerge(
            o("WASmaxOutPreKeysPQPreKeyListMixin").mergePQPreKeyListMixin,
            o("WASmaxMixins").optionalMerge(
              o("WASmaxOutPreKeysPreKeyListMixin").mergePreKeyListMixin,
              o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
                o("WASmaxJsx").smax("iq", { type: "set" }),
              ),
              t,
            ),
            n,
          ),
        );
      return r;
    }
    function m() {
      var e = o("WASmaxJsx").smax(
        "iq",
        null,
        o("WASmaxJsx").smax("op", { mode: "add" }),
      );
      return e;
    }
    function p(e) {
      var t = m();
      return o("WASmaxMixins").mergeStanzas(e, t);
    }
    ((l.sendAddRPC = e),
      (l.parseAddResponseRequestError = s),
      (l.parseAddResponseServerError = u),
      (l.parseAddResponseSuccess = c),
      (l.makeAddRequest = d));
  },
  98,
);
