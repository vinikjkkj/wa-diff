__d(
  "WAWebApiParticipantStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebBackendApi",
    "WAWebBotUtils",
    "WAWebCurrentUser",
    "WAWebDBParticipantTypes",
    "WAWebGroupConstants",
    "WAWebModelStorageUtils",
    "WAWebPostSenderKeyExpiredMetric",
    "WAWebSchemaParticipant",
    "WAWebSenderKeyRotationGating",
    "WAWebUserUtils",
    "WAWebWamEnumExpiryReason",
    "WAWebWamGroupMetricCache",
    "WAWebWidFactory",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "GroupUnSyncedError"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    async function p(e) {
      var t = e.toString(),
        n = await o("WAWebSchemaParticipant").getParticipantTable().get(t);
      return y(e, n);
    }
    function _(e) {
      var t = e.senderKey,
        n = e.unackedSenderKeyHolders;
      if (n == null) return !0;
      for (var r of n) if (!h(t, r)) return !0;
      return !1;
    }
    function f(e, t) {
      var n = e.unackedSenderKeyHolders;
      return n != null && h(n, t);
    }
    function g(e, t) {
      var n = e.unackedSenderKeyHolders;
      if (t.length === 0) return n;
      if (
        !(
          !o(
            "WAWebSenderKeyRotationGating",
          ).isSenderKeyDistributionRecordEnabled() || n == null
        )
      ) {
        var r = new Set(n);
        return (
          t.forEach(function (e) {
            return r.add(e);
          }),
          r
        );
      }
    }
    function h(e, t) {
      if (e.has(t)) return !0;
      var n = o("WAWebWidFactory").createWid(t),
        r = n.isUser()
          ? o("WAWebApiContact").getAlternateDeviceWid(
              o("WAWebWidFactory").createDeviceWidFromWidOrThrow(n),
            )
          : null;
      return r != null && e.has(String(r));
    }
    async function y(t, n, r) {
      var a = [],
        i = [];
      if (!n) return { skDistribList: a, skList: i, rotateKey: !1 };
      var l = n == null ? void 0 : n.participants,
        c = n.rotateKey,
        d = n.senderKey,
        m = 0,
        p = [],
        f = new Set();
      if (
        (d.forEach(function (t, n) {
          var r;
          if (!n.includes("hosted")) {
            var l = o("WAWebWidFactory").createWid(n);
            try {
              if (o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(l)) return;
            } catch (t) {
              o("WALogger").ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Participant filter error",
                  ])),
              );
            }
            f = f.add(n);
            var s = o("WAWebWidFactory").asUserWidOrThrow(l),
              u = (r = d.get(s.toString())) != null ? r : !1;
            t && u
              ? i.push(l)
              : (a.push(l),
                l.isCompanion() && t && !u && (p.length < 3 && p.push(n), m++));
          }
        }),
        m > 0 &&
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "getGroupSenderKeyList: ",
                " added, primary missing key => ",
                "",
              ])),
            m,
            p,
          ),
        o("WAWebCurrentUser").isEmployee())
      ) {
        var g = l.filter(function (e) {
          return !f.has(e);
        });
        g.length > 0 &&
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "getGroupSenderKeyList: missing keys for ",
                ": ",
                "",
              ])),
            g.length,
            g.join(),
          );
      }
      return (
        await x(t, d.size),
        o("WAWebWamGroupMetricCache").cacheGroupMetrics(n),
        c || ((r == null ? void 0 : r.rotateOnStaleHolder) === !0 && _(n))
          ? { skDistribList: [].concat(a, i), skList: [], rotateKey: !0 }
          : { skDistribList: a, skList: i, rotateKey: c }
      );
    }
    function C(e, t) {
      var n = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var r = e[0],
              a = await r.get(n);
            if (!a) {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "markHasSenderKey: group participant info missing for group ",
                    "",
                  ])),
                n,
              );
              return;
            }
            await r.createOrReplace(T(a, t, !0));
          },
          "markHasSenderKey",
        );
    }
    function b(e, t) {
      var n = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var r = e[0],
              a = await r.get(n);
            if (!a) {
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "markForgetSenderKey: participant info missing ",
                    "",
                  ])),
                n,
              );
              return;
            }
            await r.createOrReplace(T(a, t, !1));
          },
          "markForgetSenderKey",
        );
    }
    function v(e, t) {
      var n = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var r = e[0],
              o = await r.get(n);
            if ((o == null ? void 0 : o.unackedSenderKeyHolders) != null) {
              var a = new Set(o.unackedSenderKeyHolders);
              (t.forEach(function (e) {
                return a.add(String(e));
              }),
                a.size !== o.unackedSenderKeyHolders.size &&
                  (await r.createOrReplace(
                    babelHelpers.extends({}, o, { unackedSenderKeyHolders: a }),
                  )));
            }
          },
          "recordSenderKeyDistribution",
        );
    }
    function S(e, t) {
      return e == null || e.unackedSenderKeyHolders == null
        ? !0
        : t.some(function (t) {
            var n = String(t);
            return f(e, n) || e.senderKey.get(n) === !0;
          });
    }
    async function R(e, t) {
      var n = await o("WAWebSchemaParticipant")
        .getParticipantTable()
        .get(e.toString());
      return (n == null ? void 0 : n.rotateKey) === !0
        ? "pending"
        : S(n, t)
          ? "held"
          : null;
    }
    function L(e, t, n) {
      n === void 0 && (n = !1);
      var r = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var a = e[0],
              i = await a.get(r);
            if (!(i == null || i.rotateKey || !S(i, t))) {
              if (n) {
                await a.createOrReplace(
                  babelHelpers.extends({}, i, {
                    unackedSenderKeyHolders: void 0,
                  }),
                );
                return;
              }
              (await a.createOrReplace(
                babelHelpers.extends({}, i, { rotateKey: !0 }),
              ),
                o("WAWebPostSenderKeyExpiredMetric").postSenderKeyExpiredMetric(
                  {
                    chatId: r,
                    deviceCount: i.senderKey.size,
                    expiryReason: o("WAWebWamEnumExpiryReason").EXPIRY_REASON
                      .IDENTITY_CHANGE,
                  },
                ));
            }
          },
          "rotateIfSenderKeyHolder",
        );
    }
    function E(e) {
      var t = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var n = e[0],
              r = await n.get(t);
            (r == null ? void 0 : r.unackedSenderKeyHolders) != null &&
              (await n.createOrReplace(
                babelHelpers.extends({}, r, {
                  unackedSenderKeyHolders: void 0,
                }),
              ));
          },
          "forgetSenderKeyDistribution",
        );
    }
    function k(e) {
      var t = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var n = e[0],
              r = await n.get(t);
            if (r) {
              var o = new Map();
              (r.senderKey.forEach(function (e, t) {
                return o.set(t, !1);
              }),
                await n.createOrReplace(
                  babelHelpers.extends({}, r, { senderKey: o, rotateKey: !1 }),
                ));
            }
          },
          "consumeGroupRotateKey",
        );
    }
    function I(e) {
      var t = e.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var n = e[0],
              r = await n.get(t);
            if (r) {
              var o = new Map();
              (r.senderKey.forEach(function (e, t) {
                return o.set(t, !1);
              }),
                await n.createOrReplace(
                  babelHelpers.extends({}, r, {
                    senderKey: o,
                    rotateKey: !1,
                    unackedSenderKeyHolders: new Set(),
                  }),
                ));
            }
          },
          "resetGroupSenderKeyRecords",
        );
    }
    function T(e, t, n) {
      var r = new Map(e.senderKey),
        a = o("WAWebABProps").getABPropConfigValue(
          "web_sender_key_rotation_fix_enabled",
        ),
        i = a && e.rotateKey,
        l = [];
      return (
        t.forEach(function (e) {
          if (!o("WAWebUserUtils").isMeDevice(e)) {
            var t = String(e);
            r.has(t)
              ? (r.set(t, n), l.push(t))
              : (!e.isLid() || (a && n)) && (i = !0);
          }
        }),
        babelHelpers.extends({}, e, {
          senderKey: r,
          rotateKey: i,
          staleType:
            e.staleType === o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
              ? o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
              : void 0,
          unackedSenderKeyHolders: n ? D(e, l) : g(e, l),
        })
      );
    }
    function D(e, t) {
      var n = e.unackedSenderKeyHolders;
      if (
        n == null ||
        t.length === 0 ||
        !o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyDistributionRecordEnabled()
      )
        return n;
      var r = new Set(n);
      return (
        t.forEach(function (e) {
          return r.delete(e);
        }),
        r
      );
    }
    function x(e, t) {
      return o("WAWebBackendApi").frontendSendAndReceive(
        "updateCachedDeviceCount",
        { groupWid: e, deviceCount: t },
      );
    }
    function $(e, t, n) {
      if (n !== "add") return t;
      var a = new Set(
        t.map(function (e) {
          return e.id.toString();
        }),
      );
      e.forEach(function (e) {
        a.has(e) && a.delete(e);
        var t = o("WAWebApiContact").getAlternateUserWid(
            o("WAWebWidFactory").createUserWidOrThrow(e),
          ),
          n = t == null ? void 0 : t.toString();
        !r("isStringNullOrEmpty")(n) && a.has(n) && a.delete(n);
      });
      var i = t.filter(function (e) {
        return a.has(e.id.toString());
      });
      return i;
    }
    async function P(e, t) {
      var n = e.map(function (e) {
          return e.id.toString();
        }),
        r = await o("WAWebSchemaParticipant").getParticipantTable().bulkGet(n),
        a = e.map(function (e, n) {
          var a,
            i = r[n];
          if (!i) return e;
          var l =
              ((a = i.pastParticipants) == null
                ? void 0
                : a.map(function (e) {
                    var t = e.jid,
                      n = e.leaveReason,
                      r = e.leaveTs;
                    return {
                      id: o("WAWebWidFactory").createWid(t),
                      leaveTs: r,
                      leaveReason: n,
                    };
                  })) || [],
            s = $(i.participants, l, t);
          return babelHelpers.extends({}, e, { pastParticipants: s });
        });
      return a;
    }
    function N() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var t = e[0],
              n = await o("WAWebSchemaParticipant").getParticipantTable().all(),
              r = [],
              a =
                o("WATimeUtils").DAY_SECONDS *
                o("WAWebGroupConstants").PAST_PARTICIPANT_EXPIRATION_DAYS;
            return (
              n.forEach(function (e) {
                var t,
                  n = (t = e.pastParticipants) != null ? t : [],
                  i = n.filter(function (e) {
                    var t = o("WATimeUtils").castToUnixTime(e.leaveTs),
                      n = o("WATimeUtils").happenedWithin(t, a);
                    return n;
                  });
                if (i.length !== n.length) {
                  var l = babelHelpers.extends({}, e, { pastParticipants: i });
                  r.push(l);
                }
              }),
              r.length > 0,
              t.bulkCreateOrReplace(r)
            );
          },
          "pruneExpiredPastParticipants",
        );
    }
    var M = new Map();
    function w(e, t) {
      M.set(e, t);
    }
    function A(e) {
      e != null ? M.delete(e) : M.clear();
    }
    async function F(e) {
      var t = M.get(e);
      if (t == null) {
        var n = await o("WAWebSchemaParticipant").getParticipantTable().get(e),
          r =
            !!n &&
            n.admins &&
            n.admins.some(function (e) {
              return o("WAWebUserUtils").isSerializedWidMe(e);
            });
        return (M.set(e, r), r);
      }
      return t;
    }
    ((l.GroupUnSyncedError = m),
      (l.getGroupSenderKeyList = p),
      (l.hasStaleSenderKeyHolder = _),
      (l.isUnackedSenderKeyHolder = f),
      (l.addUnackedSenderKeyHolders = g),
      (l.getGroupSenderKeyListFromParticipantRecord = y),
      (l.markHasSenderKey = C),
      (l.markForgetSenderKey = b),
      (l.recordSenderKeyDistribution = v),
      (l.getSenderKeyRotationNeed = R),
      (l.rotateIfSenderKeyHolder = L),
      (l.forgetSenderKeyDistribution = E),
      (l.consumeGroupRotateKey = k),
      (l.resetGroupSenderKeyRecords = I),
      (l.injectPastParticipantsFromDB = P),
      (l.pruneExpiredPastParticipants = N),
      (l.setAdminshipCache = w),
      (l.clearAdminshipCache = A),
      (l.isCurrentUserGroupAdmin = F));
  },
  98,
);
