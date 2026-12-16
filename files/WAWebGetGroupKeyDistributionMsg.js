__d(
  "WAWebGetGroupKeyDistributionMsg",
  [
    "WALogger",
    "WAWebAdvMetadataCreationFailureWamEvent",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebBoolFunc",
    "WAWebDeviceSentMessageProtoUtils",
    "WAWebE2EProtoGenerator",
    "WAWebEncryptMsgProtobuf",
    "WAWebIdentityIcdcApi",
    "WAWebSendIdentityCutoff",
    "WAWebSendMsgCommonApi",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, a, i, l, u, d, m, p, _) {
      m === void 0 && (m = !1);
      var f = {
        senderKeyDistributionMessage: {
          groupId: n.toString({ legacy: !0 }),
          axolotlSenderKeyDistributionMessage: i,
        },
      };
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "getKeyDistributionMsg: precalculate ICDC for ",
              "",
            ])),
          t == null ? void 0 : t.id.toString(),
        )
        .tags("messaging");
      var g = await c({
          dsmPhash: u,
          groupId: n,
          proto: f,
          shouldWrapDeviceSendMessage: l,
          skDistributionList: a,
        }),
        h = m
          ? o("WAWebBoolFunc").returnFalse
          : o("WAWebSendMsgCommonApi").isPrimaryDevice,
        y = a.map(async function (e) {
          var t = o("WAWebSendIdentityCutoff").getIdentityPin(p, e);
          try {
            var n,
              a =
                (n = g.get(
                  o("WAWebWidFactory").asUserWidOrThrow(e).toString(),
                )) != null
                  ? n
                  : babelHelpers.extends({}, f),
              i = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
                e,
                0,
                a,
                void 0,
                void 0,
                d,
                void 0,
                void 0,
                t,
              );
            return { type: i.type, ciphertext: i.ciphertext, participant: e };
          } catch (n) {
            var l;
            t != null &&
              o("WAWebSendIdentityCutoff").isIdentityMismatch(n) &&
              (_ == null || _(e));
            var u = o("WAWebApiContact").getAlternateUserWid(
              o("WAWebWidFactory").asUserWidOrThrow(e),
            );
            if (
              (o("WALogger")
                .LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "getKeyDistributionMsg: encryption fail for ",
                      ", altWid: ",
                      ", ",
                      "",
                    ])),
                  e.toString(),
                  (l = u == null ? void 0 : u.toString()) != null ? l : "null",
                  n,
                )
                .tags("messaging"),
              h(e))
            )
              return Promise.reject(
                r("err")(
                  "getKeyDistributionMsg: encryption fail for primary device",
                ),
              );
          }
        }),
        C = await Promise.all(y);
      return C.filter(Boolean);
    }
    async function c(e) {
      var t = e.dsmPhash,
        n = e.groupId,
        r = e.proto,
        a = e.shouldWrapDeviceSendMessage,
        i = e.skDistributionList,
        l = o("WAWebUserUtils").getMeUserOrThrow(),
        s = [].concat(
          Array.from(new Set(i.map(o("WAWebWidFactory").asUserWidOrThrow))),
        ),
        u = await o("WAWebApiDeviceList").bulkGetDeviceRecord([l].concat(s)),
        c = u[0],
        d = babelHelpers.arrayLikeToArray(u).slice(1),
        m = null;
      try {
        m = await o("WAWebIdentityIcdcApi").getICDCMetaFromDeviceRecord(l, c);
      } catch (e) {
        throw (
          new (o(
            "WAWebAdvMetadataCreationFailureWamEvent",
          ).AdvMetadataCreationFailureWamEvent)({
            advMetadataIsMe: !0,
          }).commit(),
          e
        );
      }
      var p = new Map();
      return (
        await Promise.all(
          d.map(async function (e, i) {
            var l = s[i],
              u = babelHelpers.extends({}, r),
              c = null;
            if (o("WAWebUserUtils").isMeAccount(l))
              a &&
                ((u = o(
                  "WAWebDeviceSentMessageProtoUtils",
                ).wrapDeviceSentMessage(u, n)),
                t != null &&
                  u.deviceSentMessage != null &&
                  (u = babelHelpers.extends({}, u, {
                    deviceSentMessage: babelHelpers.extends(
                      {},
                      u.deviceSentMessage,
                      { phash: t },
                    ),
                  })));
            else
              try {
                c = await o("WAWebIdentityIcdcApi").getICDCMetaFromDeviceRecord(
                  l,
                  e,
                );
              } catch (e) {
                throw (
                  new (o(
                    "WAWebAdvMetadataCreationFailureWamEvent",
                  ).AdvMetadataCreationFailureWamEvent)({
                    advMetadataIsMe: !1,
                  }).commit(),
                  e
                );
              }
            (o("WAWebE2EProtoGenerator").populateMessageContextInfo(u, m, c),
              p.set(l.toString(), u));
          }),
        ),
        p
      );
    }
    ((l.getKeyDistributionMsg = u), (l.generateMsgProtobufs = c));
  },
  98,
);
