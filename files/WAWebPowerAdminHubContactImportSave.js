__d(
  "WAWebPowerAdminHubContactImportSave",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebContactImportTemplateParsingUtils",
    "WAWebContactManagementGating",
    "WAWebContactSaveEligibility",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebGroupConstants",
    "WAWebSaveContactAction",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 10,
      d = 500;
    function m() {
      return (
        o("WAWebContactManagementGating").contactManagementEnabled() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub")
      );
    }
    async function p(e, t) {
      if (e.length === 0) return v(!1, 0, [], 0);
      if (S(t)) return v(!0, 0, [], 0);
      var n = await _(e);
      if (n == null) return v(!1, 0, [].concat(e), 0);
      if (S(t)) return v(!0, 0, [], n.skippedCount);
      if (n.eligibleRows.length === 0) return v(!1, 0, [], n.skippedCount);
      var r = {
        aborted: !1,
        bisectionRemaining: c,
        failedRows: [],
        savedCount: 0,
        stoppedByError: !1,
      };
      return (
        await h(L(n.eligibleRows), t, 0, r),
        v(r.aborted, r.savedCount, r.failedRows, n.skippedCount)
      );
    }
    async function _(t) {
      var n = [],
        a = 0;
      for (var i of t) {
        var l = f(i);
        l == null ? (a += 1) : n.push(l);
      }
      if (n.length === 0) return { eligibleRows: [], skippedCount: a };
      var s;
      try {
        s = await o("WAWebApiContact").bulkGetContactRecord(
          n.map(function (e) {
            return e.wid;
          }),
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Contact import eligibility lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
      var u = [];
      return (
        n.forEach(function (e, t) {
          g(s[t]) ? (a += 1) : u.push(e.row);
        }),
        { eligibleRows: u, skippedCount: a }
      );
    }
    function f(e) {
      var t = e.phone.replace(/^\+/, "");
      try {
        var n = o("WAWebWidFactory").createUserWidOrThrow(t);
        return o("WAWebContactSaveEligibility").canSaveContact(n)
          ? { row: e, wid: n }
          : null;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Contact import eligibility check failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function g(e) {
      return (
        e != null &&
        (e.isAddressBookContact === 1 || e.isUsernameContact === !0)
      );
    }
    async function h(e, t, n, r) {
      if (!(n >= e.length || r.aborted)) {
        if (r.stoppedByError) {
          var o;
          (o = r.failedRows).push.apply(o, k(e, n));
          return;
        }
        (await y(e[n], t, r, !1), await h(e, t, n + 1, r));
      }
    }
    async function y(e, t, n, a) {
      if (!(e.length === 0 || n.aborted)) {
        if (n.stoppedByError) {
          var i;
          (i = n.failedRows).push.apply(i, e);
          return;
        }
        if (S(t)) {
          n.aborted = !0;
          return;
        }
        if (a && !b(n)) {
          var l;
          (l = n.failedRows).push.apply(l, e);
          return;
        }
        try {
          (await o("WAWebSaveContactAction").saveContactBatchAction(
            e.map(E),
            [],
          ),
            (n.savedCount += e.length));
        } catch (a) {
          (o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Contact import batch save failed",
                ])),
            )
            .catching(r("getErrorSafe")(a)),
            await C(e, a, t, n));
        }
      }
    }
    async function C(e, t, n, r) {
      if (R(t)) {
        var o;
        ((r.stoppedByError = !0), (o = r.failedRows).push.apply(o, e));
        return;
      }
      if (e.length === 1 || r.bisectionRemaining <= 0) {
        var a;
        (a = r.failedRows).push.apply(a, e);
        return;
      }
      var i = Math.ceil(e.length / 2);
      (await y(e.slice(0, i), n, r, !0), await y(e.slice(i), n, r, !0));
    }
    function b(e) {
      return e.bisectionRemaining <= 0 ? !1 : ((e.bisectionRemaining -= 1), !0);
    }
    function v(e, t, n, r) {
      return {
        aborted: e,
        failedCount: n.length,
        failedRows: n,
        savedCount: t,
        skippedCount: r,
      };
    }
    function S(e) {
      return e.aborted || !m();
    }
    function R(e) {
      return o("WAWebContactsAndGroupsOneByOne").isRateLimited(e) ||
        e instanceof o("WAWebSaveContactAction").NetworkUnavailable ||
        e instanceof o("WAWebBackendErrors").MexServerStatusCodeError
        ? !0
        : e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
            e.statusCode >= d;
    }
    function L(e) {
      for (
        var t = [], n = 0;
        n < e.length;
        n += o("WAWebGroupConstants").MAX_GROUP_SIZE_FOR_BULK_ADD
      )
        t.push(
          e.slice(n, n + o("WAWebGroupConstants").MAX_GROUP_SIZE_FOR_BULK_ADD),
        );
      return t;
    }
    function E(e) {
      var t = o("WAWebContactImportTemplateParsingUtils").splitFullName(e.name),
        n = t.firstName,
        r = t.lastName;
      return {
        firstName: n,
        lastName: r,
        phoneNumber: e.phone.replace(/^\+/, ""),
        syncToAddressbook: !1,
      };
    }
    function k(e, t) {
      for (var n = [], r = t; r < e.length; r++) n.push.apply(n, e[r]);
      return n;
    }
    ((l.canSaveImportedContacts = m), (l.saveContactPreviewRows = p));
  },
  98,
);
