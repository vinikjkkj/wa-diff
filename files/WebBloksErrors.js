__d(
  "WebBloksErrors",
  [],
  function (t, n, r, o, a, i) {
    var e = (function (e) {
        function t(t, n, r) {
          var o;
          if (
            ((o = e.call(this) || this),
            (o.asyncActionAppId = null),
            (o.message =
              (r === !0 ? "[DEV Only]" : "") +
              "[WebBloks] " +
              t +
              (n ? ": " + n.toString() : "")),
            (o.name = o.constructor.name),
            n &&
              ((o.cause = n),
              n.stack != null && n.stack !== "" && (o.stack = n.stack)),
            (o.stack == null || o.stack === "") &&
              (typeof process == "undefined" ||
                process.env.JEST_WORKER_ID === void 0))
          ) {
            var a = new Error(o.message);
            (a.stack, (o.stack = a.stack));
          }
          return o;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      l = (function (e) {
        function t(t, n) {
          return (
            e.call(this, "Unable to find component with id=" + t, null, n) ||
            this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      s = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this, "Error while fetching data: " + t, n, r) || this),
            (o.redirectedTo = null),
            o
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      u = (function (e) {
        function t(t, n, r) {
          return (
            e.call(
              this,
              "Failed to parse async component response for appId: " + t,
              n,
              r,
            ) || this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      c = (function (e) {
        function t(t) {
          return (
            e.call(this, "Payload verification failed: " + t, null) || this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      d = (function (e) {
        function t(t, n, r) {
          var o, a;
          return (
            (a = e.call(this, "Script error: " + t, null, r) || this),
            (a.stackFrame =
              n == null || (o = n.getSourceMapNode()) == null
                ? void 0
                : o.getBloksStackFrame()),
            (a.stackFrame = m(a.stackFrame)),
            a
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e);
    function m(e) {
      for (var t = e; t != null; ) {
        var n;
        if (t.offset === ((n = t.nextFrame) == null ? void 0 : n.offset)) {
          var r;
          t.nextFrame = (r = t.nextFrame) == null ? void 0 : r.nextFrame;
        } else t = t.nextFrame;
      }
      return e;
    }
    var p = (function (e) {
        function t(t, n, r) {
          return (
            e.call(
              this,
              "Script parse error at position " + t + ": " + n,
              null,
              r,
            ) || this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      _ = (function (e) {
        function t(t, n) {
          return (
            e.call(
              this,
              'Action for "' + t + '" was not registered.',
              null,
              n,
            ) || this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      f = (function (e) {
        function t(t, n) {
          return (
            e.call(
              this,
              'Component for "' + t + '" was not registered.',
              null,
              n,
            ) || this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      g = (function (e) {
        function t(t, n) {
          return e.call(this, "Unsupported feature: " + t, null, n) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e),
      h = (function (e) {
        function t(t, n) {
          return (
            e.call(
              this,
              'Container config for "' + t + '" was not registered.',
              null,
              n,
            ) || this
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(e);
    ((i.WebBloksError = e),
      (i.WebBloksComponentIdNotFoundError = l),
      (i.WebBloksNetworkError = s),
      (i.WebBloksComponentQueryParseError = u),
      (i.WebBloksPayloadVerificationError = c),
      (i.WebBloksScriptError = d),
      (i.WebBloksScriptParseError = p),
      (i.WebBloksUnknownActionError = _),
      (i.WebBloksUnknownComponentError = f),
      (i.WebBloksUnsupportedFeatureError = g),
      (i.WebBloksUnknownContainerConfigError = h));
  },
  66,
);
