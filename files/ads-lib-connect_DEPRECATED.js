__d(
  "ads-lib-connect_DEPRECATED",
  ["ApiClient", "ArbiterMixin", "URI", "flattenObject", "mixin"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("mixin")(r("ArbiterMixin")),
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.events = {
              NEW_NETWORK_DATA_AVAILABLE: "newNetworkDataAvailable",
            }),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.api = function (t) {
            for (
              var e = {},
                n = arguments.length,
                o = new Array(n > 1 ? n - 1 : 0),
                a = 1;
              a < n;
              a++
            )
              o[a - 1] = arguments[a];
            o.forEach(function (t) {
              e[typeof t] = t;
            });
            var i = e.string,
              l = e.object,
              s = e.function,
              u = Date.now(),
              c = function (n) {
                var e = Date.now();
                (d({
                  path: t,
                  method: i,
                  params: l,
                  response: n,
                  start: u,
                  end: e,
                  baseURL: window.location.href,
                }),
                  s != null && s(n));
              },
              m = [t, i, l, c].filter(function (e) {
                return !!e;
              });
            r("ApiClient").graph.apply(r("ApiClient"), m);
          }),
          (o.url = function (n, o, a) {
            var t = n;
            t && t.substring(0, 1) !== "/" && (t = "/" + t);
            var i = o || {};
            return (
              (i.access_token = a),
              (i = r("flattenObject")(i)),
              new (e || (e = r("URI")))(window.location.href)
                .setPath(t)
                .setSubdomain("graph")
                .setQueryData(i)
                .toString()
            );
          }),
          n
        );
      })(s),
      c = new u();
    function d(e) {
      c.inform(c.events.NEW_NETWORK_DATA_AVAILABLE, e, "event");
    }
    function m(e) {
      return !e || e.error || e.error_msg;
    }
    function p(e) {
      return e
        ? {
            msg:
              e.error_msg ||
              (e.error && (e.error.error_user_msg || e.error.message)) ||
              e.error,
            code: e.error_code || (e.error && e.error.code),
            type: e.error_type || (e.error && e.error.type),
            subcode: e.error_subcode || (e.error && e.error.error_subcode),
          }
        : {};
    }
    ((l.FB = c), (l.isError = m), (l.getErrorMessage = p));
  },
  98,
);
