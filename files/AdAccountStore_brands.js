__d(
  "AdAccountStore.brands",
  [
    "AdAccountResourceRequests.brands",
    "AdsDataAtom",
    "AppConstants.brands",
    "ArbiterMixin",
    "AssetRole.brands",
    "BrandAdAccountAPIConverter.brands",
    "CallbackManagerFactory.brands",
    "ClientServerIDMap",
    "ImmutableObject",
    "TypedImmutableObject",
    "ads-lib-connect_DEPRECATED",
    "filterObject",
    "forEachObject",
    "mixin",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {},
      u = {},
      c = {},
      d = {},
      m = !1,
      p = o("CallbackManagerFactory.brands").get("adaccount_store"),
      _ = r("mixin")(r("ArbiterMixin")),
      f = (function (t) {
        function n() {
          for (var n, o = arguments.length, a = new Array(o), i = 0; i < o; i++)
            a[i] = arguments[i];
          return (
            (n = t.call.apply(t, [this].concat(a)) || this),
            (n.dispatchToken = (e || (e = r("AdsDataAtom"))).register(
              function (e) {
                var t = e.action,
                  n = h(t);
                n && g.inform("change");
              },
            )),
            babelHelpers.assertThisInitialized(n) ||
              babelHelpers.assertThisInitialized(n)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.flush = function () {
            return ((m = !0), this);
          }),
          (o.getAllAdAccountsByBrandID = function (t, n, o) {
            if (!m && Object.prototype.hasOwnProperty.call(s, t)) {
              var e = H(s[t]);
              n(e);
              return;
            }
            r("AdAccountResourceRequests.brands").fetchAllAdAccountsForBrand(
              t,
              function (e) {
                m = !1;
                var r = b(e);
                ((s[t] = r), n(r));
              },
              o,
            );
          }),
          (o.getOwnedAdAccountsByBrandID = function (t, n, o) {
            if (!m && Object.prototype.hasOwnProperty.call(c, t)) {
              var e = H(c[t]);
              n(e);
              return;
            }
            r(
              "AdAccountResourceRequests.brands",
            ).fetchAllOwnedAdAccountsForBrand(
              t,
              function (e) {
                m = !1;
                var r = b(e, !0, !0);
                ((c[t] = r), n(r));
              },
              o,
            );
          }),
          (o.getClientAdAccountsByBrandID = function (t, n, o) {
            if (!m && Object.prototype.hasOwnProperty.call(d, t)) {
              var e = H(d[t]);
              n(e);
              return;
            }
            r(
              "AdAccountResourceRequests.brands",
            ).fetchAllClientAdAccountsForBrand(
              t,
              function (e) {
                m = !1;
                var r = b(e, !1, !0);
                ((d[t] = r), n(r));
              },
              o,
            );
          }),
          (o.getAdAccounts = function (t, n, o, a) {
            this.getAllAdAccountsByBrandID(
              t,
              function (e) {
                if (e) {
                  var t = r("filterObject")(e, function (e, t) {
                    return n.indexOf(t) !== -1;
                  });
                  o(t);
                }
              },
              a,
            );
          }),
          (o.getOwnedAdAccounts = function (t, n, o, a) {
            this.getOwnedAdAccountsByBrandID(
              t,
              function (e) {
                if (e) {
                  var t = r("filterObject")(e, function (e, t) {
                    return n.indexOf(t) !== -1;
                  });
                  o(t);
                }
              },
              a,
            );
          }),
          (o.getAdAccountByBrandID = function (t, n, r, o) {
            this.getAllAdAccountsByBrandID(
              t,
              function (e) {
                r(e[n] || null);
              },
              o,
            );
          }),
          (o.getRequestedBrandAdAccount = function (t, n) {
            return v(t, n);
          }),
          (o.getRequestedBrandAdAccountsByID = function (t, n) {
            var e = {};
            return (
              n.forEach(function (n) {
                var r = v(t, n);
                e[n] = r;
              }),
              e
            );
          }),
          n
        );
      })(_),
      g = new f();
    function h(e) {
      if (y(e) || C(e)) return !0;
      var t = !1;
      switch (e.type) {
        case r("AppConstants.brands").ACTION.FLUSH:
          g.flush();
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.MIGRATE_START:
          (N(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.MIGRATE_SUCCESS:
          M(e);
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.MIGRATE_ERROR:
          (A(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.UPDATE_START:
          (G(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.UPDATE_SUCCESS:
          (z(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.UPDATE_ERROR:
          (j(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.REQUEST_START:
          (Q(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.REQUEST_SUCCESS:
          (X(e), g.flush(), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.REQUEST_ERROR:
          (Y(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.TRANSFER_START:
          (I(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.TRANSFER_SUCCESS:
          (T(e), (t = !0));
          break;
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.TRANSFER_ERROR:
          (D(e), (t = !0));
          break;
      }
      return t;
    }
    function y(e) {
      switch (e.type) {
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.CLAIM_START:
          return (L(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.CLAIM_SUCCESS:
          return (E(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.CLAIM_ERROR:
          return (k(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.CREATE_START:
          return (x(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.CREATE_SUCCESS:
          return ($(e), g.flush(), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.CREATE_ERROR:
          return (P(e), !0);
        default:
          return !1;
      }
    }
    function C(e) {
      switch (e.type) {
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.DELETE_REQUEST_START:
          return (F(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.DELETE_REQUEST_SUCCESS:
          return (O(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.DELETE_REQUEST_ERROR:
          return (B(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.DELETE_START:
          return (W(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.DELETE_SUCCESS:
          return (q(e), !0);
        case r("AppConstants.brands").AD_ACCOUNT_ACTION.DELETE_ERROR:
          return (U(e), !0);
        default:
          return !1;
      }
    }
    function b(e, t, n) {
      (t === void 0 && (t = null), n === void 0 && (n = null));
      var a = {};
      return (
        r("forEachObject")(e, function (e) {
          (t !== null &&
            (e.access_type = t
              ? r("AppConstants.brands").ACCESS_TYPE.OWNER
              : r("AppConstants.brands").ACCESS_TYPE.AGENCY),
            n !== null &&
              (e.access_status = n
                ? r("AppConstants.brands").REQUESTED_ASSET_STATUS.CONFIRMED
                : r("AppConstants.brands").REQUESTED_ASSET_STATUS.PENDING));
          var i = o("BrandAdAccountAPIConverter.brands").fromAPI(e);
          a[i.id] = new (r("ImmutableObject"))(i);
        }),
        a
      );
    }
    function v(e, t) {
      var n = o("ClientServerIDMap").resolveID(t);
      return (u[e] && u[e][n]) || null;
    }
    function S(e, t, n) {
      [s, c, d].forEach(function (o) {
        var a = o[e] ? o[e][t] : null;
        a
          ? (o[e][t] = r("ImmutableObject").set(a, n))
          : (o[e] || (o[e] = {}), (o[e][t] = new (r("ImmutableObject"))(n)));
      });
    }
    function R(e, t, n) {
      var o = v(e, t);
      o
        ? (u[e][t] = r("ImmutableObject").set(o, n))
        : (u[e] || (u[e] = {}), (u[e][t] = new (r("ImmutableObject"))(n)));
    }
    function L(e) {
      V(e.brandID, {
        id: e.adAccountID,
        status: r("AppConstants.brands").REQUESTED_ASSET_STATUS.PENDING,
        assetType: r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATING,
      });
    }
    function E(e) {
      var t;
      u[e.brandID][e.adAccountID] = r("ImmutableObject").set(
        u[e.brandID][e.adAccountID],
        {
          status: e.status,
          objectStatus: (t = r("AppConstants.brands")).OBJECT_STATUS
            .CREATE_SUCCESS,
        },
      );
      var n = r("TypedImmutableObject").create({
        id: e.adAccountID,
        status: e.status,
        assetType: t.ASSET_TYPE.AD_ACCOUNT,
        objectStatus: t.OBJECT_STATUS.SYNCED,
        permittedRoles: o("AssetRole.brands").getRoleKeys(
          t.ASSET_TYPE.AD_ACCOUNT,
        ),
      });
      S(e.brandID, n.id, n);
    }
    function k(e) {
      R(e.brandID, e.adAccountID, {
        errorMessage: e.errorMessage,
        errorObject: e.errorObject,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_ERROR,
      });
    }
    function I(e) {
      var t;
      V(e.brandID, {
        id: e.adAccountID,
        status: (t = r("AppConstants.brands")).REQUESTED_ASSET_STATUS.PENDING,
        assetType: t.ASSET_TYPE.AD_ACCOUNT,
        objectStatus: t.OBJECT_STATUS.CREATING,
        accessType: t.ACCESS_TYPE.OWNER,
        permittedRoles: o("AssetRole.brands").getRoleKeys(
          t.ASSET_TYPE.AD_ACCOUNT,
        ),
      });
    }
    function T(e) {
      (R(e.brandID, e.adAccountID, {
        status: r("AppConstants.brands").REQUESTED_ASSET_STATUS.CONFIRMED,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_SUCCESS,
      }),
        S(e.brandID, e.adAccountID, {
          objectStatus: r("AppConstants.brands").OBJECT_STATUS.SYNCED,
        }));
    }
    function D(e) {
      R(e.brandID, e.adAccountID, {
        errorMessage: e.errorMessage,
        errorObject: e.errorObject,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_ERROR,
      });
    }
    function x(e) {
      V(e.brandID, {
        id: o("ClientServerIDMap").resolveID(e.clientAdAccountID),
        status: r("AppConstants.brands").REQUESTED_ASSET_STATUS.CONFIRMED,
        assetType: r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATING,
      });
    }
    function $(e) {
      (o("ClientServerIDMap").addIDMapping(e.clientAdAccountID, e.adAccountID),
        (u[e.brandID][e.adAccountID] = r("ImmutableObject").set(
          u[e.brandID][e.clientAdAccountID],
          {
            id: e.adAccountID,
            objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_SUCCESS,
            permittedRoles: o("AssetRole.brands").getRoleKeys(
              r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
            ),
          },
        )),
        delete u[e.brandID][e.clientAdAccountID]);
    }
    function P(e) {
      R(e.brandID, e.clientAdAccountID, {
        errorMessage: e.errorMessage,
        errorObject: e.errorObject,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_ERROR,
      });
    }
    function N(e) {
      r("forEachObject")(e.adAccountsByID, function (t, n) {
        var a;
        V(e.brandID, {
          id: n,
          status: (a = r("AppConstants.brands")).REQUESTED_ASSET_STATUS.PENDING,
          assetType: a.ASSET_TYPE.AD_ACCOUNT,
          objectStatus: a.OBJECT_STATUS.CREATING,
          accessType: a.ACCESS_TYPE.OWNER,
          permittedRoles: o("AssetRole.brands").getRoleKeys(
            a.ASSET_TYPE.AD_ACCOUNT,
          ),
        });
      });
    }
    function M(e) {
      var t = e.brandID,
        n = e.claimedAdAccounts.concat(e.requestedAdAccounts);
      function r() {
        w(t, n);
      }
      g.flush().getAllAdAccountsByBrandID(t, r, r);
    }
    function w(e, t) {
      (t.forEach(function (t) {
        (R(e, t.id, {
          status: r("AppConstants.brands").REQUESTED_ASSET_STATUS.CONFIRMED,
          objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_SUCCESS,
        }),
          S(e, t.id, {
            objectStatus: r("AppConstants.brands").OBJECT_STATUS.SYNCED,
          }));
      }),
        g.inform("change"));
    }
    function A(e) {
      r("forEachObject")(e.errorsByAdAccountID, function (t, n) {
        R(e.brandID, n, {
          errorMessage: o("ads-lib-connect_DEPRECATED").getErrorMessage(t).msg,
          objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_ERROR,
        });
      });
    }
    function F(e) {
      var t = new (r("ImmutableObject"))({
        id: e.adAccountID,
        status: r("AppConstants.brands").REQUESTED_ASSET_STATUS.PENDING,
        assetType: r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.DELETED,
      });
      (u[e.brandID] || (u[e.brandID] = {}), (u[e.brandID][e.adAccountID] = t));
    }
    function O(e) {
      u[e.brandID][e.adAccountID] && delete u[e.brandID][e.adAccountID];
    }
    function B(e) {
      u[e.brandID][e.adAccountID] = r("ImmutableObject").set(
        u[e.brandID][e.adAccountID],
        { objectStatus: r("AppConstants.brands").OBJECT_STATUS.SYNCED },
      );
    }
    function W(e) {
      (s[e.brandID] || (s[e.brandID] = {}),
        s[e.brandID][e.adAccountID] &&
          r("ImmutableObject").set(s[e.brandID][e.adAccountID], {
            objectStatus: r("AppConstants.brands").OBJECT_STATUS.DELETED,
          }),
        c[e.brandID] || (c[e.brandID] = {}),
        c[e.brandID][e.adAccountID] &&
          r("ImmutableObject").set(c[e.brandID][e.adAccountID], {
            objectStatus: r("AppConstants.brands").OBJECT_STATUS.DELETED,
          }));
    }
    function q(e) {
      (s[e.brandID][e.adAccountID] && delete s[e.brandID][e.adAccountID],
        c[e.brandID][e.adAccountID] && delete c[e.brandID][e.adAccountID]);
    }
    function U(e) {
      (s[e.brandID][e.adAccountID] &&
        (s[e.brandID][e.adAccountID] = r("ImmutableObject").set(
          s[e.brandID][e.adAccountID],
          { objectStatus: r("AppConstants.brands").OBJECT_STATUS.SYNCED },
        )),
        c[e.brandID][e.adAccountID] &&
          (c[e.brandID][e.adAccountID] = r("ImmutableObject").set(
            c[e.brandID][e.adAccountID],
            { objectStatus: r("AppConstants.brands").OBJECT_STATUS.SYNCED },
          )));
    }
    function V(e, t) {
      var n = r("TypedImmutableObject").create(t);
      (u[e] || (u[e] = {}), (u[e][n.id] = n));
    }
    function H(e) {
      var t = {};
      return (
        r("forEachObject")(e, function (e, n) {
          e.objectStatus === r("AppConstants.brands").OBJECT_STATUS.DELETED ||
            e.objectStatus ===
              r("AppConstants.brands").OBJECT_STATUS.DELETING ||
            (t[n] = e);
        }),
        t
      );
    }
    function G(e) {
      S(e.brandID, e.adAccount.id, {
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.UPDATING,
        errorMessage: e.errorMessage,
      });
    }
    function z(e) {
      var t = {
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.UPDATE_SUCCESS,
      };
      (e.newName && (t.name = e.newName),
        e.newEndAdvertiser && (t.endAdvertiser = e.newEndAdvertiser),
        K(e.adAccount.id, t));
    }
    function j(e) {
      K(e.adAccount.id, {
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.UPDATE_ERROR,
        errorMessage: e.errorMessage,
      });
    }
    function K(e, t) {
      [s, c, d].forEach(function (n) {
        r("forEachObject")(n, function (n) {
          Object.prototype.hasOwnProperty.call(n, e) &&
            (n[e] = r("ImmutableObject").set(n[e], t));
        });
      });
    }
    function Q(e) {
      V(e.brandID, {
        id: o("ClientServerIDMap").resolveID(e.clientAdAccountID),
        status: r("AppConstants.brands").REQUESTED_ASSET_STATUS.CONFIRMED,
        assetType: r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATING,
      });
    }
    function X(e) {
      (o("ClientServerIDMap").addIDMapping(e.clientAdAccountID, e.adAccountID),
        (u[e.brandID][e.adAccountID] = r("ImmutableObject").set(
          u[e.brandID][e.clientAdAccountID],
          {
            id: e.adAccountID,
            objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_SUCCESS,
            permittedRoles: o("AssetRole.brands").getRoleKeys(
              r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
            ),
          },
        )),
        delete u[e.brandID][e.clientAdAccountID]);
    }
    function Y(e) {
      R(e.brandID, e.clientAdAccountID, {
        errorMessage: e.errorMessage,
        errorObject: e.errorObject,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.CREATE_ERROR,
      });
    }
    var J = g;
    l.default = J;
  },
  98,
);
