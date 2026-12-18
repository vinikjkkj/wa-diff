__d(
  "WAWebMarkBroadcastSenderKeyRotateForUser",
  [
    "WALogger",
    "WAWebAudienceExpressionTypes",
    "WAWebBroadcastSenderKeyRetriedDevices",
    "WAWebModelStorageUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t, n) {
      try {
        var r = o("WAWebWidFactory").createWid(t);
        return r.isSameAccountAndAddressingMode(n);
      } catch (n) {
        return (
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[broadcast:senderkey] Failed to parse device WID: ",
                  "",
                ])),
              t,
            )
            .verbose(),
          !1
        );
      }
    }
    async function c(e) {
      var t = o("WAWebWidFactory").asUserWidOrThrow(e);
      await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["broadcast-metadata", "user-prefs"],
          async function (e) {
            var n = e[0],
              r = e[1],
              a = await n.all(),
              i = await o(
                "WAWebBroadcastSenderKeyRetriedDevices",
              ).readRetriedDevices(r),
              l = a.filter(function (e) {
                var n, r;
                if (e.senderKeyRotate) return !1;
                var o = [].concat(
                  (n = e.senderKeyDevices) != null ? n : [],
                  (r = i[e.id]) != null ? r : [],
                );
                return o.some(function (e) {
                  return u(e, t);
                });
              });
            if (l.length !== 0) {
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[broadcast:senderkey] markBroadcastSenderKeyRotateForUser: marking ",
                    " broadcast lists for rotation due to identity change of ",
                    "",
                  ])),
                l.length,
                t.toString(),
              );
              var c = l.reduce(function (e, t) {
                return o(
                  "WAWebBroadcastSenderKeyRetriedDevices",
                ).withListRetriedDevices(e, t.id, []);
              }, i);
              (Object.keys(c).length !== Object.keys(i).length &&
                (await o(
                  "WAWebBroadcastSenderKeyRetriedDevices",
                ).writeRetriedDevices(r, c)),
                await n.bulkCreateOrReplace(
                  l.map(function (e) {
                    var t;
                    return {
                      id: e.id,
                      audienceExpression:
                        (t = e.audienceExpression) != null
                          ? t
                          : o("WAWebAudienceExpressionTypes")
                              .DEFAULT_AUDIENCE_EXPRESSION,
                      customAudienceFbid: e.customAudienceFbid,
                      recipients: e.recipients,
                      labels: e.labels,
                      senderKeyDevices: [],
                      senderKeyRotate: !0,
                    };
                  }),
                ));
            }
          },
          "markBroadcastSenderKeyRotateForUser",
        );
    }
    l.markBroadcastSenderKeyRotateForUser = c;
  },
  98,
);
