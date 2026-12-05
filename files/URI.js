__d(
  "URI",
  [
    "Env",
    "FBLogger",
    "PHPQuerySerializer",
    "PHPQuerySerializerNoEncoding",
    "ReloadPage",
    "URIBase",
    "UriNeedRawQuerySVChecker",
    "cr:1078",
    "cr:1080",
    "ifRequired",
    "isFacebookURI",
    "memoize",
    "memoizeStringOnly",
    "unqualifyURI",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = {
        decodeComponent: (u || (u = o("PHPQuerySerializer"))).decodeComponent,
        deserialize: u.deserialize,
        encodeComponent: u.encodeComponent,
        serialize: u.serialize,
      },
      d = r("memoize")(function () {
        return new p(window.location.href);
      });
    function m() {
      return r("ifRequired")("PageTransitions", function (e) {
        if (e.isInitialized()) return e;
      });
    }
    var p = (function (a) {
      function i(e, t, n) {
        var i = o("UriNeedRawQuerySVChecker").isUriNeedRawQuery(e)
          ? r("PHPQuerySerializerNoEncoding")
          : c;
        return a.call(this, e, i, t, n) || this;
      }
      babelHelpers.inheritsLoose(i, a);
      var l = i.prototype;
      return (
        (l.setPath = function (t) {
          return ((this.path = t), a.prototype.setPath.call(this, t));
        }),
        (l.getPath = function () {
          var e = a.prototype.getPath.call(this);
          return e && e.replace(/^\/+/, "/");
        }),
        (l.setProtocol = function (t) {
          return ((this.protocol = t), a.prototype.setProtocol.call(this, t));
        }),
        (l.setDomain = function (t) {
          return ((this.domain = t), a.prototype.setDomain.call(this, t));
        }),
        (l.setPort = function (t) {
          return ((this.port = t), a.prototype.setPort.call(this, t));
        }),
        (l.setFragment = function (t) {
          return ((this.fragment = t), a.prototype.setFragment.call(this, t));
        }),
        (l.stripTrailingSlash = function () {
          return (this.setPath(this.getPath().replace(/\/$/, "")), this);
        }),
        (l.addTrailingSlash = function () {
          var e = this.getPath();
          return (
            e.length > 0 && e[e.length - 1] !== "/" && this.setPath(e + "/"),
            this
          );
        }),
        (l.valueOf = function () {
          return this.toString();
        }),
        (l.getRegisteredDomain = function () {
          if (!this.getDomain()) return "";
          if (!r("isFacebookURI")(this)) return null;
          var e = this.getDomain().split("."),
            t = e.indexOf("facebook");
          return (
            t === -1 && (t = e.indexOf("workplace")),
            e.slice(t).join(".")
          );
        }),
        (l.getUnqualifiedURI = function () {
          return r("unqualifyURI")(new i(this));
        }),
        (l.getQualifiedURI = function () {
          return new i(this).qualify();
        }),
        (l.isSameOrigin = function (t) {
          var e = t;
          return (
            e == null ? (e = d()) : e instanceof i || (e = new i(e.toString())),
            a.prototype.isSameOrigin.call(this, e)
          );
        }),
        (i.goURIOnNewWindow = function (t) {
          i.goURIOnWindow(t, window.open("", "_blank"), !0);
        }),
        (i.goURIOnWindow = function (t, n, r, o) {
          (r === void 0 && (r = !1),
            o === void 0 && (o = !1),
            i.goURIOnWindowWithReference(t, n, r, o));
        }),
        (i.goURIOnWindowWithReference = function (a, l, s, u) {
          (s === void 0 && (s = !1), u === void 0 && (u = !1));
          var n = new i(a),
            c = s,
            d = !l || l === window;
          if ((e || (e = r("Env"))).isCQuick && r("isFacebookURI")(n) && d) {
            var m = {
              cquick: (e || (e = r("Env"))).iframeKey,
              ctarget: e.iframeTarget,
              cquick_token: e.iframeToken,
            };
            (n.addQueryData(m), (c = !1));
          }
          var p = n.toString(),
            _ = l || window,
            f = window.location.href === p && _ === window;
          return (
            !c && t.PageTransitions
              ? t.PageTransitions.go(p, u)
              : f
                ? o("ReloadPage").now()
                : u
                  ? _.location.replace(p)
                  : (_.location.href = p),
            _
          );
        }),
        (l.go = function (t, r) {
          if (n("cr:1078")) {
            n("cr:1078")(this, t, r);
            return;
          }
          (n("cr:1080") && n("cr:1080")("uri.go"), i.go(this, t, r));
        }),
        (i.tryParseURI = function (t) {
          var e = (s || (s = r("URIBase"))).tryParse(t, c);
          return e ? new i(e) : null;
        }),
        (i.isValidURI = function (t) {
          return (s || (s = r("URIBase"))).isValid(t, c);
        }),
        (i.getRequestURI = function (t, n) {
          if ((t === void 0 && (t = !0), n === void 0 && (n = !1), t)) {
            var e = m();
            if (e) return e.getCurrentURI(!!n).getQualifiedURI();
          }
          return new i(window.location.href);
        }),
        (i.getMostRecentURI = function () {
          var e = m();
          return e
            ? e.getMostRecentURI().getQualifiedURI()
            : new i(window.location.href);
        }),
        (i.getNextURI = function () {
          var e = m();
          return e
            ? e.getNextURI().getQualifiedURI()
            : new i(window.location.href);
        }),
        (i.encodeComponent = function (t) {
          return encodeURIComponent(t)
            .replace(/%5D/g, "]")
            .replace(/%5B/g, "[");
        }),
        (i.decodeComponent = function (t) {
          return decodeURIComponent(t.replace(/\+/g, " "));
        }),
        (i.normalize = function (t) {
          return t != null && typeof t == "string"
            ? this.normalizeString(t)
            : new i(t).toString();
        }),
        i
      );
    })(s || (s = r("URIBase")));
    ((p.go = function (e, t, r) {
      (n("cr:1080") && n("cr:1080")("URI.go"),
        p.goURIOnWindow(e, window, t, r));
    }),
      (p.normalizeString = r("memoizeStringOnly")(function (e) {
        return new p(e).toString();
      })),
      (p.expression =
        /(((\w+):\/\/)([^\/:]*)(:(\d+))?)?([^#?]*)(\?([^#]*))?(#(.*))?/),
      (p.arrayQueryExpression = /^(\w+)((?:\[\w*\])+)=?(.*)/),
      (l.default = p));
  },
  98,
);
