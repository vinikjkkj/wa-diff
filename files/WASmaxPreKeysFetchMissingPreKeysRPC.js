__d(
  "WASmaxPreKeysFetchMissingPreKeysRPC",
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
    "WASmaxOutPreKeysRegistrationIDMixin",
    "WASmaxParseJid",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
    "WAWap",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = f(e),
        r = await o("WAComms").sendSmaxStanza(n, t),
        a = d(r, n);
      if (a.success)
        return { name: "FetchMissingPreKeysResponseSuccess", value: a.value };
      var i = s(r, n);
      if (i.success)
        return {
          name: "FetchMissingPreKeysResponseRequestError",
          value: i.value,
        };
      var l = u(r, n);
      if (l.success)
        return {
          name: "FetchMissingPreKeysResponseServerError",
          value: l.value,
        };
      throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
        o("WASmaxRpcUtils").errorMessageRpcParsing("FetchMissingPreKeys", {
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
        o("WASmaxInPreKeysEnums").USERJID_USERJID,
      );
      if (!n.success) return n;
      var r = m(e);
      return r.success
        ? o("WAResultOrError").makeResult({
            jid: n.value,
            userFetchMissingPreKeysSuccessOrFetchMissingPreKeysErrorOrFetchMissingPreKeysErrorFallbackMixinGroup:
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
      var t = C(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "FetchMissingPreKeysUserSuccess",
          value: t.value,
        });
      var n = h(e);
      if (n.success)
        return o("WAResultOrError").makeResult({
          name: "FetchMissingPreKeysUserError",
          value: n.value,
        });
      var r = g(e);
      return r.success
        ? o("WAResultOrError").makeResult({
            name: "FetchMissingPreKeysUserErrorFallback",
            value: r.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            ["UserSuccess", "UserError", "UserErrorFallback"],
            [t, n, r],
          );
    }
    function p(e) {
      var t = e.deviceId,
        n = o("WASmaxOutPreKeysRegistrationIDMixin").mergeRegistrationIDMixin(
          o("WASmaxJsx").smax("device", { id: o("WAWap").INT(t) }),
          e,
        );
      return n;
    }
    function _(e) {
      var t = e.deviceArgs,
        n = e.userJid,
        r = e.hasUserReasonIdentity,
        a = o("WASmaxJsx").smax(
          "user",
          {
            jid: o("WAWap").JID(n),
            reason: o("WASmaxAttrs").OPTIONAL_LITERAL("identity", r),
          },
          o("WASmaxChildren").REPEATED_CHILD(p, t, 0, 100),
        );
      return a;
    }
    function f(e) {
      var t = e.userArgs,
        n = e.hasKeyFetchPqsupportTrue,
        r = e.keyFetchContextJid,
        a = o("WASmaxOutPreKeysClientRequestMixin").mergeClientRequestMixin(
          o("WASmaxJsx").smax(
            "iq",
            { type: "get" },
            o("WASmaxJsx").smax(
              "key_fetch",
              {
                pqsupport: o("WASmaxAttrs").OPTIONAL_LITERAL("true", n),
                context_jid: o("WASmaxAttrs").OPTIONAL(o("WAWap").JID, r),
              },
              o("WASmaxChildren").REPEATED_CHILD(_, t, 1, 1e5),
            ),
          ),
        );
      return a;
    }
    function g(e) {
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
    function h(e) {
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
    function y(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "device");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").attrIntRange(e, "id", 0, 99);
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").optional(
        o("WASmaxParseUtils").attrIntRange,
        e,
        "t",
        0,
        void 0,
      );
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").optionalLiteral(
        o("WASmaxParseUtils").attrString,
        e,
        "is_cloud_api",
        "true",
      );
      if (!a.success) return a;
      var i = b(e);
      return i.success
        ? o("WAResultOrError").makeResult({
            id: n.value,
            t: r.value,
            isCloudApi: a.value,
            deviceSuccessOrFetchMissingPreKeysErrorMixinGroup: i.value,
          })
        : i;
    }
    function C(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "user");
      if (!t.success) return t;
      var n = o("WASmaxParseJid").attrJidEnum(
        e,
        "jid",
        o("WASmaxInPreKeysEnums").USERJID_USERJID,
      );
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").mapChildrenWithTag(e, "device", 1, 100, y);
      return r.success
        ? o("WAResultOrError").makeResult({ jid: n.value, device: r.value })
        : r;
    }
    function b(e) {
      var t = o("WASmaxInPreKeysDeviceSuccessMixin").parseDeviceSuccessMixin(e);
      if (t.success)
        return o("WAResultOrError").makeResult({
          name: "DeviceSuccess",
          value: t.value,
        });
      var n = v(e);
      return n.success
        ? o("WAResultOrError").makeResult({
            name: "FetchMissingPreKeysDeviceError",
            value: n.value,
          })
        : o("WASmaxParseUtils").errorMixinDisjunction(
            e,
            ["DeviceSuccess", "DeviceError"],
            [t, n],
          );
    }
    function v(e) {
      var t = o("WASmaxParseUtils").flattenedChildWithTag(e, "error");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").attrString(t.value, "text");
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").attrIntRange(t.value, "code", 500, 599);
      return r.success
        ? o("WAResultOrError").makeResult({
            errorText: n.value,
            errorCode: r.value,
          })
        : r;
    }
    ((l.sendFetchMissingPreKeysRPC = e),
      (l.parseFetchMissingPreKeysResponseRequestError = s),
      (l.parseFetchMissingPreKeysResponseServerError = u),
      (l.parseFetchMissingPreKeysResponseSuccess = d),
      (l.makeFetchMissingPreKeysRequest = f));
  },
  98,
);
