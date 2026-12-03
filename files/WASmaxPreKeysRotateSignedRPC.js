__d(
  "WASmaxPreKeysRotateSignedRPC",
  [
    "WAComms",
    "WAResultOrError",
    "WASmaxInPreKeysIQErrorResponseMixin",
    "WASmaxInPreKeysIQResultResponseMixin",
    "WASmaxInPreKeysIdentityKeyMixin",
    "WASmaxInPreKeysRequestErrors",
    "WASmaxInPreKeysServerErrors",
    "WASmaxJsx",
    "WASmaxMixins",
    "WASmaxOutPreKeysClientRequestMixin",
    "WASmaxOutPreKeysPQLastResortKeyMixin",
    "WASmaxOutPreKeysSignedPreKeyMixin",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = m(e),
        r = await o("WAComms").sendSmaxStanza(n, t),
        a = c(r, n);
      if (a.success)
        return { name: "RotateSignedResponseSuccess", value: a.value };
      var i = d(r, n);
      if (i.success)
        return { name: "RotateSignedResponseValidationError", value: i.value };
      var l = s(r, n);
      if (l.success)
        return { name: "RotateSignedResponseRequestError", value: l.value };
      var p = u(r, n);
      if (p.success)
        return { name: "RotateSignedResponseServerError", value: p.value };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("RotateSigned", {
          Success: a,
          ValidationError: i,
          RequestError: l,
          ServerError: p,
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
    function d(e, t) {
      var n = o("WASmaxParseUtils").assertTag(e, "iq");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").attrString(r.value, "text");
      if (!a.success) return a;
      var i = o("WASmaxParseUtils").attrIntRange(r.value, "code", 400, 499);
      if (!i.success) return i;
      var l = o("WASmaxInPreKeysIdentityKeyMixin").parseIdentityKeyMixin(
        r.value,
      );
      if (!l.success) return l;
      var s = o(
        "WASmaxInPreKeysIQErrorResponseMixin",
      ).parseIQErrorResponseMixin(e, t);
      return s.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends(
              {
                errorText: a.value,
                errorCode: i.value,
                errorIdentityKeyMixin: l.value,
              },
              s.value,
            ),
          )
        : s;
    }
    function m(e) {
      var t = e.hasSetOpRotate,
        n = e.signedPreKeyMixinArgs,
        r = e.pQLastResortKeyMixinArgs,
        a = o("WASmaxMixins").optionalMerge(
          _,
          o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
            o("WASmaxJsx").smax(
              "iq",
              { type: "set" },
              o("WASmaxMixins").optionalMerge(
                o("WASmaxOutPreKeysPQLastResortKeyMixin")
                  .mergePQLastResortKeyMixin,
                o("WASmaxOutPreKeysSignedPreKeyMixin").mergeSignedPreKeyMixin(
                  o("WASmaxJsx").smax("rotate", null),
                  n,
                ),
                r,
              ),
            ),
          ),
          t,
        );
      return a;
    }
    function p() {
      var e = o("WASmaxJsx").smax(
        "iq",
        null,
        o("WASmaxJsx").smax("op", { mode: "rotate" }),
      );
      return e;
    }
    function _(e) {
      var t = p();
      return o("WASmaxMixins").mergeStanzas(e, t);
    }
    ((l.sendRotateSignedRPC = e),
      (l.parseRotateSignedResponseRequestError = s),
      (l.parseRotateSignedResponseServerError = u),
      (l.parseRotateSignedResponseSuccess = c),
      (l.parseRotateSignedResponseValidationError = d),
      (l.makeRotateSignedRequest = m));
  },
  98,
);
