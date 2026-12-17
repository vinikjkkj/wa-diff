__d(
  "WAWebIdentityReplacementLog",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebApiUserPrefs",
    "WAWebIdentityCutoffCounters",
    "WAWebSchemaMessage",
    "WAWebSchemaSelfAddonMessageTypeTable",
    "WAWebSenderKeyRotationGating",
    "WAWebUserPrefsKeys",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidFromSignalAddress",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 2592e3;
    function d(t) {
      if (
        !o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyIdentityChangeRotationEnabled()
      )
        return !1;
      try {
        return o("WAWebUserUtils").isContactCompanion(
          o("WAWebWidFromSignalAddress").deviceWidFromSignalAddress(t),
        );
      } catch (t) {
        return (
          o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
            "web.e2e.identity_cutoff.record_check_failed",
          ),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "identityReplacementLog: record check failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    function m(e) {
      var t = e.device != null && e.device !== 0 ? ":" + e.device : "";
      return "" + e.user + t + "@c.us.0";
    }
    function p(e) {
      try {
        var t = o("WAWebWidFromSignalAddress").deviceWidFromSignalAddress(e);
        if (!t.isLid()) return null;
        var n = o("WAWebApiContact").getAlternateDeviceWid(
          o("WAWebWidFactory").createDeviceWidFromWidOrThrow(t),
        );
        return n != null ? m(n) : null;
      } catch (e) {
        return (
          o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
            "web.e2e.identity_cutoff.phone_number_address_unresolved",
          ),
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "identityReplacementLog: phone-number address unresolved",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    async function _() {
      var e,
        t,
        n = await Promise.all([
          o("WAWebSchemaMessage")
            .getMessageTable()
            .allKeys({
              index: ["rowId"],
              limit: 1,
              returnKeyType: "keys",
              reverse: !0,
            }),
          o("WAWebSchemaSelfAddonMessageTypeTable")
            .getSelfAddonMessageTypeTable()
            .allKeys({ limit: 1, returnKeyType: "primary_key", reverse: !0 }),
        ]),
        r = n[0],
        a = n[1];
      return {
        afterAddonRowId: (e = a[0]) != null ? e : 0,
        afterRowId: (t = r[0]) != null ? t : 1e9,
      };
    }
    function f(e) {
      return e != null && typeof e == "object" ? e : {};
    }
    function g(e, t, n, r) {
      if (e[t] === void 0) return !1;
      var o = f(e[t]),
        a = o[r.kind === "addon" ? "afterAddonRowId" : "afterRowId"],
        i = o.oldKey;
      return (
        !(typeof a == "number" && Number.isFinite(a) && a < r.rowId) &&
        (typeof i != "string" || n == null || i !== n)
      );
    }
    async function h() {
      var e,
        t =
          (e = await o("WAWebApiUserPrefs").getUserPref(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
              .SENDER_KEY_IDENTITY_REPLACEMENTS,
          )) == null
            ? void 0
            : e.value;
      if (t == null) return {};
      if (typeof t != "object" || Array.isArray(t))
        throw r("err")("identity replacement log unreadable");
      return t;
    }
    function y(e, t) {
      if (e === void 0) return t;
      var n = f(e),
        r = n.afterAddonRowId,
        o = n.afterRowId,
        a = n.ts;
      return typeof o != "number" ||
        typeof r != "number" ||
        typeof a != "number" ||
        !Number.isFinite(o + r + a)
        ? babelHelpers.extends({}, t, { oldKey: null })
        : {
            afterAddonRowId: Math.max(r, t.afterAddonRowId),
            afterRowId: Math.max(o, t.afterRowId),
            oldKey: n.oldKey === t.oldKey ? t.oldKey : null,
            ts: Math.max(a, t.ts),
          };
    }
    var C = [
      [10, "le10"],
      [100, "le100"],
      [1e3, "le1000"],
      [5e3, "le5000"],
    ];
    function b(e) {
      var t, n;
      return (t =
        (n = C.find(function (t) {
          var n = t[0];
          return e <= n;
        })) == null
          ? void 0
          : n[1]) != null
        ? t
        : "gt5000";
    }
    async function v(e, t, n) {
      var r = 0;
      (await o("WAWebApiUserPrefs").updateUserPref(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
          .SENDER_KEY_IDENTITY_REPLACEMENTS,
        function (o) {
          var a,
            i = Array.isArray(o) ? {} : f(o),
            l = Object.fromEntries(
              Object.entries(
                babelHelpers.extends({}, i, ((a = {}), (a[e] = y(i[e], t)), a)),
              ).filter(function (e) {
                var t = e[1],
                  r = f(t).ts;
                return !(
                  typeof r == "number" &&
                  Number.isFinite(r) &&
                  n - r > c
                );
              }),
            );
          return ((r = Object.keys(l).length), l);
        },
      ),
        o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
          "web.e2e.identity_cutoff.log_entries." + b(r),
        ));
    }
    async function S(e, t, n, a) {
      var i = o("WATimeUtils").unixTimeMs() / 1e3,
        l = function (t) {
          return (
            o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
              "web.e2e.identity_cutoff.replacement_not_applied",
            ),
            o("WALogger").ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "identityReplacementLog: replacement not applied: ",
                  "",
                ])),
              t,
            ),
            r("err")("identity-replacement-unrecorded")
          );
        },
        s;
      try {
        ((s = await _()),
          await v(e, babelHelpers.extends({}, s, { oldKey: t, ts: i }), i));
      } catch (e) {
        throw l(e);
      }
      o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
        "web.e2e.identity_cutoff.log_entries_path." + n,
      );
      var c = a();
      try {
        var d = await _();
        (d.afterRowId > s.afterRowId ||
          d.afterAddonRowId > s.afterAddonRowId) &&
          (await v(e, babelHelpers.extends({}, d, { oldKey: null, ts: i }), i));
      } catch (e) {
        throw (c(), l(e));
      }
    }
    ((l.REPLACEMENT_LOG_KEY =
      o(
        "WAWebUserPrefsKeys",
      ).BACKEND_ONLY_KEYS.SENDER_KEY_IDENTITY_REPLACEMENTS),
      (l.shouldRecordIdentityReplacement = d),
      (l.phoneNumberSignalAddress = m),
      (l.phoneNumberAddressOfLid = p),
      (l.isReplacedAfter = g),
      (l.readIdentityReplacements = h),
      (l.recordIdentityReplacement = S));
  },
  98,
);
