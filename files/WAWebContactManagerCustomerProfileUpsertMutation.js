__d(
  "WAWebContactManagerCustomerProfileUpsertMutation",
  [
    "WALogger",
    "WAWebContactManagerCustomerProfileQuery",
    "WAWebContactManagerCustomerProfileUpsertInput",
    "WAWebContactManagerCustomerProfileUpsertMutation.graphql",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerProfileRequest",
    "WAWebRelayClient",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d =
        e !== void 0
          ? e
          : (e = n("WAWebContactManagerCustomerProfileUpsertMutation.graphql"));
    async function m(e, t) {
      await f([{ chatJid: e, profile: t }]);
    }
    async function p(e) {
      if (e.length === 0) return [];
      var t = e.map(function (e) {
          var t = e.chatJid,
            n = e.profile;
          return babelHelpers.extends(
            {},
            o("WAWebContactManagerCustomerProfileUpsertInput").buildUpsertInput(
              t,
              n,
            ),
            { if_match: "" },
          );
        }),
        n = new Set(
          t.map(function (e) {
            var t = e.lid;
            return t;
          }),
        );
      if (n.size !== e.length)
        throw r("err")(
          "[CustomerManager] customer profile import: duplicate LID",
        );
      var a = await E(t);
      if (
        (a == null ? void 0 : a.profiles) == null ||
        a.conflicts == null ||
        a.unresolved_lids == null
      )
        throw r("err")(
          "[CustomerManager] customer profile import: missing write results",
        );
      var i = new Map();
      function l(e, t) {
        if (e == null || !n.delete(e))
          throw r("err")(
            "[CustomerManager] customer profile import: unexpected or duplicate result LID",
          );
        i.set(e, t);
      }
      return (
        a.profiles.forEach(function (e) {
          var t = e.lid_jid;
          return l(t, "written");
        }),
        a.conflicts.forEach(function (e) {
          var t = e.lid_jid;
          return l(t, "existing");
        }),
        a.unresolved_lids.forEach(function (e) {
          return l(e, "unresolved");
        }),
        t.map(function (e) {
          var t = e.lid,
            n = i.get(t);
          if (n == null)
            throw r("err")(
              "[CustomerManager] customer profile import: missing result LID",
            );
          return n;
        })
      );
    }
    async function _(e, t, n) {
      if (n === "")
        throw r("err")(
          "[CustomerManager] customer profile patch requires an etag",
        );
      return b([
        babelHelpers.extends(
          {},
          o("WAWebContactManagerCustomerProfileUpsertInput").buildUpsertInput(
            e,
            t,
          ),
          { if_match: n },
        ),
      ]);
    }
    async function f(e) {
      if (e.length !== 0) {
        var t = e.length === 1 ? g(e[0].profile) : null;
        if (t != null) {
          await h(e[0].chatJid, e[0].profile, t);
          return;
        }
        var n = await b(
          e.map(function (e) {
            var t = e.chatJid,
              n = e.profile;
            return o(
              "WAWebContactManagerCustomerProfileUpsertInput",
            ).buildUpsertInput(t, n);
          }),
        );
        if (!n)
          throw r("err")(
            "[CustomerManager] customer profile upsert: batch rejected by a version precondition",
          );
      }
    }
    function g(e) {
      var t = e.birthday,
        n = t == null ? void 0 : t.ifMatch;
      return t != null && n != null
        ? babelHelpers.extends({}, t, { ifMatch: n })
        : null;
    }
    async function h(e, t, n, a) {
      var i, l;
      if (
        (a === void 0 && (a = 1),
        !(await b([
          o("WAWebContactManagerCustomerProfileUpsertInput").buildUpsertInput(
            e,
            babelHelpers.extends({}, t, { birthday: n }),
          ),
        ])))
      ) {
        if (a === 3)
          throw r("err")(
            "[CustomerManager] customer profile birthday changed during save",
          );
        var s = await o(
          "WAWebContactManagerCustomerProfileQuery",
        ).fetchCustomerProfile(e);
        if (s == null && n.ifMatch !== "")
          throw r("err")(
            "[CustomerManager] customer profile birthday could not be verified after conflict",
          );
        await h(
          e,
          t,
          babelHelpers.extends({}, n, {
            ifMatch: (i = s == null ? void 0 : s.etag) != null ? i : "",
            storedDob:
              (l = s == null ? void 0 : s.birthdayIso) != null ? l : null,
          }),
          a + 1,
        );
      }
    }
    async function y(e, t, n) {
      var a = o(
          "WAWebContactManagerCustomerProfileUpsertInput",
        ).buildFieldUpdateInput(e, t),
        i = await v([a]),
        l = i.confirmedSingleWrite,
        u = i.savedVersion,
        c = (function (e) {
          return Object.keys(a).length === 1
            ? "no_change"
            : l
              ? "written"
              : "unknown";
        })(!0);
      try {
        n == null || n(c);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[CustomerManager] Profile upsert receipt observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("customer_manager_profile_receipt_observer_failed");
      }
      return u;
    }
    async function C(e) {
      var t, n;
      if (e.length === 0) return [];
      var a = e.map(function (e) {
          var t = e.chatJid,
            n = e.ifMatch,
            r = e.values;
          return o(
            "WAWebContactManagerCustomerProfileUpsertInput",
          ).buildCustomFieldValuesInput(t, r, n);
        }),
        i = await E(a),
        l = new Set(
          ((t = i == null ? void 0 : i.conflicts) != null ? t : []).map(
            function (e) {
              var t = e.lid_jid;
              return t;
            },
          ),
        );
      if (
        a.some(function (e) {
          var t = e.if_match,
            n = e.lid;
          return t == null && l.has(n);
        })
      )
        throw r("err")(
          "[CustomerManager] customer profile upsert: conflict without version precondition",
        );
      var s = i == null || (n = i.profiles) == null ? void 0 : n.length;
      if (s == null || s + l.size !== a.length)
        throw r("err")(
          "[CustomerManager] customer profile upsert: no confirmed profile write",
        );
      return (
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[CustomerManager] customer profile upsert: synced ",
              " profiles",
            ])),
          s,
        ),
        e
          .filter(function (e, t) {
            return l.has(a[t].lid);
          })
          .map(function (e) {
            var t = e.chatJid;
            return t;
          })
      );
    }
    async function b(e) {
      return (await v(e)).synced;
    }
    async function v(e) {
      var t,
        n,
        a,
        i,
        l = await E(e),
        s = e.length === 1 ? e[0] : null;
      if (
        s != null &&
        s.if_match != null &&
        !L(
          l == null ? void 0 : l.profiles,
          l == null ? void 0 : l.conflicts,
          s.lid,
        )
      )
        throw r("err")(
          "[CustomerManager] customer profile upsert: no confirmed profile write",
        );
      if (
        ((t = l == null || (n = l.conflicts) == null ? void 0 : n.length) !=
        null
          ? t
          : 0) > 0
      ) {
        if (
          e.every(function (e) {
            return e.if_match == null;
          })
        )
          throw r("err")(
            "[CustomerManager] customer profile upsert: conflict without version precondition",
          );
        return { confirmedSingleWrite: !1, savedVersion: void 0, synced: !1 };
      }
      if (
        (l == null || (a = l.profiles) == null ? void 0 : a.length) !== e.length
      )
        throw r("err")(
          "[CustomerManager] customer profile upsert: no confirmed profile write",
        );
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "[CustomerManager] customer profile upsert: synced ",
            " profiles",
          ])),
        e.length,
      );
      var u = R(l, s);
      return {
        confirmedSingleWrite: u,
        savedVersion: u
          ? S(l == null || (i = l.profiles) == null ? void 0 : i[0])
          : void 0,
        synced: !0,
      };
    }
    function S(e) {
      var t = e == null ? void 0 : e.last_updates;
      if (t != null)
        return o("WAWebCustomerManagerCustomerProfileDecoders").latestUpdateTs(
          t.map(function (e) {
            var t = e.ts;
            return t;
          }),
        );
    }
    function R(e, t) {
      var n;
      return t == null || e == null
        ? !1
        : ((n = e.unresolved_lids) != null ? n : []).length === 0 &&
            L(e.profiles, e.conflicts, t.lid);
    }
    function L(e, t, n) {
      var r;
      if (e == null || t == null) return !1;
      var o = (r = e[0]) != null ? r : t[0];
      return (
        e.length + t.length === 1 && (o == null ? void 0 : o.lid_jid) === n
      );
    }
    async function E(e) {
      return o("WAWebCustomerManagerProfileRequest").runCustomerProfileRequest(
        "customer profile upsert",
        async function (t) {
          var n = await o("WAWebRelayClient").commitMutation(
            d,
            { input: e },
            t,
          );
          return n == null ? void 0 : n.xfb_wa_upsert_customer_profiles;
        },
        { rateLimitSurface: "write" },
      );
    }
    ((l.upsertCustomerProfileToServer = m),
      (l.createCustomerProfilesIfAbsent = p),
      (l.updateCustomerProfileIfUnchanged = _),
      (l.upsertCustomerProfilesToServer = f),
      (l.upsertCustomerProfileFieldToServer = y),
      (l.upsertCustomFieldValuesToServer = C));
  },
  98,
);
