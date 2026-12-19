__d(
  "WAWebCustomerManagerTrialChatHistory",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotGating",
    "WAWebGraphQLServerError",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 4636004;
    function u() {
      var e = null,
        t = function (n) {
          var t;
          ((t = e) == null || t.abort(), (e = n));
        };
      return {
        getSnapshot: function () {
          var t;
          return (t = e) == null ? void 0 : t.take;
        },
        subscribe: function (a) {
          var n,
            i = !0;
          return (
            r("JSResourceForInteraction")("WAWebCustomerManagerAccessStore")
              .__setRef("WAWebCustomerManagerTrialChatHistory")
              .load()
              .then(function (r) {
                if (i) {
                  var l = function () {
                    var n,
                      i =
                        ((n = r.getCustomerManagerAccessState()) == null
                          ? void 0
                          : n.state) === "TRIAL_AVAILABLE" &&
                        o("WAWebBotGating").getMasterBotNoticeId() != null;
                    i && e == null
                      ? (t(c()), a())
                      : !i && e != null && (t(null), a());
                  };
                  ((n = r.subscribeToCustomerManagerAccessState(l)), l());
                }
              })
              .catch(function (e) {
                i && (t(c(Promise.resolve(p(e)))), a());
              }),
            function () {
              ((i = !1), n == null || n(), t(null));
            }
          );
        },
      };
    }
    function c(e) {
      var t = new AbortController(),
        n = e != null ? e : d(t.signal);
      return {
        abort: function () {
          return t.abort();
        },
        take: function () {
          if (n != null) {
            var e = n;
            return ((n = null), e);
          }
          return (t.abort(), (t = new AbortController()), d(t.signal));
        },
      };
    }
    async function d(e) {
      try {
        var t = await r("JSResourceForInteraction")(
          "WAWebBizAiChatHistoryStatusReader",
        )
          .__setRef("WAWebCustomerManagerTrialChatHistory")
          .load();
        return await t(e);
      } catch (e) {
        return m(e) ? "query_error" : p(e);
      }
    }
    function m(e) {
      if (!(e instanceof o("WAWebGraphQLServerError").GraphQLServerError))
        return !1;
      var t = e.source.errors;
      return (
        t.length > 0 &&
        t.every(function (e) {
          var t = e.code;
          return t === s;
        })
      );
    }
    function p(t) {
      return (
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[CustomerManager] trial chat history lookup failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("customer-manager-trial-chat-history-lookup-failed"),
        "query_error"
      );
    }
    l.createCustomerManagerTrialChatHistory = u;
  },
  98,
);
