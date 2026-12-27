__d(
  "UserServerActions.brands",
  [
    "errorCode",
    "invariant",
    "ActiveContextActions.brands",
    "AdsDataAtom",
    "AdsFBBatch_DEPRECATED",
    "AppConstants.brands",
    "AppLogger.brands",
    "AssetConnectionDataActions.brands",
    "BizSettingsToastActions",
    "BusinessConsoleEventsUISessionLogger",
    "BusinessGraphApiSecuredActionLaunchHelper",
    "BusinessManagerGraphAPI.brands",
    "CurrentUser",
    "GraphDAO.brands",
    "MMAQPLUserFlow",
    "Promise",
    "QE2Logger",
    "ReauthDialogGraph.brands",
    "SignalsConversionsAPIAddedBusinessUserAction",
    "UserAPIConverter.brands",
    "UserRequestAPIConverter.brands",
    "ads-lib-connect_DEPRECATED",
    "emptyFunction",
    "getErrorSafe",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c;
    function d(e, t, n) {
      var a = function (n) {
        return o("BusinessManagerGraphAPI.brands")
          .get(i.id)
          .object("business_role_request", n)
          .post(e);
      };
      o("ReauthDialogGraph.brands")
        .requestWithReauthHandling(function () {
          return a(t);
        }, n)
        .then(function () {
          return k(n, e, r("emptyFunction"));
        })
        .catch(function () {
          return I(e, n, r("emptyFunction"));
        });
    }
    function m(e, t, n, a) {
      var l = function (t) {
          return o("BusinessManagerGraphAPI.brands")
            .get(i.id)
            .object("business_user", t)
            .remove();
        },
        s = t.userIdent;
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_START,
        brandID: e,
        userIdent: s,
      }),
        o("AssetConnectionDataActions.brands").startRemovingConnection(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          t.id,
        ),
        o("ReauthDialogGraph.brands")
          .requestWithReauthHandling(function () {
            return l(t.id);
          }, e)
          .then(function () {
            (n(), T(e, t.id, s, void 0));
          })
          .catch(function (n) {
            (a(), x(e, t.id, s, "", 0, n));
          }));
    }
    function p(e, t, n, a, i) {
      var l = t.flatMap(function (e) {
          return e.userIdent;
        }),
        s = t.flatMap(function (e) {
          return e.id;
        });
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_START,
        brandID: e,
        usersIdent: l,
      }),
        o("AssetConnectionDataActions.brands").startBulkRemovingConnections(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          s,
        ));
      var u = s.map(function (e) {
        return M(e);
      });
      w(u, n, a, e, i);
    }
    function _(e, t, n) {
      var a = t.userIdent;
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_START,
        brandID: e,
        userIdent: a,
        requestID: n,
      }),
        o("AssetConnectionDataActions.brands").startRemovingConnection(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          t.id,
        ));
      var l = t.id;
      o("ReauthDialogGraph.brands")
        .requestWithReauthHandling(function () {
          return o("BusinessManagerGraphAPI.brands")
            .get(i.id)
            .object("business_role_request", l)
            .remove();
        }, e)
        .then(function () {
          (r("CurrentUser").isFacebookWorkAccount() &&
            t.permission.invitedUserType.includes("mwa") &&
            o("MMAQPLUserFlow").endSuccess(r("qpl")._(820448524, "2384")),
            T(e, l, a, n));
        })
        .catch(function (i) {
          if (
            r("CurrentUser").isFacebookWorkAccount() &&
            t.permission.invitedUserType.includes("mwa")
          ) {
            var s;
            o("MMAQPLUserFlow").endFailure(
              r("qpl")._(820448524, "2384"),
              (s = i == null ? void 0 : i.toString()) != null
                ? s
                : "unknown error",
            );
          }
          x(e, l, a, n != null ? n : "", 0, i);
        });
    }
    function f(e, t, n) {
      (c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.LEAVE_BUSINESS_START,
        brandID: t,
        userIdent: e,
      });
      var a = o("GraphDAO.brands").forBrand(t),
        i = o("UserRequestAPIConverter.brands").getDAOParamsForDeleteBusiness(
          t,
          e,
          function (r, o) {
            return N(t, e, n, r, o);
          },
        );
      (a.remove.removeBusinessFromUser.one(function () {
        return P(t, e, n);
      }, i),
        a.fetch.userPermissionsForBrand.clearCache());
    }
    function g(e, t) {
      var n = o("UserAPIConverter.brands").getDAOParamsForCreate(
        e,
        function (n, r, o) {
          return I(e, t, n, r, o);
        },
      );
      E(e, n, t);
    }
    function h(e) {
      var t = e.brandID,
        n = e.callBack,
        a = e.onFailureCallBack,
        i = e.onSuccessCallBack,
        l = e.userRequestFormFields,
        s = l.emails.map(function (e) {
          var t,
            n =
              ((t = l.unpinnedEmails) == null ? void 0 : t.has(e)) === !0
                ? null
                : l.invitedUserType;
          return l.role != null && l.role !== ""
            ? babelHelpers.extends(
                { email: e, role: l.role, invitedUserType: n },
                l.inviteOrigin && { inviteOrigin: l.inviteOrigin },
                { qplJoinID: l.qplJoinID, qplMarkerID: l.qplMarkerID },
              )
            : (l.roles !== null || u(0, 6112),
              babelHelpers.extends(
                {
                  email: e,
                  roles: l.roles,
                  expiryTime: l.expiryTime,
                  invitedUserType: n,
                },
                l.inviteOrigin && { inviteOrigin: l.inviteOrigin },
                { qplJoinID: l.qplJoinID, qplMarkerID: l.qplMarkerID },
              ));
        }),
        d = new (r("AdsFBBatch_DEPRECATED"))(),
        m = [],
        p = [];
      s.forEach(function (e) {
        var n = o("UserRequestAPIConverter.brands").fromFieldsToLocalUser(e);
        ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
          type: r("AppConstants.brands").USER_REQUEST_ACTION.CREATE_START,
          brandID: t,
          userIdent: n.email,
          newStatus: n.status,
          newRole: n.role,
        }),
          o("AssetConnectionDataActions.brands").startAddingConnections(
            r("AppConstants.brands").ASSET_TYPE.BRAND,
            t,
            r("AppConstants.brands").ASSET_TYPE.USER,
            [n.email],
          ),
          d.add(
            "POST",
            "/" +
              r("AppConstants.brands").API_VERSION +
              "/" +
              t +
              "/business_users",
            o("UserRequestAPIConverter.brands").getBatchParamsForCreate(t, e),
            function (e, t) {
              if (o("ads-lib-connect_DEPRECATED").isError(e)) {
                var r = n;
                ((r.error = e), p.push(r), a && a());
              } else ((n.id = e.id), m.push(n), i && i());
              t();
            },
          ));
      });
      var _ = function () {
        (p.length > 0 &&
          a &&
          p.forEach(function () {
            return a();
          }),
          m.length > 0 &&
            i &&
            p.forEach(function () {
              return i();
            }),
          y(t, m),
          C(t, p),
          n && n({ failedRequests: p, successfulRequests: m }));
      };
      d.run(function () {
        var e = p.some(function (e) {
          return e.error.error.error_subcode === 2859009;
        });
        e &&
        r("BusinessGraphApiSecuredActionLaunchHelper").enable_graph_api_reauth
          ? (o("QE2Logger").logExposureForBusiness(
              "hvbm_site_security_graph",
              t,
            ),
            o("ReauthDialogGraph.brands")
              .showReauthUI(void 0, t)
              .then(function () {
                ((p.length = 0), (m.length = 0), d.run(_));
              })
              .catch(_))
          : _();
      });
    }
    function y(e, t) {
      (t.map(function (t) {
        var n,
          a = {
            type: (n = r("AppConstants.brands")).USER_REQUEST_ACTION
              .CREATE_SUCCESS,
            brandID: e,
            userIdent: t.email,
            roleRequestID: t.id,
            newStatus: t.status,
            inviteLink: t.inviteLink,
            newRole: t.role,
          };
        (r("SignalsConversionsAPIAddedBusinessUserAction").dispatch(
          {
            invitedUserRequest: {
              requestStatus: n.USER_REQUEST_ACTION.CREATE_SUCCESS,
              roleRequestID: t.id,
              email: t.email,
            },
          },
          {
            line: "522",
            module: "UserServerActions.brands.js",
            moduleID: i.id,
          },
        ),
          (c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction(a),
          o("AssetConnectionDataActions.brands").onAddingConnectionsSuccess(
            r("AppConstants.brands").ASSET_TYPE.BRAND,
            e,
            r("AppConstants.brands").ASSET_TYPE.USER,
            [t.id],
          ));
      }),
        t.length &&
          (o("ActiveContextActions.brands").navigateToAssetDetail(
            r("AppConstants.brands").ASSET_TYPE.USER,
            t[0].id,
          ),
          r("AppLogger.brands").logForAnalytics(
            r("AppLogger.brands").CATEGORY.SUCCESS,
            "user_add_success",
            { brandID: e, successfulRequests: t },
          )));
    }
    function C(e, t) {
      (t.map(function (t) {
        var n;
        (r("SignalsConversionsAPIAddedBusinessUserAction").dispatch(
          {
            invitedUserRequest: {
              requestStatus: (n = r("AppConstants.brands")).USER_REQUEST_ACTION
                .CREATE_ERROR,
              roleRequestID: null,
              email: t.email,
            },
          },
          {
            line: "566",
            module: "UserServerActions.brands.js",
            moduleID: i.id,
          },
        ),
          (c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
            type: r("AppConstants.brands").USER_REQUEST_ACTION.CREATE_ERROR,
            userIdent: t.email,
            brandID: e,
            error: o("ads-lib-connect_DEPRECATED").getErrorMessage(t.error).msg,
          }),
          o("AssetConnectionDataActions.brands").onAddingConnectionsFailure(
            r("AppConstants.brands").ASSET_TYPE.BRAND,
            e,
            r("AppConstants.brands").ASSET_TYPE.USER,
            [t.email],
            t.error,
          ));
      }),
        t.length > 0 &&
          r("AppLogger.brands").logForAnalytics(
            r("AppLogger.brands").CATEGORY.ERROR,
            "user_add_failure",
            { brandID: e, failedRequests: t },
          ));
    }
    function b(e, t) {
      var n = o("UserRequestAPIConverter.brands").fromFieldsToLocalUser(e),
        r = o("UserRequestAPIConverter.brands").getDAOParamsForUpdate(
          t,
          n,
          function (e, r, o) {
            return I(n, t, e, r, o);
          },
        );
      E(n, r, t);
    }
    function v(e, t) {
      (c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION
          .UPDATE_DISMISS_MESSAGE,
        userIdent: e,
        brandID: t,
      });
    }
    function S(e, t, n, a, l, s, u) {
      u === void 0 && (u = !1);
      var d = t.userIdent,
        m = o("UserAPIConverter.brands").getDAOParamsForUpdatePersona(
          t.persona.id,
          n,
        ),
        p = function (t) {
          return o("BusinessManagerGraphAPI.brands")
            .get(i.id)
            .object("business_user", t)
            .post(m);
        };
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_PERSONA_ACTION.UPDATE_START,
        brandID: e,
        userIdent: t.userIdent,
        changeset: n,
      }),
        o("AssetConnectionDataActions.brands").startAddingConnections(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          [t.id],
        ),
        o("ReauthDialogGraph.brands")
          .requestWithReauthHandling(function () {
            return p(t.id || t.businessUserID);
          }, e)
          .then(function () {
            (a ||
              (o("BusinessConsoleEventsUISessionLogger").logFlowEndEvent(
                "user_action",
                u ? "update_email_modal_success" : "update_my_info_success",
                { business_id: e },
              ),
              R(e, t.id, d, n)),
              s && s());
          })
          .catch(function (r) {
            var a;
            (o("BizSettingsToastActions").addToast({
              heading:
                (a = r == null ? void 0 : r.error_user_title) != null
                  ? a
                  : "An unexpected error occurred",
              status: "error",
            }),
              o("BusinessConsoleEventsUISessionLogger").logFlowEndEvent(
                "user_action",
                u ? "update_email_modal_error" : "update_my_info_error",
                { business_id: e, message: r.toString() },
              ),
              L(e, t.id, d, n),
              l && l(r));
          }));
    }
    function R(e, t, n, a) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_PERSONA_ACTION.UPDATE_SUCCESS,
        brandID: e,
        userIdent: n,
        changeset: a,
      }),
        o("AssetConnectionDataActions.brands").onAddingConnectionsSuccess(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          [t],
        ));
    }
    function L(e, t, n, a, i) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_PERSONA_ACTION.UPDATE_ERROR,
        brandID: e,
        userIdent: n,
        changeset: a,
        personaError: o("ads-lib-connect_DEPRECATED").getErrorMessage(void 0)
          .msg,
      }),
        o("AssetConnectionDataActions.brands").onAddingConnectionsFailure(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          [t],
          void 0,
        ));
    }
    function E(e, t, n) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.UPDATE_START,
        brandID: n,
        userIdent: e.id ? e.id : e.email,
      }),
        o("AssetConnectionDataActions.brands").startAddingConnections(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          n,
          r("AppConstants.brands").ASSET_TYPE.USER,
          [e.id ? e.id : e.email],
        ),
        o("GraphDAO.brands")
          .forBrand(n)
          .add.updateBrandUserPermission.one(function (t) {
            return k(n, e, t);
          }, t));
    }
    function k(e, t, n) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.UPDATE_SUCCESS,
        brandID: e,
        userIdent: t.id ? t.id : t.email,
        newStatus: t.status,
        newRole: t.role,
      }),
        o("AssetConnectionDataActions.brands").onAddingConnectionsSuccess(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          [t.id ? t.id : t.email],
        ),
        c.handleUpdateFromViewAction({
          type: r("AppConstants.brands").IP_PERMISSION_ACTION.UPDATE_SUCCESS,
          ip_permission: [{ ip_permission: t.ipRole }],
          userID: t.id,
          businessID: e,
        }),
        c.handleUpdateFromViewAction({
          type: r("AppConstants.brands").FINANCE_PERMISSION_ACTION
            .UPDATE_SUCCESS,
          financePermission: [{ finance_permission: t.financeRole }],
          userID: t.id,
          businessID: e,
        }),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.PEOPLE,
          "user_update_perm_success",
          { brandID: e, localUserFields: t },
        ),
        n != null && typeof n == "function" && n());
    }
    function I(e, t, n, a, i) {
      var l,
        s,
        u = o("ads-lib-connect_DEPRECATED").getErrorMessage(i).msg;
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.UPDATE_ERROR,
        userIdent: e.id ? e.id : e.email,
        brandID: t,
        oldStatus: e.status,
        error:
          (l =
            i == null || (s = i.error) == null
              ? void 0
              : s.error_user_msg_html) != null
            ? l
            : u,
      }),
        o("AssetConnectionDataActions.brands").onAddingConnectionsFailure(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          t,
          r("AppConstants.brands").ASSET_TYPE.USER,
          [e.id ? e.id : e.email],
          i,
        ),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.ERROR,
          "user_update_perm_failure",
          { brandID: t, localUserFields: e, errorMessage: u },
        ),
        n != null && typeof n == "function" && n());
    }
    function T(e, t, n, a) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_SUCCESS,
        userIdent: n,
        brandID: e,
        requestID: a,
      }),
        o("AssetConnectionDataActions.brands").onRemovingConnectionSuccess(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          t,
        ),
        o("ActiveContextActions.brands").navigateToAssetDetail(
          r("AppConstants.brands").ASSET_TYPE.USER,
        ),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.PEOPLE,
          "user_remove_success",
          { brandID: e, userIdent: n },
        ));
    }
    function D(e, t, n, o) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_SUCCESS,
        userIdents: o,
        brandID: t,
      }),
        e && A(t, n),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.PEOPLE,
          "users_bulk_remove_success",
          { brandID: t, userIdents: o },
        ));
    }
    function x(e, t, n, a, i, l) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").ACTION.APP_NOTICE_ERROR_ADD,
        error: l,
      }),
        c.handleUpdateFromViewAction({
          type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_ERROR,
          brandID: e,
          userIdent: n,
          requestID: a,
        }),
        o("AssetConnectionDataActions.brands").onRemovingConnectionFailure(
          r("AppConstants.brands").ASSET_TYPE.BRAND,
          e,
          r("AppConstants.brands").ASSET_TYPE.USER,
          t,
          l,
        ),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.ERROR,
          "user_remove_failure",
          { brandID: e, error: l },
        ));
    }
    function $(e, t, n, o, a) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").ACTION.APP_NOTICE_ERROR_ADD,
        error: a,
      }),
        c.handleUpdateFromViewAction({
          type: r("AppConstants.brands").USER_REQUEST_ACTION.DELETE_ERROR,
          brandID: t,
          userIdents: o,
        }),
        e && F(t, n, a),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.ERROR,
          "users_bulk_remove_failure",
          { brandID: t, error: a },
        ));
    }
    function P(e, t, n) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").USER_REQUEST_ACTION
          .LEAVE_BUSINESS_SUCCESS,
        userIdent: t,
        brandID: e,
      }),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.GENERAL,
          "leave_business_success",
          { brandID: e, userIdent: t },
        ),
        n(!0));
    }
    function N(e, t, n, o, a) {
      ((c || (c = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").ACTION.APP_NOTICE_ERROR_ADD,
        error: a,
      }),
        c.handleUpdateFromViewAction({
          type: r("AppConstants.brands").USER_REQUEST_ACTION
            .LEAVE_BUSINESS_ERROR,
          brandID: e,
          userIdent: t,
        }),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.ERROR,
          "leave_business_failure",
          { brandID: e, error: a },
        ),
        n(!1));
    }
    function M(e) {
      return o("BusinessManagerGraphAPI.brands")
        .get(i.id)
        .object("business_user", e)
        .batched()
        .remove()
        .then(function () {
          return { id: e, success: !0, error: null };
        })
        .catch(function (t) {
          return { id: e, success: !1, error: r("getErrorSafe")(t) };
        });
    }
    function w(t, r, o, a, i) {
      (e || (e = n("Promise")))
        .all(t)
        .then(function (e) {
          var t = e
              .filter(function (e) {
                return !e.success;
              })
              .map(function (e) {
                return e.id;
              }),
            n = e
              .filter(function (e) {
                return e.success;
              })
              .map(function (e) {
                return e.id;
              });
          if (t.length > 0 && n.length === 0) {
            var l;
            ($(
              i,
              a,
              t,
              t,
              (l = e.filter(function (e) {
                return !e.success;
              })[0].error) != null
                ? l
                : void 0,
            ),
              o(t));
          } else if (t.length > 0 && n.length > 0) {
            var s;
            ($(
              i,
              a,
              t,
              t,
              (s = e.filter(function (e) {
                return !e.success;
              })[0].error) != null
                ? s
                : void 0,
            ),
              D(i, a, n, n),
              o(t),
              r());
          } else (D(i, a, n, n), r());
        })
        .catch(function (e) {});
    }
    function A(e, t) {
      (o("AssetConnectionDataActions.brands").onBulkRemovingConnectionsSuccess(
        r("AppConstants.brands").ASSET_TYPE.BRAND,
        e,
        r("AppConstants.brands").ASSET_TYPE.USER,
        t,
      ),
        o("ActiveContextActions.brands").navigateToAssetDetail(
          r("AppConstants.brands").ASSET_TYPE.USER,
        ));
    }
    function F(e, t, n) {
      o("AssetConnectionDataActions.brands").onBulkRemovingConnectionsFailure(
        r("AppConstants.brands").ASSET_TYPE.BRAND,
        e,
        r("AppConstants.brands").ASSET_TYPE.USER,
        t,
        n,
      );
    }
    ((l.updatePendingUser = d),
      (l.deleteBrandUser = m),
      (l.deleteBrandUsers = p),
      (l.deletePendingUser = _),
      (l.deleteUserBusiness = f),
      (l.updateBrandPermissionUser = g),
      (l.createBrandPermissionRequest = h),
      (l.onPendingUserCreateSuccess = y),
      (l.onPendingUserCreateFailure = C),
      (l.updateBrandPermissionRequest = b),
      (l.onConfirmAndDismissUpdate = v),
      (l.startUpdatePersona = S),
      (l.reloadOnBulkRemovingConnectionsSuccess = A),
      (l.reloadOnBulkRemovingConnectionsFailure = F));
  },
  98,
);
