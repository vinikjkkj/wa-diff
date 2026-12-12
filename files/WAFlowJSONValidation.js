__d(
  "WAFlowJSONValidation",
  [
    "invariant",
    "Mjv",
    "WAFlowJSONLineColumnPointerUtil",
    "WAFlowJSONRootSchema",
    "WAFlowJSONSchemaUtils",
    "WAFlowJSONUnsafePathValidation",
    "WAFlowJSONValidationError",
    "WAFlowJSONValidationResultUtil",
    "WAFlowJSONValidatorChainUtils",
    "WAFlowJSONVersionUtils",
    "ajv",
    "err",
    "getErrorSafe",
    "isPlainObject",
    "justknobx",
    "unsafeCast",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new (r("ajv"))({ allErrors: !0, verbose: !0 }),
      u = new (r("Mjv"))({ allErrors: !0, verbose: !0 });
    function c(t, n, a, i) {
      (n === void 0 && (n = null),
        a === void 0 && (a = !1),
        i === void 0 && (i = !1));
      var l = {};
      try {
        if (((l = JSON.parse(t)), !r("isPlainObject")(l)))
          throw r("err")("JSON is not an object");
      } catch (e) {
        var c = r("getErrorSafe")(e);
        return o("WAFlowJSONValidationError").invalidFlowJSONError(c.message);
      }
      try {
        var d = o(
            "WAFlowJSONLineColumnPointerUtil",
          ).getWAFlowJSONLineColumnPointerData(t),
          m = o("WAFlowJSONVersionUtils").isFlowJSONVersionValid(l, d);
        if (m.isValid === !1) return m;
        var p = o("WAFlowJSONUnsafePathValidation").findUnsafeFlowJSONPath(l);
        if (p != null) {
          var _, f;
          return o("WAFlowJSONValidationResultUtil").getWAFlowJSONResult({
            code:
              p.kind === "key"
                ? o("WAFlowJSONValidationError")
                    .WA_FLOW_JSON_VALIDATION_ERROR_CODE.INVALID_PROPERTY_KEY
                : o("WAFlowJSONValidationError")
                    .WA_FLOW_JSON_VALIDATION_ERROR_CODE.INVALID_PROPERTY_VALUE,
            message: o(
              "WAFlowJSONValidationError",
            ).WA_FLOW_JSON_VALIDATION_ERROR_MESSAGE.getInvalidPropertyErrorMsg(
              p.propertyName,
              null,
            ),
            pointers:
              (_ = (f = d.get(p.path)) == null ? void 0 : f[p.kind]) != null
                ? _
                : o(
                    "WAFlowJSONValidationResultUtil",
                  ).getWAFlowJSONDefaultErrorPointer(),
          });
        }
        var g = o("WAFlowJSONVersionUtils").getFlowJSONVersionInternal(
          l.version,
        );
        g != null || s(0, 90358);
        var h = r("unsafeCast")(
            o("WAFlowJSONRootSchema").getWAFlowJSONDynamicSchema(g),
          ),
          y;
        try {
          y = a ? o("WAFlowJSONSchemaUtils").minifySchema(h, l) : h;
        } catch (e) {
          y = h;
        }
        var C =
            i || r("justknobx")._("1207")
              ? { instance: u, validate: u.compile(y) }
              : { instance: e, validate: e.compile(y) },
          b = o("WAFlowJSONValidatorChainUtils").getWAFlowJSONValidatorChain(
            C,
            g,
            t,
            n,
          );
        return b.validate(t, g, d, a);
      } catch (e) {
        var v = r("getErrorSafe")(e);
        return o("WAFlowJSONValidationError").internalFlowJSONError(v.message);
      }
    }
    function d(e, t, n, r) {
      return (
        t === void 0 && (t = null),
        n === void 0 && (n = !1),
        r === void 0 && (r = !1),
        JSON.stringify(c(e, t, n, r))
      );
    }
    ((l.validateFlowJSON = c), (l.validateFlowJSONAPI = d));
  },
  98,
);
