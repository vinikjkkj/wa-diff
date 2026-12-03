__d(
  "WASmaxPreKeysSetRPC",
  [
    "WAComms",
    "WAResultOrError",
    "WASmaxAttrs",
    "WASmaxChildren",
    "WASmaxInPreKeysIQErrorResponseMixin",
    "WASmaxInPreKeysIQResultResponseMixin",
    "WASmaxInPreKeysPQPreKeyListCountLowMixin",
    "WASmaxInPreKeysPreKeyListCountLowMixin",
    "WASmaxInPreKeysRequestErrors",
    "WASmaxInPreKeysServerErrors",
    "WASmaxJsx",
    "WASmaxMixinGroupExhaustiveError",
    "WASmaxMixins",
    "WASmaxOutPreKeysClientRequestMixin",
    "WASmaxOutPreKeysKeyDataMixin",
    "WASmaxOutPreKeysPQLastResortKeyMixin",
    "WASmaxOutPreKeysPQPreKeyListMixin",
    "WASmaxOutPreKeysPreKeyListMixin",
    "WASmaxOutPreKeysRegistrationIDMixin",
    "WASmaxOutPreKeysSignedPreKeyMixin",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
    "WAWap",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = p(e),
        r = await o("WAComms").sendSmaxStanza(n, t),
        a = d(r, n);
      if (a.success) return { name: "SetResponseSuccess", value: a.value };
      var i = s(r, n);
      if (i.success)
        return { name: "SetResponsePreKeySuccessVnameFailure", value: i.value };
      var l = u(r, n);
      if (l.success) return { name: "SetResponseRequestError", value: l.value };
      var m = c(r, n);
      if (m.success) return { name: "SetResponseServerError", value: m.value };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("Set", {
          Success: a,
          PreKeySuccessVnameFailure: i,
          RequestError: l,
          ServerError: m,
        }),
      );
    }
    function s(e, t) {
      var n = o("WASmaxParseUtils").assertTag(e, "iq");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").flattenedChildWithTag(r.value, "error");
      if (!a.success) return a;
      var i = o("WASmaxParseUtils").attrString(r.value, "text");
      if (!i.success) return i;
      var l = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrInt,
        r.value,
        "code",
        207,
      );
      if (!l.success) return l;
      var s = o("WASmaxParseUtils").attrIntRange(a.value, "code", 400, 599);
      if (!s.success) return s;
      var u = o(
        "WASmaxInPreKeysIQErrorResponseMixin",
      ).parseIQErrorResponseMixin(e, t);
      if (!u.success) return u;
      var c = m(a.value);
      return c.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends(
              {
                errorText: i.value,
                errorCode: l.value,
                errorErrorCode: s.value,
              },
              u.value,
              { errorErrorVnameFailures: c.value },
            ),
          )
        : c;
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
      var i = o("WASmaxInPreKeysRequestErrors").parseRequestErrors(r.value);
      return i.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, a.value, { errorRequestErrors: i.value }),
          )
        : i;
    }
    function c(e, t) {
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
    function d(e, t) {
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
    function m(e) {
      var t = h(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "SetVnameFailureNotAcceptable",
          value: t.value,
        });
      var n = _(e);
      if (n.success)
        return o("WAResultOrError").makeResult({
          name: "SetVnameFailureBadRequest",
          value: n.value,
        });
      var r = g(e);
      if (r.success)
        return o("WAResultOrError").makeResult({
          name: "SetVnameFailureInternalServerError",
          value: r.value,
        });
      var a = f(e);
      return a.success
        ? o("WAResultOrError").makeResult({
            name: "SetVnameFailureFallback",
            value: a.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            [
              "VnameFailureNotAcceptable",
              "VnameFailureBadRequest",
              "VnameFailureInternalServerError",
              "VnameFailureFallback",
            ],
            [t, n, r, a],
          );
    }
    function p(e) {
      var t = e.setOpDefaultMixinArgs,
        n = e.identityKeyOrPQKeyBundleMixinGroupArgs,
        r = y(
          o("WASmaxMixins").optionalMerge(
            R,
            o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
              o("WASmaxJsx").smax("iq", { type: "set" }),
            ),
            t,
          ),
          n,
        );
      return r;
    }
    function _(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "error");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrString,
        e,
        "text",
        "bad-request",
      );
      return n.success ? o("WAResultOrError").makeResult({ text: n.value }) : n;
    }
    function f(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "error");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").attrString(e, "text");
      return n.success ? o("WAResultOrError").makeResult({ text: n.value }) : n;
    }
    function g(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "error");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrString,
        e,
        "text",
        "internal-server-error",
      );
      return n.success ? o("WAResultOrError").makeResult({ text: n.value }) : n;
    }
    function h(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "error");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "violation");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrString,
        e,
        "text",
        "not-acceptable",
      );
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").attrString(n.value, "reason");
      if (!a.success) return a;
      var i = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrInt,
        n.value,
        "max",
      );
      if (!i.success) return i;
      var l = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrInt,
        n.value,
        "length",
      );
      return l.success
        ? o("WAResultOrError").makeResult({
            text: r.value,
            violationReason: a.value,
            violationMax: i.value,
            violationLength: l.value,
          })
        : l;
    }
    function y(e, t) {
      if (t.identityKeyBundle) return E(e, t.identityKeyBundle);
      if (t.pQKeyBundle) return b(e, t.pQKeyBundle);
      throw new (o(
        "WASmaxMixinGroupExhaustiveError",
      ).SmaxMixinGroupExhaustiveError)();
    }
    function C(e) {
      var t = e.keyTypeMixinArgs,
        n = o("WASmaxMixins").optionalMerge(
          D,
          o("WASmaxOutPreKeysPQLastResortKeyMixin").mergePQLastResortKeyMixin(
            o("WASmaxOutPreKeysPQPreKeyListMixin").mergePQPreKeyListMixin(
              o("WASmaxJsx").smax("iq", null),
              e,
            ),
            e,
          ),
          t,
        );
      return n;
    }
    function b(e, t) {
      var n = C(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function v(e) {
      var t = e.coexTokenElementValue,
        n = o("WASmaxJsx").smax("coex_token", null, t);
      return n;
    }
    function S(e) {
      var t = e.coexTokenArgs,
        n = e.opReason,
        r = o("WASmaxJsx").smax(
          "iq",
          null,
          o("WASmaxJsx").smax(
            "op",
            {
              mode: "set",
              reason: o("WASmaxAttrs").OPTIONAL(o("WAWap").CUSTOM_STRING, n),
            },
            o("WASmaxChildren").OPTIONAL_CHILD(v, t),
          ),
        );
      return r;
    }
    function R(e, t) {
      var n = S(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function L(e) {
      var t,
        n = e.pQPreKeyListMixinArgs,
        r = e.pQLastResortKeyMixinArgs,
        a = e.keyTypeMixinArgs,
        i = e.verifiedNameMixinArgs,
        l = e.nonE2EEAttestationMixinArgs,
        s = e.requestPaddingMixinArgs,
        u = (t = o("WASmaxMixins")).optionalMerge(
          N,
          t.optionalMerge(
            $,
            t.optionalMerge(
              w,
              t.optionalMerge(
                D,
                t.optionalMerge(
                  o("WASmaxOutPreKeysPQLastResortKeyMixin")
                    .mergePQLastResortKeyMixin,
                  t.optionalMerge(
                    o("WASmaxOutPreKeysPQPreKeyListMixin")
                      .mergePQPreKeyListMixin,
                    o(
                      "WASmaxOutPreKeysSignedPreKeyMixin",
                    ).mergeSignedPreKeyMixin(
                      o("WASmaxOutPreKeysPreKeyListMixin").mergePreKeyListMixin(
                        I(
                          o(
                            "WASmaxOutPreKeysRegistrationIDMixin",
                          ).mergeRegistrationIDMixin(
                            o("WASmaxJsx").smax("iq", null),
                            e,
                          ),
                          e,
                        ),
                        e,
                      ),
                      e,
                    ),
                    n,
                  ),
                  r,
                ),
                a,
              ),
              i,
            ),
            l,
          ),
          s,
        );
      return u;
    }
    function E(e, t) {
      var n = L(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function k(e) {
      var t = o("WASmaxJsx").smax(
        "smax$any",
        null,
        o("WASmaxOutPreKeysKeyDataMixin").mergeKeyDataMixin(
          o("WASmaxJsx").smax("identity", null),
          e,
        ),
      );
      return t;
    }
    function I(e, t) {
      var n = k(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function T(e) {
      var t = e.typeElementValue,
        n = o("WASmaxJsx").smax(
          "smax$any",
          null,
          o("WASmaxJsx").smax("type", null, t),
        );
      return n;
    }
    function D(e, t) {
      var n = T(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function x(e) {
      var t,
        n = e.nonE2eeAttestationAccountType,
        r = e.valueElementValue,
        a = e.signatureElementValue,
        i = (t = o("WASmaxJsx")).smax(
          "smax$any",
          null,
          t.smax(
            "non_e2ee_attestation",
            { account_type: o("WAWap").CUSTOM_STRING(n) },
            t.smax("value", null, r),
            t.smax("signature", null, a),
          ),
        );
      return i;
    }
    function $(e, t) {
      var n = x(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function P(e) {
      var t = e.paddingElementValue,
        n = o("WASmaxJsx").smax(
          "iq",
          null,
          o("WASmaxJsx").smax("padding", null, t),
        );
      return n;
    }
    function N(e, t) {
      var n = P(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    function M(e) {
      var t = e.verifiedNameElementValue,
        n = o("WASmaxJsx").smax(
          "smax$any",
          null,
          o("WASmaxJsx").smax("verified_name", null, t),
        );
      return n;
    }
    function w(e, t) {
      var n = M(t);
      return o("WASmaxMixins").mergeStanzas(e, n);
    }
    ((l.sendSetRPC = e),
      (l.parseSetResponsePreKeySuccessVnameFailure = s),
      (l.parseSetResponseRequestError = u),
      (l.parseSetResponseServerError = c),
      (l.parseSetResponseSuccess = d),
      (l.makeSetRequest = p));
  },
  98,
);
