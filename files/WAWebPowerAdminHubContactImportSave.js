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
      c,
      d = 10,
      m = 500;
    function p() {
      return (
        o("WAWebContactManagementGating").contactManagementEnabled() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub")
      );
    }
    async function _(e, t) {
      if (e.length === 0) return R(!1, 0, [], 0);
      if (L(t)) return R(!0, 0, [], 0);
      var n = await g(e);
      if (n == null) return R(!1, 0, [].concat(e), 0);
      if (L(t)) return R(!0, 0, [], n.skippedCount);
      if (n.eligibleRows.length === 0) return R(!1, 0, [], n.skippedCount);
      var r = {
        aborted: !1,
        bisectionRemaining: d,
        failedRows: [],
        savedCount: 0,
        stoppedByError: !1,
      };
      return (
        await C(k(n.eligibleRows), t, 0, r),
        R(r.aborted, r.savedCount, r.failedRows, n.skippedCount)
      );
    }
    async function f(t) {
      var n = new Map(),
        a = [];
      t.forEach(function (e) {
        var t = h(e);
        t == null
          ? n.set(e.phone, { savedName: null, state: "ineligible" })
          : a.push(t);
      });
      var i = [];
      try {
        i = await o("WAWebApiContact").bulkGetContactRecord(
          a.map(function (e) {
            return e.wid;
          }),
        );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[power-admin-hub] Contact import review lookup failed",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
      return (
        a.forEach(function (e, t) {
          var r = i[t];
          r != null &&
            y(r) &&
            n.set(e.row.phone, {
              savedName: r.name !== "" ? r.name : null,
              state: "saved",
            });
        }),
        n
      );
    }
    async function g(e) {
      var t = [],
        n = 0;
      for (var a of e) {
        var i = h(a);
        i == null ? (n += 1) : t.push(i);
      }
      if (t.length === 0) return { eligibleRows: [], skippedCount: n };
      var l;
      try {
        l = await o("WAWebApiContact").bulkGetContactRecord(
          t.map(function (e) {
            return e.wid;
          }),
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Contact import eligibility lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
      var u = [];
      return (
        t.forEach(function (e, t) {
          y(l[t]) ? (n += 1) : u.push(e.row);
        }),
        { eligibleRows: u, skippedCount: n }
      );
    }
    function h(e) {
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
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Contact import eligibility check failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function y(e) {
      return (
        e != null &&
        (e.isAddressBookContact === 1 || e.isUsernameContact === !0)
      );
    }
    async function C(e, t, n, r) {
      if (!(n >= e.length || r.aborted)) {
        if (r.stoppedByError) {
          var o;
          (o = r.failedRows).push.apply(o, T(e, n));
          return;
        }
        (await b(e[n], t, r, !1), await C(e, t, n + 1, r));
      }
    }
    async function b(e, t, n, a) {
      if (!(e.length === 0 || n.aborted)) {
        if (n.stoppedByError) {
          var i;
          (i = n.failedRows).push.apply(i, e);
          return;
        }
        if (L(t)) {
          n.aborted = !0;
          return;
        }
        if (a && !S(n)) {
          var l;
          (l = n.failedRows).push.apply(l, e);
          return;
        }
        try {
          (await o("WAWebSaveContactAction").saveContactBatchAction(
            e.map(I),
            [],
          ),
            (n.savedCount += e.length));
        } catch (a) {
          (o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Contact import batch save failed",
                ])),
            )
            .catching(r("getErrorSafe")(a)),
            await v(e, a, t, n));
        }
      }
    }
    async function v(e, t, n, r) {
      if (E(t)) {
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
      (await b(e.slice(0, i), n, r, !0), await b(e.slice(i), n, r, !0));
    }
    function S(e) {
      return e.bisectionRemaining <= 0 ? !1 : ((e.bisectionRemaining -= 1), !0);
    }
    function R(e, t, n, r) {
      return {
        aborted: e,
        failedCount: n.length,
        failedRows: n,
        savedCount: t,
        skippedCount: r,
      };
    }
    function L(e) {
      return e.aborted || !p();
    }
    function E(e) {
      return o("WAWebContactsAndGroupsOneByOne").isRateLimited(e) ||
        e instanceof o("WAWebSaveContactAction").NetworkUnavailable ||
        e instanceof o("WAWebBackendErrors").MexServerStatusCodeError
        ? !0
        : e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
            e.statusCode >= m;
    }
    function k(e) {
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
    function I(e) {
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
    function T(e, t) {
      for (var n = [], r = t; r < e.length; r++) n.push.apply(n, e[r]);
      return n;
    }
    ((l.canSaveImportedContacts = p),
      (l.saveContactPreviewRows = _),
      (l.getContactPreviewRowStates = f));
  },
  98,
);
