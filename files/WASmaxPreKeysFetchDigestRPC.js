__d(
  "WASmaxPreKeysFetchDigestRPC",
  [
    "WAComms",
    "WAResultOrError",
    "WASmaxInPreKeysIQErrorFallbackClientMixin",
    "WASmaxInPreKeysIQErrorNotAcceptableMixin",
    "WASmaxInPreKeysIQErrorResponseMixin",
    "WASmaxInPreKeysIQResultResponseMixin",
    "WASmaxInPreKeysIdentityKeyMixin",
    "WASmaxInPreKeysKeyIDMixin",
    "WASmaxInPreKeysKeyTypeMixin",
    "WASmaxInPreKeysRegistrationIDMixin",
    "WASmaxInPreKeysServerErrors",
    "WASmaxInPreKeysSignedPreKeyMixin",
    "WASmaxJsx",
    "WASmaxOutPreKeysClientRequestMixin",
    "WASmaxParseReference",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = C(),
        n = await o("WAComms").sendSmaxStanza(t, e),
        r = c(n, t);
      if (r.success)
        return { name: "FetchDigestResponseSuccess", value: r.value };
      var a = s(n, t);
      if (a.success)
        return { name: "FetchDigestResponseRequestError", value: a.value };
      var i = u(n, t);
      if (i.success)
        return { name: "FetchDigestResponseServerError", value: i.value };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("FetchDigest", {
          Success: r,
          RequestError: a,
          ServerError: i,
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
      var i = y(r.value);
      return i.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, a.value, {
              errorRequestErrorsFetchDigest: i.value,
            }),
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
      var r = o("WASmaxParseUtils").flattenedChildWithTag(e, "digest");
      if (!r.success) return r;
      var a = o("WASmaxParseReference").optionalAttrStringFromReference(t, [
        "digest",
        "identity_type",
      ]);
      if (!a.success) return a;
      var i = o("WASmaxParseUtils").optionalLiteral(
        o("WASmaxParseUtils").attrString,
        r.value,
        "identity_type",
        a.value,
      );
      if (!i.success) return i;
      var l = d(r.value);
      if (!l.success) return l;
      var s = o(
        "WASmaxInPreKeysIQResultResponseMixin",
      ).parseIQResultResponseMixin(e, t);
      return s.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends(
              {
                hasDigestIdentityType: i.value != null,
                digestIdentityDigestBundleMixin: l.value,
              },
              s.value,
            ),
          )
        : s;
    }
    function d(e) {
      var t = o("WASmaxInPreKeysRegistrationIDMixin").parseRegistrationIDMixin(
        e,
      );
      if (!t.success) return t;
      var n = o("WASmaxInPreKeysIdentityKeyMixin").parseIdentityKeyMixin(e);
      if (!n.success) return n;
      var r = h(e);
      if (!r.success) return r;
      var a = o("WASmaxInPreKeysSignedPreKeyMixin").parseSignedPreKeyMixin(e);
      if (!a.success) return a;
      var i = f(e),
        l = p(e),
        s = o("WASmaxInPreKeysKeyTypeMixin").parseKeyTypeMixin(e),
        u = m(e);
      return u.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends(
              {},
              t.value,
              n.value,
              r.value,
              a.value,
              {
                pQPreKeyIDListMixin: i.success ? i.value : null,
                pQLastResortKeyIDMixin: l.success ? l.value : null,
                keyTypeMixin: s.success ? s.value : null,
              },
              u.value,
            ),
          )
        : u;
    }
    function m(e) {
      var t = v(e);
      return t.success
        ? o("WAResultOrError").makeResult({
            keysHashLegacyOnlyOrPQSupportMixinGroup: t.value,
          })
        : t;
    }
    function p(e) {
      var t = o("WASmaxParseUtils").flattenedChildWithTag(
        e,
        "pq_last_resort_key",
      );
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(t.value, "id");
      if (!n.success) return n;
      var r = o("WASmaxInPreKeysKeyIDMixin").parseKeyIDMixin(n.value);
      return (r.success, r);
    }
    function _(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "id");
      if (!t.success) return t;
      var n = o("WASmaxInPreKeysKeyIDMixin").parseKeyIDMixin(e);
      return (n.success, n);
    }
    function f(e) {
      var t = o("WASmaxParseUtils").flattenedChildWithTag(e, "pq_list");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").mapChildrenWithTag(
        t.value,
        "id",
        0,
        5e3,
        _,
      );
      return n.success
        ? o("WAResultOrError").makeResult({ pqListId: n.value })
        : n;
    }
    function g(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "id");
      if (!t.success) return t;
      var n = o("WASmaxInPreKeysKeyIDMixin").parseKeyIDMixin(e);
      return (n.success, n);
    }
    function h(e) {
      var t = o("WASmaxParseUtils").flattenedChildWithTag(e, "list");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").mapChildrenWithTag(
        t.value,
        "id",
        0,
        2e4,
        g,
      );
      return n.success
        ? o("WAResultOrError").makeResult({ listId: n.value })
        : n;
    }
    function y(e) {
      var t = o(
        "WASmaxInPreKeysIQErrorNotAcceptableMixin",
      ).parseIQErrorNotAcceptableMixin(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "IQErrorNotAcceptable",
          value: t.value,
        });
      var n = b(e);
      if (n.success)
        return o("WAResultOrError").makeResult({
          name: "IQErrorItemNotFound",
          value: n.value,
        });
      var r = o(
        "WASmaxInPreKeysIQErrorFallbackClientMixin",
      ).parseIQErrorFallbackClientMixin(e);
      return r.success
        ? o("WAResultOrError").makeResult({
            name: "IQErrorFallbackClient",
            value: r.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            [
              "IQErrorNotAcceptable",
              "IQErrorItemNotFound",
              "IQErrorFallbackClient",
            ],
            [t, n, r],
          );
    }
    function C() {
      var e = o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
        o("WASmaxJsx").smax(
          "iq",
          { type: "get" },
          o("WASmaxJsx").smax("digest", null),
        ),
      );
      return e;
    }
    function b(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "error");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrString,
        e,
        "text",
        "item-not-found",
      );
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrInt,
        e,
        "code",
        404,
      );
      return r.success
        ? o("WAResultOrError").makeResult({ text: n.value, code: r.value })
        : r;
    }
    function v(e) {
      var t = R(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "KeysHashLegacyOnly",
          value: t.value,
        });
      var n = S(e);
      return n.success
        ? o("WAResultOrError").makeResult({
            name: "KeysHashPQSupport",
            value: n.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            ["KeysHashLegacyOnly", "KeysHashPQSupport"],
            [t, n],
          );
    }
    function S(e) {
      var t = o("WASmaxParseUtils").flattenedChildWithTag(e, "hash");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").contentBytesRange(t.value, 32, 32);
      return n.success
        ? o("WAResultOrError").makeResult({ hashElementValue: n.value })
        : n;
    }
    function R(e) {
      var t = o("WASmaxParseUtils").flattenedChildWithTag(e, "hash");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").contentBytesRange(t.value, 20, 20);
      return n.success
        ? o("WAResultOrError").makeResult({ hashElementValue: n.value })
        : n;
    }
    ((l.sendFetchDigestRPC = e),
      (l.parseFetchDigestResponseRequestError = s),
      (l.parseFetchDigestResponseServerError = u),
      (l.parseFetchDigestResponseSuccess = c),
      (l.makeFetchDigestRequest = C));
  },
  98,
);
