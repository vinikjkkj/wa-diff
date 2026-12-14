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
      c =
        e !== void 0
          ? e
          : (e = n("WAWebContactManagerCustomerProfileUpsertMutation.graphql"));
    async function d(e, t) {
      await _([{ chatJid: e, profile: t }]);
    }
    async function m(e) {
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
      var a = await L(t);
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
    async function p(e, t, n) {
      if (n === "")
        throw r("err")(
          "[CustomerManager] customer profile patch requires an etag",
        );
      return C([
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
    async function _(e) {
      if (e.length !== 0) {
        var t = e.length === 1 ? f(e[0].profile) : null;
        if (t != null) {
          await g(e[0].chatJid, e[0].profile, t);
          return;
        }
        var n = await C(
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
    function f(e) {
      var t = e.birthday,
        n = t == null ? void 0 : t.ifMatch;
      return t != null && n != null
        ? babelHelpers.extends({}, t, { ifMatch: n })
        : null;
    }
    async function g(e, t, n, a) {
      var i, l;
      if (
        (a === void 0 && (a = 1),
        !(await C([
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
        await g(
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
    async function h(e, t, n) {
      var a = o(
          "WAWebContactManagerCustomerProfileUpsertInput",
        ).buildFieldUpdateInput(e, t),
        i = await b([a]),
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
    async function y(e) {
      e.length !== 0 &&
        (await C(
          e.map(function (e) {
            var t = e.chatJid,
              n = e.values;
            return o(
              "WAWebContactManagerCustomerProfileUpsertInput",
            ).buildCustomFieldValuesInput(t, n);
          }),
        ));
    }
    async function C(e) {
      return (await b(e)).synced;
    }
    async function b(e) {
      var t,
        n,
        a,
        i,
        l = await L(e),
        s = e.length === 1 ? e[0] : null;
      if (
        s != null &&
        s.if_match != null &&
        !R(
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
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[CustomerManager] customer profile upsert: synced ",
            " profiles",
          ])),
        e.length,
      );
      var c = S(l, s);
      return {
        confirmedSingleWrite: c,
        savedVersion: c
          ? v(l == null || (i = l.profiles) == null ? void 0 : i[0])
          : void 0,
        synced: !0,
      };
    }
    function v(e) {
      var t = e == null ? void 0 : e.last_updates;
      if (t != null)
        return o("WAWebCustomerManagerCustomerProfileDecoders").latestUpdateTs(
          t.map(function (e) {
            var t = e.ts;
            return t;
          }),
        );
    }
    function S(e, t) {
      var n;
      return t == null || e == null
        ? !1
        : ((n = e.unresolved_lids) != null ? n : []).length === 0 &&
            R(e.profiles, e.conflicts, t.lid);
    }
    function R(e, t, n) {
      var r;
      if (e == null || t == null) return !1;
      var o = (r = e[0]) != null ? r : t[0];
      return (
        e.length + t.length === 1 && (o == null ? void 0 : o.lid_jid) === n
      );
    }
    async function L(e) {
      return o("WAWebCustomerManagerProfileRequest").runCustomerProfileRequest(
        "customer profile upsert",
        async function (t) {
          var n = await o("WAWebRelayClient").commitMutation(
            c,
            { input: e },
            t,
          );
          return n == null ? void 0 : n.xfb_wa_upsert_customer_profiles;
        },
        { rateLimitSurface: "write" },
      );
    }
    ((l.upsertCustomerProfileToServer = d),
      (l.createCustomerProfilesIfAbsent = m),
      (l.updateCustomerProfileIfUnchanged = p),
      (l.upsertCustomerProfilesToServer = _),
      (l.upsertCustomerProfileFieldToServer = h),
      (l.upsertCustomFieldValuesToServer = y));
  },
  98,
);
