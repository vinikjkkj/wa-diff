__d(
  "WASmaxPreKeysDeleteRPC",
  [
    "WAComms",
    "WAResultOrError",
    "WASmaxChildren",
    "WASmaxInPreKeysIQErrorResponseMixin",
    "WASmaxInPreKeysIQResultResponseMixin",
    "WASmaxInPreKeysRequestErrors",
    "WASmaxInPreKeysServerErrors",
    "WASmaxJsx",
    "WASmaxMixins",
    "WASmaxOutPreKeysClientRequestMixin",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = p(e),
        r = await o("WAComms").sendSmaxStanza(n, t),
        a = c(r, n);
      if (a.success) return { name: "DeleteResponseSuccess", value: a.value };
      var i = s(r, n);
      if (i.success)
        return { name: "DeleteResponseRequestError", value: i.value };
      var l = u(r, n);
      if (l.success)
        return { name: "DeleteResponseServerError", value: l.value };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("Delete", {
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
      return (r.success, r);
    }
    function d() {
      var e = o("WASmaxJsx").smax("list", null);
      return e;
    }
    function m() {
      var e = o("WASmaxJsx").smax("pq_list", null);
      return e;
    }
    function p(e) {
      var t = e.hasList,
        n = e.hasPqList,
        r = f(
          o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
            o("WASmaxJsx").smax(
              "iq",
              { type: "set" },
              o("WASmaxChildren").HAS_OPTIONAL_CHILD(d, t),
              o("WASmaxChildren").HAS_OPTIONAL_CHILD(m, n),
            ),
          ),
        );
      return r;
    }
    function _() {
      var e = o("WASmaxJsx").smax(
        "iq",
        null,
        o("WASmaxJsx").smax("op", { mode: "delete" }),
      );
      return e;
    }
    function f(e) {
      var t = _();
      return o("WASmaxMixins").mergeStanzas(e, t);
    }
    ((l.sendDeleteRPC = e),
      (l.parseDeleteResponseRequestError = s),
      (l.parseDeleteResponseServerError = u),
      (l.parseDeleteResponseSuccess = c),
      (l.makeDeleteRequest = p));
  },
  98,
);
