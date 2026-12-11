__d(
  "WAWebTeeMockClient",
  [
    "WAWebProtobufsAITee.pb",
    "WAWebTeeDebugStore",
    "WAWebTeeEnums",
    "err",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3e5;
    function s(e) {
      return e.summaryRequest != null
        ? o("WAWebTeeEnums").TeeRequestType.SUMMARY
        : e.wwaiRequest != null
          ? o("WAWebTeeEnums").TeeRequestType.WRITE_WITH_AI
          : e.chatParticipationRequest != null || e.teeChatRequest != null
            ? o("WAWebTeeEnums").TeeRequestType.SIDE_CHAT
            : o("WAWebTeeEnums").TeeRequestType.TEST;
    }
    function u(t) {
      return new Promise(function (n, a) {
        if (t.responses.length > 0) {
          var i,
            l = t.responses[t.responses.length - 1];
          if (
            ((i = l.commonMetadata) == null ? void 0 : i.status) !==
            o("WAWebProtobufsAITee.pb").TEEResponseStatus.IN_PROGRESS
          ) {
            n(l);
            return;
          }
        }
        var s = !1,
          u = r("setTimeout")(function () {
            s ||
              ((s = !0),
              a(r("err")("TEE mock request timed out after 5 minutes")));
          }, e);
        ((t.rejectResponse = function (e) {
          s || ((s = !0), window.clearTimeout(u), a(e));
        }),
          (t.resolveResponse = function (e) {
            s || ((s = !0), window.clearTimeout(u), n(e));
          }));
      });
    }
    var c = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.sendRequest = (function () {
            var e = babelHelpers.wrapAsyncGenerator(function* (e) {
              for (
                var t = s(e),
                  n = o("WAWebTeeDebugStore").addRequest(t, e),
                  r = !1;
                !r;
              ) {
                var a,
                  i = yield babelHelpers.awaitAsyncGenerator(u(n));
                (yield i,
                  ((a = i.commonMetadata) == null ? void 0 : a.status) !==
                    o("WAWebProtobufsAITee.pb").TEEResponseStatus.IN_PROGRESS &&
                    (r = !0));
              }
            });
            function t(t) {
              return e.apply(this, arguments);
            }
            return t;
          })()),
          (t.preconnect = async function () {}),
          (t.disconnect = function () {}),
          e
        );
      })(),
      d = new c(),
      m = d;
    l.default = m;
  },
  98,
);
