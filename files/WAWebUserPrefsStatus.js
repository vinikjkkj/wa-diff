__d(
  "WAWebUserPrefsStatus",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebApiUserPrefs",
    "WAWebModelStorageUtils",
    "WAWebSendMsgCommonApi",
    "WAWebStatusContactUtils",
    "WAWebStatusCustomListUtils",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsStatusType",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(e) {
      (await d(e), m(e));
    }
    function d(e) {
      return o("WAWebApiUserPrefs").bulkCreateOrReplaceUserPrefs(
        p(e).map(function (e) {
          var t = e.key,
            n = e.value;
          return { key: t, value: n };
        }),
      );
    }
    function m(e) {
      var t = p(e);
      []
        .concat(
          t.filter(function (e) {
            var t = e.key;
            return (
              t !==
              o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_PRIVACY_SETTING
            );
          }),
          t.filter(function (e) {
            var t = e.key;
            return (
              t ===
              o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_PRIVACY_SETTING
            );
          }),
        )
        .forEach(function (e) {
          var t = e.key,
            n = e.value;
          o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.applyCommittedSet(
            t,
            n,
          );
        });
    }
    function p(e) {
      var t = e.customLists,
        n = e.list,
        r = e.setting;
      return _({
        setting: r,
        allowList:
          r === o("WAWebUserPrefsStatusType").StatusPrivacySettingType.AllowList
            ? n
            : void 0,
        denyList:
          r === o("WAWebUserPrefsStatusType").StatusPrivacySettingType.DenyList
            ? n
            : void 0,
        customLists: t,
      });
    }
    function _(e) {
      var t = [],
        n = e.allowList,
        r = e.customLists,
        a = e.denyList,
        i = e.setting;
      return (
        i != null &&
          t.push({
            key: o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
              .STATUS_PRIVACY_SETTING,
            value: i,
          }),
        n != null &&
          t.push({
            key: o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_ALLOW_LIST,
            value: Array.from(
              new Set(
                n.map(function (e) {
                  return String(o("WAWebWidFactory").asUserWidOrThrow(e));
                }),
              ),
            ),
          }),
        a != null &&
          t.push({
            key: o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_DENY_LIST,
            value: Array.from(
              new Set(
                a.map(function (e) {
                  return String(o("WAWebWidFactory").asUserWidOrThrow(e));
                }),
              ),
            ),
          }),
        r != null &&
          t.push({
            key: o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_CUSTOM_LISTS,
            value: r.map(f),
          }),
        t
      );
    }
    function f(e) {
      var t = e.emoji,
        n = e.isSelected,
        r = e.listId,
        o = e.members,
        a = e.name;
      return {
        listId: r,
        name: a,
        emoji: t,
        isSelected: n,
        members: Array.from(new Set(o.map(String))),
      };
    }
    async function g() {
      return (
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_PRIVACY_SETTING,
        ) || o("WAWebUserPrefsStatusType").StatusPrivacySettingType.Contact
      );
    }
    async function h() {
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "UserPrefsStatus: staring to getStatusAllowList",
          ])),
      );
      var t = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_ALLOW_LIST,
      );
      return t != null ? t.map(o("WAWebWidFactory").createWid) : [];
    }
    async function y() {
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "UserPrefsStatus: staring to getStatusDenyList",
          ])),
      );
      var e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_DENY_LIST,
      );
      return e != null ? e.map(o("WAWebWidFactory").createWid) : [];
    }
    async function C() {
      var e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_CUSTOM_LISTS,
      );
      return e == null
        ? null
        : e.map(function (e) {
            return babelHelpers.extends({}, e, {
              members: e.members.map(o("WAWebWidFactory").createWid),
            });
          });
    }
    async function b() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs", "contact"],
          async function () {
            var e = await g(),
              t;
            switch (e) {
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .AllowList:
                return {
                  setting: o("WAWebUserPrefsStatusType")
                    .StatusPrivacySettingType.AllowList,
                  list: await h(),
                };
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .DenyList:
                return (
                  (t = new Set((await y()).map(String))),
                  {
                    setting: o("WAWebUserPrefsStatusType")
                      .StatusPrivacySettingType.DenyList,
                    list: (
                      await o("WAWebStatusContactUtils").getStatusContacts()
                    ).filter(function (e) {
                      var n = e.isUser()
                          ? o("WAWebApiContact").getAlternateUserWid(
                              o("WAWebWidFactory").asUserWidOrThrow(e),
                            )
                          : null,
                        r = t.has(e.toString()),
                        a = n == null ? !1 : t.has(n.toString());
                      return !r && !a;
                    }),
                  }
                );
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .Contact:
                return {
                  setting: o("WAWebUserPrefsStatusType")
                    .StatusPrivacySettingType.Contact,
                  list: await o("WAWebStatusContactUtils").getStatusContacts(),
                };
              case o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                .CustomList:
                return v();
            }
          },
          "readStatusPrivacyList",
        );
    }
    async function v() {
      var e,
        t = o("WAWebStatusCustomListUtils").getSelectedCustomList(
          (e = await C()) != null ? e : [],
        );
      return {
        setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType
          .CustomList,
        list: o("WAWebStatusCustomListUtils").getCustomListUsers(t),
        customList: t,
      };
    }
    async function S() {
      return (
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SHARE_TO_FB,
        ) === !0
      );
    }
    async function R() {
      return (
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SHARE_TO_IG,
        ) === !0
      );
    }
    async function L(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SHARE_TO_FB,
        e,
      );
    }
    async function E(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SHARE_TO_IG,
        e,
      );
    }
    async function k() {
      return (
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_RESHARE_ALLOWED,
        ) === !0
      );
    }
    async function I(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_RESHARE_ALLOWED,
        e,
      );
    }
    async function T() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          async function () {
            var e = await g(),
              t = await h(),
              n = await y(),
              r = await C();
            return babelHelpers.extends(
              { setting: e, allowList: t, denyList: n },
              r != null ? { customLists: r } : {},
            );
          },
          "readStatusPrivacySettings",
        );
    }
    async function D() {
      var e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
      );
      return e || { rotateKey: !1, senderKey: new Set() };
    }
    var x = 0,
      $ = new Map(),
      P = 0,
      N = new Map();
    function M() {
      return x;
    }
    function w() {
      return P;
    }
    function A(e) {
      var t = e.map(String);
      return (
        t.forEach(function (e) {
          var t;
          $.set(e, ((t = $.get(e)) != null ? t : 0) + 1);
        }),
        function () {
          t.forEach(function (e) {
            var t,
              n = ((t = $.get(e)) != null ? t : 1) - 1;
            n > 0 ? $.set(e, n) : $.delete(e);
          });
        }
      );
    }
    async function F(e, t) {
      var n = t === void 0 ? { keepPendingRotation: !1 } : t,
        r = n.epoch,
        a = n.forgetSeq,
        i = n.keepPendingRotation;
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          async function () {
            var t = await D();
            if (!(i && (t.rotateKey || r !== x))) {
              var n = t.rotateKey ? new Set() : t.senderKey;
              (e
                .filter(function (e) {
                  return !O(String(e), a);
                })
                .forEach(function (e) {
                  n.add(String(e));
                }),
                await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                  o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
                  { rotateKey: !1, senderKey: n },
                ));
            }
          },
          "markStatusHasSenderKey",
        );
    }
    function O(e, t) {
      var n;
      return t == null || !r("justknobx")._("6798") || !r("justknobx")._("7420")
        ? !1
        : ((n = N.get(e)) != null ? n : 0) > t;
    }
    async function B() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          async function () {
            (x++,
              await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
                { rotateKey: !1, senderKey: new Set() },
              ));
          },
          "consumeStatusSenderKeyRotation",
        );
    }
    async function W(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          async function () {
            var t = await D();
            if (!t.rotateKey) {
              var n = o("WAWebABProps").getABPropConfigValue(
                  "web_status_sender_key_rotation_enabled",
                ),
                r = e.some(function (e) {
                  return t.senderKey.has(String(e)) || (n && $.has(String(e)));
                });
              r &&
                (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                  o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
                  { rotateKey: !0, senderKey: new Set() },
                ));
            }
          },
          "markStatusSenderKeyRotate",
        );
    }
    async function q(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          async function () {
            var t = await D();
            (P++,
              e.forEach(function (e) {
                if (
                  (t.senderKey.delete(String(e)),
                  N.set(String(e), P),
                  e.isUser())
                ) {
                  var n = o("WAWebApiContact").getAlternateDeviceWid(
                    o("WAWebWidFactory").createDeviceWidFromWidOrThrow(e),
                  );
                  n != null &&
                    (t.senderKey.delete(String(n)), N.set(String(n), P));
                }
              }),
              await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
                { rotateKey: t.rotateKey, senderKey: t.senderKey },
              ));
          },
          "forgetStatusSenderKeys",
        );
    }
    async function U(e, t) {
      var n = await V(e),
        r = await H(n, t),
        o = r.after,
        a = r.before,
        i = r.changed;
      return {
        alternateDeviceWid: n.alternate,
        aliasResolution: n.aliasResolution,
        before: a,
        after: o,
        changed: i,
      };
    }
    async function V(e) {
      await o("WAWebApiContact").warmUpAllLidPnMappings(null);
      var t = String(e),
        n = o("WAWebApiContact").getAlternateDeviceWid(e),
        r = n != null ? String(n) : null,
        a = r != null ? "resolved" : "unresolved";
      return {
        exact: t,
        alternate: r,
        aliasResolution: a,
        all: r != null ? [t, r] : [t],
      };
    }
    async function H(e, t) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          async function () {
            var n = await D(),
              a = G(e, n.senderKey);
            if (t === "preview" || e.aliasResolution === "unresolved")
              return { before: a, after: a, changed: !1 };
            var i = new Set(n.senderKey),
              l = !1;
            if (
              (e.all.forEach(function (e) {
                l = i.delete(e) || l;
              }),
              !l)
            )
              return { before: a, after: a, changed: !1 };
            var s = { rotateKey: n.rotateKey, senderKey: i };
            await o("WAWebApiUserPrefs").createOrReplaceUserPref({
              key: o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
              value: s,
            });
            try {
              o(
                "WAWebUserPrefsIndexedDBStorage",
              ).userPrefsIdb.applyCommittedSet(
                o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
                s,
              );
            } catch (e) {
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "UserPrefsStatus: durable sender-key reset committed, cache sync failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("status-sender-key-cache-sync-failed");
            }
            return { before: a, after: G(e, i), changed: !0 };
          },
          "applyStatusSenderKeyDistribution",
        );
    }
    function G(e, t) {
      var n = e.alternate;
      return {
        exact: t.has(e.exact) ? [e.exact] : [],
        alternate: n != null && t.has(n) ? [n] : [],
      };
    }
    async function z(e, t) {
      var n = t.isFullAudience,
        r = await D();
      if (r.rotateKey || r.senderKey.size === 0)
        return {
          rotateKey: r.rotateKey,
          skDistribList: e,
          participantList: [],
        };
      var a = [],
        i = [],
        l = 0;
      return (
        e.forEach(function (e) {
          r.senderKey.has(String(e))
            ? (o("WAWebSendMsgCommonApi").isPrimaryDevice(e) && a.push(e), l++)
            : o("WAWebUserUtils").isMeDevice(e) || i.push(e);
        }),
        n && l < r.senderKey.size
          ? (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
              o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.STATUS_SENDER_KEY,
              { rotateKey: !0, senderKey: new Set() },
            ),
            { rotateKey: !0, skDistribList: e, participantList: [] })
          : { rotateKey: r.rotateKey, skDistribList: i, participantList: a }
      );
    }
    ((l.setStatusPrivacyConfig = c),
      (l.writeStatusPrivacyConfig = d),
      (l.applyCommittedStatusPrivacyConfig = m),
      (l.calculateStatusPrivacyUpdateEntries = _),
      (l.getStatusPrivacySetting = g),
      (l.getStatusAllowList = h),
      (l.getStatusDenyList = y),
      (l.getStatusCustomLists = C),
      (l.getStatusList = b),
      (l.getShareToFB = S),
      (l.getShareToIG = R),
      (l.persistShareToFB = L),
      (l.persistShareToIG = E),
      (l.getStatusReshareAllowed = k),
      (l.persistStatusReshareAllowed = I),
      (l.getStatusPrivacySettingConfig = T),
      (l.getStatusSenderKeyMap = D),
      (l.getStatusSenderKeyEpoch = M),
      (l.getStatusSenderKeyForgetSeq = w),
      (l.trackStatusSenderKeyDistribution = A),
      (l.markStatusHasSenderKey = F),
      (l.consumeStatusSenderKeyRotation = B),
      (l.markStatusSenderKeyRotate = W),
      (l.markForgetStatusSenderKey = q),
      (l.previewOrResetStatusSenderKeyDistribution = U),
      (l.getStatusSkDistribList = z));
  },
  98,
);
