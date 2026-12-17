__d(
  "WAWebGroupRootKeyStore",
  [
    "WALogger",
    "WAPromiseEach",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyDeferredMsgs",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebModelStorageUtils",
    "WAWebSchemaGroupRootKey",
    "WAWebSchemaGroupRootKeyState",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["groupJid"],
      s,
      u = -1,
      c = 1e3,
      d = new Map();
    function m() {
      return (
        o("WAWebSchemaGroupRootKey").canUseGroupRootKeyTable() &&
        o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()
      );
    }
    function p(e) {
      return e.expiryTs === u;
    }
    async function _(e, t) {
      if (!m()) return null;
      var n = await o("WAWebSchemaGroupRootKey")
        .getGroupRootKeyTable()
        .get([o("WAWebWidToJid").widToGroupJid(e), t]);
      return n != null && !p(n) ? re(n) : null;
    }
    async function f(e, t) {
      if (!m()) return null;
      var n = await o("WAWebSchemaGroupRootKey")
        .getGroupRootKeyTable()
        .get([o("WAWebWidToJid").widToGroupJid(e), t]);
      return n != null && !p(n) ? n.createdTs : null;
    }
    async function g(e) {
      if (!m()) return [];
      var t = await o("WAWebSchemaGroupRootKey")
        .getGroupRootKeyTable()
        .equals(["groupJid"], o("WAWebWidToJid").widToGroupJid(e));
      return t
        .filter(function (e) {
          return !p(e);
        })
        .map(re)
        .sort(function (e, t) {
          return t.keyId - e.keyId;
        });
    }
    async function h(e) {
      if (!m()) return [];
      var t = await o("WAWebSchemaGroupRootKey")
        .getGroupRootKeyTable()
        .equals(["groupJid"], o("WAWebWidToJid").widToGroupJid(e));
      return t
        .filter(p)
        .map(function (e) {
          return {
            createdTs: K(e),
            keyId: e.keyId,
            rootKey: new Uint8Array(e.rootKey),
          };
        })
        .sort(function (e, t) {
          return t.keyId - e.keyId;
        });
    }
    async function y() {
      if (!m()) return [];
      var e = await o("WAWebSchemaGroupRootKey")
        .getGroupRootKeyTable()
        .equalsPrimaryKeys(["expiryTs"], u);
      return Array.from(
        new Set(
          e.map(function (e) {
            var t = e[0];
            return t;
          }),
        ),
      );
    }
    async function C(e) {
      var t = e.createdTs,
        n = e.groupWid,
        r = e.keyId,
        a = e.now,
        i = e.rootKey;
      if (m()) {
        var l = o("WAWebWidToJid").widToGroupJid(n);
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["group-root-key"],
            async function (e) {
              var n = e[0];
              (await n.get([l, r])) == null &&
                (await n.createOrReplace({
                  groupJid: l,
                  keyId: r,
                  rootKey: oe(i),
                  createdTs: a,
                  expiryTs: u,
                  keyOrigin: t == null ? void 0 : { createdTs: t },
                }));
            },
            "stageGroupRootKey",
          );
      }
    }
    async function b(e, t, n, r) {
      if ((r === void 0 && (r = !1), !m())) return 0;
      var a = o("WAWebWidToJid").widToGroupJid(e),
        i = await Z(e);
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key"],
          async function (e) {
            var o = e[0],
              l = await o.equals(["groupJid"], a),
              s = l.filter(p),
              u = l.filter(function (e) {
                return !p(e);
              }),
              c = [],
              d = [];
            return (
              s
                .sort(function (e, t) {
                  return t.keyId - e.keyId;
                })
                .forEach(function (e) {
                  if (!(e.keyId > t)) {
                    if (e.keyId === t && !r) {
                      d.push([a, e.keyId]);
                      return;
                    }
                    var o = J(e.keyId, u, i, n);
                    if (Y(o, n)) {
                      d.push([a, e.keyId]);
                      return;
                    }
                    var l = ne(e, "companion_imported", o);
                    (c.push(l), u.push(l));
                  }
                }),
              c.length > 0 && (await o.bulkCreateOrReplace(c)),
              d.length > 0 && (await o.bulkRemove(d)),
              c.length
            );
          },
          "promoteStagedGroupRootKeys",
        );
    }
    function v(e, t) {
      return (
        (e == null ? void 0 : e.serverKeyUpdateTime) ===
          (t == null ? void 0 : t.serverKeyUpdateTime) && S(e, t)
      );
    }
    function S(e, t) {
      var n = e == null ? void 0 : e.serverGroupPublicKey,
        r = t == null ? void 0 : t.serverGroupPublicKey;
      return (
        (e == null ? void 0 : e.serverKeyId) ===
          (t == null ? void 0 : t.serverKeyId) &&
        (n == null || r == null
          ? n == null && r == null
          : o("WAWebGroupRootKeyCrypto").constantTimeEqual(
              new Uint8Array(n),
              new Uint8Array(r),
            ))
      );
    }
    async function R(e, t, n) {
      var r = o("WAWebWidToJid").widToGroupJid(e);
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key", "group-root-key-state"],
          async function (e) {
            var a,
              i = e[0],
              l = e[1],
              s = await Promise.all([i.get([r, t.keyId]), l.get(r)]),
              u = s[0],
              c = s[1];
            if (
              u == null ||
              u.expiryTs == null ||
              (c == null ? void 0 : c.serverKeyId) !== t.keyId ||
              !v(n, c) ||
              !o("WAWebGroupRootKeyCrypto").constantTimeEqual(
                new Uint8Array(u.rootKey),
                t.rootKey,
              )
            )
              return !1;
            var d = (a = u.keyOrigin) == null ? void 0 : a.source;
            return !p(u) &&
              (d == null || d === "server_verified" || d === "self_created")
              ? !1
              : (await i.remove([r, t.keyId]), !0);
          },
          "deleteUnverifiedGroupRootKey",
        );
    }
    async function L(e) {
      if (m()) {
        var t = o("WAWebWidToJid").widToGroupJid(e);
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["group-root-key"],
            async function (e) {
              var n = e[0],
                r = (await n.equals(["groupJid"], t))
                  .filter(p)
                  .map(function (e) {
                    return [t, e.keyId];
                  });
              r.length > 0 && (await n.bulkRemove(r));
            },
            "deleteStagedGroupRootKeys",
          );
      }
    }
    async function E(e, t) {
      var n = await j(e, t);
      return n != null && !p(n) ? K(n) : null;
    }
    async function k(e) {
      var t,
        n = await g(e);
      return (t = n.find(function (e) {
        return e.isCurrent;
      })) != null
        ? t
        : null;
    }
    async function I(e) {
      var t = e.groupWid,
        n = e.keyCreatedTs,
        r = e.keyId,
        a = e.now,
        i = e.rootKey,
        l = e.source,
        s = l === void 0 ? "server_verified" : l;
      if (m()) {
        var u = o("WAWebWidToJid").widToGroupJid(t),
          c = await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["group-root-key"],
              async function (e) {
                var t,
                  l,
                  c,
                  d,
                  m = e[0],
                  _ = (await m.equals(["groupJid"], u)).filter(function (e) {
                    return !p(e);
                  }),
                  f = _.find(function (e) {
                    return e.keyId === r;
                  }),
                  g =
                    (f == null ? void 0 : f.expiryTs) == null
                      ? f == null || (t = f.keyOrigin) == null
                        ? void 0
                        : t.createdTs
                      : null,
                  h = Math.min((l = n != null ? n : g) != null ? l : a, a),
                  y = _.filter(function (e) {
                    return e.expiryTs == null && e.keyId !== r;
                  }).map(function (e) {
                    var t,
                      n,
                      r,
                      o,
                      i =
                        (t =
                          (n = e.keyOrigin) == null
                            ? void 0
                            : n.supersededTs) != null
                          ? t
                          : a;
                    return ne(
                      babelHelpers.extends({}, e, {
                        keyOrigin: babelHelpers.extends({}, e.keyOrigin, {
                          lastCurrentTs: i,
                        }),
                      }),
                      (r = (o = e.keyOrigin) == null ? void 0 : o.source) !=
                        null
                        ? r
                        : "server_verified",
                      i,
                    );
                  }),
                  C = {
                    groupJid: u,
                    keyId: r,
                    rootKey: oe(i),
                    createdTs:
                      (c = f == null ? void 0 : f.createdTs) != null ? c : a,
                    expiryTs: null,
                    keyOrigin: {
                      source:
                        (f == null || (d = f.keyOrigin) == null
                          ? void 0
                          : d.source) === "self_created"
                          ? "self_created"
                          : s,
                      createdTs: h,
                    },
                  },
                  b = _.filter(function (e) {
                    return e.keyId !== r && e.expiryTs != null;
                  }),
                  v = new Map(
                    [].concat(b, y).map(function (e) {
                      return [e.keyId, e];
                    }),
                  ),
                  S = ee(C, Array.from(v.values()), a);
                for (var R of S) v.set(R.keyId, R);
                await m.bulkCreateOrReplace([].concat(y, S, [C]));
                var L = Array.from(v.values())
                  .filter(function (e) {
                    return Q(e, a);
                  })
                  .map(function (e) {
                    return [u, e.keyId];
                  });
                return (
                  L.length > 0 && (await m.bulkRemove(L)),
                  f == null ||
                    f.expiryTs != null ||
                    !o("WAWebGroupRootKeyCrypto").constantTimeEqual(
                      new Uint8Array(f.rootKey),
                      i,
                    )
                );
              },
              "storeCurrentGroupRootKey",
            );
        c &&
          o("WAWebGroupRootKeyEntryPoints").onStoredCurrentGroupRootKeyChanged(
            t,
          );
      }
    }
    async function T(e, t, n, r) {
      await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key"],
          async function (a) {
            var i = a[0],
              l = (
                await i.equals(
                  ["groupJid"],
                  o("WAWebWidToJid").widToGroupJid(e),
                )
              ).filter(function (e) {
                return !p(e);
              }),
              s = l.find(function (e) {
                return e.keyId === t && e.expiryTs == null;
              });
            if (s != null) {
              var u = babelHelpers.extends({}, s, {
                keyOrigin: babelHelpers.extends({}, s.keyOrigin, {
                  createdTs: Math.min(n, r),
                }),
              });
              await i.bulkCreateOrReplace([u].concat(ee(u, l, r, K(s))));
            }
          },
          "recordCurrentRootKeyCreationTime",
        );
    }
    async function D(e, t, n) {
      m() &&
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["group-root-key"],
            async function (r) {
              var a,
                i = r[0],
                l = (
                  await i.equals(
                    ["groupJid"],
                    o("WAWebWidToJid").widToGroupJid(e),
                  )
                ).find(function (e) {
                  return e.expiryTs == null && !p(e);
                });
              l != null &&
                l.keyId < t &&
                ((a = l.keyOrigin) == null ? void 0 : a.supersededTs) == null &&
                (await i.createOrReplace(
                  babelHelpers.extends({}, l, {
                    keyOrigin: babelHelpers.extends({}, l.keyOrigin, {
                      supersededTs: n,
                    }),
                  }),
                ));
            },
            "markCurrentGroupRootKeySuperseded",
          ));
    }
    async function x(e) {
      var t = e.expiryTs,
        n = e.groupWid,
        r = e.keyId,
        a = e.now,
        i = e.rootKey;
      if (m()) {
        var l = o("WAWebSchemaGroupRootKey").getGroupRootKeyTable();
        (await l.get([o("WAWebWidToJid").widToGroupJid(n), r])) == null &&
          (await l.createOrReplace({
            groupJid: o("WAWebWidToJid").widToGroupJid(n),
            keyId: r,
            rootKey: oe(i),
            createdTs: a,
            expiryTs: t,
          }));
      }
    }
    async function $(e, t, n) {
      n === void 0 && (n = Date.now());
      var r = await j(e, t);
      return r != null && !p(r) && !Q(r, n) ? re(r) : null;
    }
    async function P(e, t, n) {
      n === void 0 && (n = Date.now());
      var r = await j(e, t);
      return r != null && !p(r) && !Q(r, n) && (r.expiryTs == null || M(r))
        ? new Uint8Array(r.rootKey)
        : null;
    }
    async function N(e, t, n) {
      var r;
      n === void 0 && (n = Date.now());
      var o = await j(e, t);
      return (
        o != null &&
        o.expiryTs != null &&
        !p(o) &&
        !Q(o, n) &&
        ((r = o.keyOrigin) == null ? void 0 : r.source) === "member_shared"
      );
    }
    function M(e) {
      var t = e.keyOrigin;
      return t == null || (t.source != null && t.source !== "member_shared");
    }
    async function w(e, t, n) {
      if (!m()) return !1;
      var r = await Promise.all([
          o("WAWebSchemaGroupRootKey")
            .getGroupRootKeyTable()
            .equals(["groupJid"], o("WAWebWidToJid").widToGroupJid(e)),
          Z(e),
        ]),
        a = r[0],
        i = r[1],
        l = a.find(function (e) {
          return e.keyId === t;
        });
      return l != null && !p(l) ? Q(l, n) : Y(J(t, a, i, n), n);
    }
    async function A(e, t) {
      if (!m()) return [];
      var n = await o("WAWebSchemaGroupRootKey")
        .getGroupRootKeyTable()
        .equals(["groupJid"], o("WAWebWidToJid").widToGroupJid(e));
      return n
        .flatMap(function (e) {
          var n;
          return e.expiryTs != null && !p(e) && !Q(e, t)
            ? [
                {
                  keyId: e.keyId,
                  rootKey: new Uint8Array(e.rootKey),
                  createdTs: K(e),
                  isTrusted:
                    ((n = e.keyOrigin) == null ? void 0 : n.source) != null &&
                    M(e),
                },
              ]
            : [];
        })
        .sort(function (e, t) {
          return t.keyId - e.keyId;
        });
    }
    async function F(e) {
      var t = e.createdTs,
        n = e.groupWid,
        r = e.keyId,
        a = e.now,
        i = e.rootKey,
        l = e.source;
      if (!m()) return !1;
      var s = o("WAWebWidToJid").widToGroupJid(n),
        u = await Z(n);
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key"],
          async function (e) {
            var n,
              c = e[0],
              d = await c.equals(["groupJid"], s),
              m = d.find(function (e) {
                return e.keyId === r;
              }),
              _ = d.filter(function (e) {
                return e.keyId !== r && !p(e);
              });
            if (m == null) {
              var f = J(r, _, u, a);
              if (Y(f, a)) return !1;
              var g = ne(
                {
                  groupJid: s,
                  keyId: r,
                  rootKey: oe(i),
                  createdTs: a,
                  keyOrigin: { createdTs: Math.min(t, a) },
                },
                l,
                f,
              );
              return (await c.createOrReplace(g), !0);
            }
            var h = (n = m.keyOrigin) == null ? void 0 : n.source;
            if (
              p(m) ||
              m.expiryTs == null ||
              Q(m, a) ||
              M(m) ||
              (h === "member_shared" && l === "member_shared")
            )
              return !1;
            var y = o("WAWebGroupRootKeyCrypto").constantTimeEqual(
                new Uint8Array(m.rootKey),
                i,
              ),
              C = babelHelpers.extends({}, m, {
                rootKey: y ? m.rootKey : oe(i),
                keyOrigin: babelHelpers.extends({}, m.keyOrigin, {
                  source: l,
                  createdTs: Math.min(t, a),
                }),
              });
            return (await c.createOrReplace(C), !0);
          },
          "storeOlderGroupRootKey",
        );
    }
    async function O(e, t) {
      t === void 0 &&
        (t = function () {
          return !0;
        });
      var n = o("WAWebWidToJid").widToGroupJid(e),
        a = [
          function () {
            return t()
              ? o(
                  "WAWebGroupRootKeyDeferredMsgs",
                ).deleteDeferredGroupRootKeyMsgs(e, t)
              : Promise.resolve();
          },
        ].concat(
          m()
            ? [
                function () {
                  return B(n, t);
                },
              ]
            : [],
        ),
        i = await Promise.allSettled(
          a.map(function (e) {
            return e();
          }),
        ),
        l = await Promise.allSettled(
          a
            .filter(function (e, t) {
              return i[t].status === "rejected";
            })
            .map(function (e) {
              return e();
            }),
        ),
        u = l.find(function (e) {
          return e.status === "rejected";
        });
      (u == null ? void 0 : u.status) === "rejected" &&
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to delete the keys of a group the user left",
              ])),
          )
          .catching(r("getErrorSafe")(u.reason))
          .sendLogs("group-root-key-delete-failed");
    }
    async function B(e, t) {
      var n = await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key", "group-root-key-state"],
          async function (n) {
            var r = n[0],
              o = n[1];
            return t()
              ? (await r.bulkRemoveByIndex(["groupJid"], [e]),
                await o.remove(e),
                !0)
              : !1;
          },
          "deleteGroupRootKeysAndState",
        );
      if (n) {
        var r = e + ":";
        d.forEach(function (e, t) {
          t.startsWith(r) && d.delete(t);
        });
      }
    }
    async function W(e) {
      o("WAWebSchemaGroupRootKey").canUseGroupRootKeyTable() &&
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["group-root-key"],
            async function (t) {
              var n = t[0],
                r = await n.between(["expiryTs"], 0, Number.MAX_SAFE_INTEGER, {
                  shouldDecrypt: !1,
                  upperInclusive: !0,
                }),
                o = r
                  .filter(function (t) {
                    return Q(t, e);
                  })
                  .map(function (e) {
                    return [e.groupJid, e.keyId];
                  });
              o.length > 0 && (await n.bulkRemove(o));
            },
            "pruneExpiredGroupRootKeys",
          ),
        await q(e));
    }
    async function q(e) {
      o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["group-root-key", "group-root-key-state"],
            async function (t) {
              var n = t[0],
                r = t[1],
                a = [],
                i = await r.all({ shouldDecrypt: !1 });
              (await o("WAPromiseEach").promiseEach(i, async function (t) {
                var r = t.groupJid,
                  o = t.highestVerifiedKeyId,
                  i = t.serverKeyId;
                if (i != null) {
                  if (o === i) {
                    var l = await n.get([r, i], !1);
                    if (l != null && l.expiryTs == null) return;
                  }
                  var s = await n.equals(["groupJid"], r, {
                      shouldDecrypt: !1,
                    }),
                    u = s.find(function (t) {
                      var n;
                      return (
                        t.expiryTs == null &&
                        t.keyId < i &&
                        ((n = t.keyOrigin) == null ? void 0 : n.supersededTs) !=
                          null &&
                        Q(t, e)
                      );
                    });
                  u != null && a.push([r, u.keyId]);
                }
              }),
                a.length > 0 && (await n.bulkRemove(a)));
            },
            "pruneExpiredSupersededCurrentRows",
          ));
    }
    async function U(t) {
      if (!m()) return null;
      var n = await o("WAWebSchemaGroupRootKeyState")
        .getGroupRootKeyStateTable()
        .get(o("WAWebWidToJid").widToGroupJid(t));
      if (n == null) return null;
      var r = n.groupJid,
        a = babelHelpers.objectWithoutPropertiesLoose(n, e);
      return a;
    }
    async function V() {
      return m()
        ? o("WAWebSchemaGroupRootKeyState").getGroupRootKeyStateTable().all()
        : [];
    }
    async function H(e, t, n) {
      if (!m()) return !1;
      var r = o("WAWebWidToJid").widToGroupJid(e);
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key-state"],
          async function (e) {
            var o,
              a,
              i,
              l = e[0],
              s = (o = await l.get(r)) == null ? void 0 : o.recoveryMembership;
            return n <= ((a = s == null ? void 0 : s[t]) != null ? a : 0)
              ? !1
              : (await l.createOrMerge(r, {
                  groupJid: r,
                  recoveryMembership: babelHelpers.extends(
                    {},
                    s,
                    ((i = {}), (i[t] = n), i),
                  ),
                }),
                !0);
          },
          "recordRootKeyMembershipEvent",
        );
    }
    async function G(e, t) {
      if (m()) {
        var n = o("WAWebWidToJid").widToGroupJid(e);
        await o("WAWebSchemaGroupRootKeyState")
          .getGroupRootKeyStateTable()
          .createOrMerge(n, babelHelpers.extends({}, t, { groupJid: n }));
      }
    }
    async function z(e, t, n) {
      if (
        (n === void 0 &&
          (n = function () {
            return !0;
          }),
        !m())
      )
        return !1;
      var r = o("WAWebWidToJid").widToGroupJid(e);
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["group-root-key-state"],
          async function (e) {
            var o = e[0],
              a = await o.get(r);
            return a == null || !n(a) ? !1 : (await o.merge(r, t), !0);
          },
          "updateExistingGroupRootKeyState",
        );
    }
    async function j(e, t) {
      return m()
        ? o("WAWebSchemaGroupRootKey")
            .getGroupRootKeyTable()
            .get([o("WAWebWidToJid").widToGroupJid(e), t])
        : null;
    }
    function K(e) {
      var t, n;
      return (t = (n = e.keyOrigin) == null ? void 0 : n.createdTs) != null
        ? t
        : e.createdTs;
    }
    function Q(e, t) {
      var n;
      if (p(e)) return !1;
      var r = (n = e.keyOrigin) == null ? void 0 : n.supersededTs;
      return r != null ? Y(r, t) : e.expiryTs != null && e.expiryTs <= t;
    }
    function X(e) {
      var t = o("WAWebGroupRootKeyGatingUtils").getKeyHistoryRetentionMs();
      return t != null ? e + t : Number.MAX_SAFE_INTEGER;
    }
    function Y(e, t) {
      var n = o("WAWebGroupRootKeyGatingUtils").getKeyHistoryRetentionMs();
      return n != null && e + n <= t;
    }
    function J(e, t, n, r) {
      var o = []
        .concat(
          n != null && n.keyId > e ? [n] : [],
          t
            .filter(function (t) {
              return t.keyId > e && te(t);
            })
            .map(function (e) {
              return { keyId: e.keyId, createdTs: K(e) };
            }),
        )
        .sort(function (e, t) {
          return e.keyId - t.keyId;
        })[0];
      return o != null ? Math.min(o.createdTs, r) : r;
    }
    async function Z(e) {
      var t = await U(e);
      return (t == null ? void 0 : t.serverKeyId) != null &&
        t.serverKeyUpdateTime != null
        ? { keyId: t.serverKeyId, createdTs: t.serverKeyUpdateTime * c }
        : null;
    }
    function ee(e, t, n, r) {
      var o = Math.min(K(e), n);
      return t.flatMap(function (n) {
        var a,
          i,
          l,
          s = (a = n.keyOrigin) == null ? void 0 : a.supersededTs;
        if (n.expiryTs == null || n.keyId >= e.keyId || s == null) return [];
        var u =
            (i = (l = n.keyOrigin) == null ? void 0 : l.lastCurrentTs) != null
              ? i
              : -1 / 0,
          c = r != null && s === Math.max(u, r);
        if (
          !c &&
          t.some(function (t) {
            return t.keyId > n.keyId && t.keyId < e.keyId && te(t);
          })
        )
          return [];
        var d = Math.max(u, o);
        return d < s || (r != null && d > s)
          ? [
              babelHelpers.extends({}, n, {
                expiryTs: X(d),
                keyOrigin: babelHelpers.extends({}, n.keyOrigin, {
                  supersededTs: d,
                }),
              }),
            ]
          : [];
      });
    }
    function te(e) {
      return !p(e) && (e.expiryTs == null || M(e));
    }
    function ne(e, t, n) {
      var r, o;
      return babelHelpers.extends({}, e, {
        expiryTs: X(n),
        keyOrigin: babelHelpers.extends({}, e.keyOrigin, {
          source: t,
          createdTs:
            (r = (o = e.keyOrigin) == null ? void 0 : o.createdTs) != null
              ? r
              : e.createdTs,
          supersededTs: n,
        }),
      });
    }
    function re(e) {
      return {
        keyId: e.keyId,
        rootKey: new Uint8Array(e.rootKey),
        isCurrent: e.expiryTs == null,
      };
    }
    function oe(e) {
      return e.slice().buffer;
    }
    ((l.pastKeyRequests = d),
      (l.canUseGroupRootKeyStore = m),
      (l.isStagedGroupRootKeyRow = p),
      (l.getGroupRootKey = _),
      (l.getGroupRootKeyStoredTs = f),
      (l.getGroupRootKeys = g),
      (l.getStagedGroupRootKeys = h),
      (l.getGroupsWithStagedRootKeys = y),
      (l.stageGroupRootKey = C),
      (l.promoteStagedGroupRootKeys = b),
      (l.hasSameServerKeyRecord = v),
      (l.hasSameServerKeyMaterial = S),
      (l.deleteUnverifiedGroupRootKey = R),
      (l.deleteStagedGroupRootKeys = L),
      (l.getGroupRootKeyCreationTime = E),
      (l.getCurrentGroupRootKey = k),
      (l.storeCurrentGroupRootKey = I),
      (l.recordCurrentRootKeyCreationTime = T),
      (l.markCurrentGroupRootKeySuperseded = D),
      (l.storePastGroupRootKey = x),
      (l.getUnexpiredGroupRootKey = $),
      (l.getCheckableGroupRootKey = P),
      (l.isMemberSourcedGroupRootKey = N),
      (l.isGroupRootKeyIdExpired = w),
      (l.getPastGroupRootKeys = A),
      (l.storeOlderGroupRootKey = F),
      (l.deleteGroupRootKeyData = O),
      (l.pruneExpiredGroupRootKeys = W),
      (l.getGroupRootKeyState = U),
      (l.getAllGroupRootKeyStates = V),
      (l.recordRootKeyMembershipEvent = H),
      (l.updateGroupRootKeyState = G),
      (l.updateExistingGroupRootKeyState = z));
  },
  98,
);
