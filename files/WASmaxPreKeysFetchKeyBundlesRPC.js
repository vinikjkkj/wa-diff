__d(
  "WASmaxPreKeysFetchKeyBundlesRPC",
  [
    "WAComms",
    "WAResultOrError",
    "WASmaxAttrs",
    "WASmaxChildren",
    "WASmaxInPreKeysDeviceSuccessMixin",
    "WASmaxInPreKeysEnums",
    "WASmaxInPreKeysIQErrorResponseMixin",
    "WASmaxInPreKeysIQResultResponseMixin",
    "WASmaxInPreKeysRequestErrorsFetch",
    "WASmaxInPreKeysResponsePaddingMixin",
    "WASmaxInPreKeysServerErrors",
    "WASmaxJsx",
    "WASmaxOutPreKeysClientRequestMixin",
    "WASmaxParseJid",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
    "WAWap",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = _(e),
        r = await o("WAComms").sendSmaxStanza(n, t),
        a = d(r, n);
      if (a.success)
        return { name: "FetchKeyBundlesResponseSuccess", value: a.value };
      var i = s(r, n);
      if (i.success)
        return { name: "FetchKeyBundlesResponseRequestError", value: i.value };
      var l = u(r, n);
      if (l.success)
        return { name: "FetchKeyBundlesResponseServerError", value: l.value };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("FetchKeyBundles", {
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
      var i = o("WASmaxInPreKeysRequestErrorsFetch").parseRequestErrorsFetch(
        r.value,
      );
      return i.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, a.value, {
              errorRequestErrorsFetch: i.value,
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
    function c(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "user");
      if (!t.success) return t;
      var n = o("WASmaxParseJid").attrJidEnum(
        e,
        "jid",
        o("WASmaxInPreKeysEnums")
          .DEVICEJID_DEVICEJID_INTEROPDEVICEJID_INTEROPDEVICEJID,
      );
      if (!n.success) return n;
      var r = m(e);
      return r.success
        ? o("WAResultOrError").makeResult({
            jid: n.value,
            userFetchKeyBundlesSuccessOrFetchKeyBundlesErrorOrFetchKeyBundlesErrorFallbackMixinGroup:
              r.value,
          })
        : r;
    }
    function d(e, t) {
      var n = o("WASmaxParseUtils").assertTag(e, "iq");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").flattenedChildWithTag(e, "list");
      if (!r.success) return r;
      var a = o(
        "WASmaxInPreKeysIQResultResponseMixin",
      ).parseIQResultResponseMixin(e, t);
      if (!a.success) return a;
      var i = o(
          "WASmaxInPreKeysResponsePaddingMixin",
        ).parseResponsePaddingMixin(e),
        l = o("WASmaxParseUtils").mapChildrenWithTag(
          r.value,
          "user",
          0,
          1e5,
          c,
        );
      return l.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, a.value, {
              responsePaddingMixin: i.success ? i.value : null,
              listUser: l.value,
            }),
          )
        : l;
    }
    function m(e) {
      var t = h(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "FetchKeyBundlesUserSuccess",
          value: t.value,
        });
      var n = g(e);
      if (n.success)
        return o("WAResultOrError").makeResult({
          name: "FetchKeyBundlesUserError",
          value: n.value,
        });
      var r = f(e);
      return r.success
        ? o("WAResultOrError").makeResult({
            name: "FetchKeyBundlesUserErrorFallback",
            value: r.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            ["UserSuccess", "UserError", "UserErrorFallback"],
            [t, n, r],
          );
    }
    function p(e) {
      var t = e.userJid,
        n = e.userReason,
        r = o("WASmaxJsx").smax("user", {
          jid: o("WAWap").JID(t),
          reason: o("WASmaxAttrs").OPTIONAL(o("WAWap").CUSTOM_STRING, n),
        });
      return r;
    }
    function _(e) {
      var t = e.userArgs,
        n = e.hasKeyPqsupportTrue,
        r = e.keyContextJid,
        a = o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
          o("WASmaxJsx").smax(
            "iq",
            { type: "get" },
            o("WASmaxJsx").smax(
              "key",
              {
                pqsupport: o("WASmaxAttrs").OPTIONAL_LITERAL("true", n),
                context_jid: o("WASmaxAttrs").OPTIONAL(o("WAWap").JID, r),
              },
              o("WASmaxChildren").REPEATED_CHILD(p, t, 1, 1e5),
            ),
          ),
        );
      return a;
    }
    function f(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "user");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").attrString(n.value, "text");
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").attrIntRange(n.value, "code", 500, 599);
      return a.success
        ? o("WAResultOrError").makeResult({
            errorText: r.value,
            errorCode: a.value,
          })
        : a;
    }
    function g(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "user");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").attrString(n.value, "text");
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").literal(
        o("WASmaxParseUtils").attrInt,
        n.value,
        "code",
        500,
      );
      return a.success
        ? o("WAResultOrError").makeResult({
            errorText: r.value,
            errorCode: a.value,
          })
        : a;
    }
    function h(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "user");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrIntRange,
        e,
        "t",
        0,
        void 0,
      );
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").optionalLiteral(
        o("WASmaxParseUtils").attrString,
        e,
        "is_cloud_api",
        "true",
      );
      if (!r.success) return r;
      var a = o("WASmaxInPreKeysDeviceSuccessMixin").parseDeviceSuccessMixin(e);
      return a.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({ t: n.value, isCloudApi: r.value }, a.value),
          )
        : a;
    }
    ((l.sendFetchKeyBundlesRPC = e),
      (l.parseFetchKeyBundlesResponseRequestError = s),
      (l.parseFetchKeyBundlesResponseServerError = u),
      (l.parseFetchKeyBundlesResponseSuccess = d),
      (l.makeFetchKeyBundlesRequest = _));
  },
  98,
);
