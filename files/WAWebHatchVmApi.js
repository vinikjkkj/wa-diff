__d(
  "WAWebHatchVmApi",
  ["WAWebHatchOAuthCallbackClient", "WAWebHatchVmTransport", "cr:23103"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e4,
      s = 3e4,
      u = 3e4,
      c = 400,
      d = "already exists; set replace_existing=true",
      m = "custom_connector_name_taken",
      p = "VM rejected the request",
      _ = /^VM returned HTTP \d+$/;
    function f(e) {
      return e === p || _.test(e);
    }
    var g = {
        detail: "Scheduled task ID is invalid",
        kind: "Failure",
        reason: "TRANSPORT",
      },
      h = { detail: "Approval ID is invalid", kind: "Failure" },
      y = {
        detail: "Peer image ID is invalid",
        kind: "Failure",
        reason: "TRANSPORT",
      };
    function C(e) {
      return e != null && typeof e == "object" && !Array.isArray(e);
    }
    function b(e, t, n, r) {
      var o = r === void 0 ? {} : { errorCode: r };
      return n === void 0
        ? babelHelpers.extends({}, o, {
            detail: e,
            kind: "Rejected",
            statusCode: t,
          })
        : babelHelpers.extends({}, o, {
            detail: e,
            kind: "Rejected",
            statusCode: t,
            value: n,
          });
    }
    var v = (function () {
      function t(e) {
        this.$1 = e;
      }
      var r = t.prototype;
      return (
        (r.activityPage = function (t, n, r) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.ACTIVITY_PAGE(t, n),
            babelHelpers.extends({}, r, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.activityGoalSteps = function (t, n, r, a) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.ACTIVITY_GOAL_STEPS(t, n, r),
            babelHelpers.extends({}, a, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.activityGoalStepReport = function (t, n, r, a) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.ACTIVITY_GOAL_STEP_REPORT(
              t,
              n,
              r,
            ),
            babelHelpers.extends({}, a, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.openActivitySubscription = function (t, n) {
          return this.$1.openStream(
            {
              accept: "application/x-ndjson",
              body: L({ capabilities: [].concat(t) }),
              method: "POST",
              path: o("WAWebHatchVmTransport").JarvisPaths.ACTIVITY_SUBSCRIBE,
            },
            n,
          );
        }),
        (r.openDataExport = function (t) {
          return this.$1.openStream(
            {
              accept: "application/zip",
              body: new Uint8Array(0),
              method: "POST",
              path: o("WAWebHatchVmTransport").JarvisPaths.DATA_EXPORT,
            },
            t,
          );
        }),
        (r.scheduledTasks = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.SCHEDULED_TASKS,
            babelHelpers.extends({}, t, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.deleteScheduledTask = function (t, n) {
          var e = o("WAWebHatchVmTransport").JarvisPaths.SCHEDULED_TASK(t);
          return e == null
            ? Promise.resolve(g)
            : this.request(
                "DELETE",
                e,
                babelHelpers.extends({}, n, {
                  allowEmptySuccess: !0,
                  responseShape: "flat-or-envelope",
                }),
              );
        }),
        (r.scheduledTaskRuns = function (t, n, r) {
          var e = o("WAWebHatchVmTransport").JarvisPaths.SCHEDULED_TASK_RUNS(
            t,
            n,
          );
          return e == null
            ? Promise.resolve(g)
            : this.request(
                "GET",
                e,
                babelHelpers.extends({}, r, {
                  responseShape: "flat-or-envelope",
                }),
              );
        }),
        (r.approvalDetail = function (t, n) {
          var e = o("WAWebHatchVmTransport").JarvisPaths.APPROVAL_DETAIL(t);
          return e == null
            ? Promise.resolve(h)
            : this.request(
                "GET",
                e,
                babelHelpers.extends({}, n, { service: "sentinel" }),
              );
        }),
        (r.approvalHistory = function (t, n, r) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.APPROVALS_HISTORY(t, n),
            babelHelpers.extends({}, r, { service: "sentinel" }),
          );
        }),
        (r.artifacts = function () {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.ARTIFACTS_LIST,
          );
        }),
        (r.browserTaskSnapshot = function (t, n) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.BROWSER_TASK_SNAPSHOT(t),
            n,
          );
        }),
        (r.computerContext = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.COMPUTER_CONTEXT,
            t,
          );
        }),
        (r.computerScreenshot = async function (n, r) {
          var t,
            o = await this.$1.send({
              method: "GET",
              path: n,
              timeoutMs: (t = r == null ? void 0 : r.timeoutMs) != null ? t : e,
            });
          e: {
            var a = o;
            if (
              ((typeof a == "object" && a !== null) ||
                typeof a == "function") &&
              a.kind === "failure" &&
              "detail" in a &&
              "reason" in a
            ) {
              var i = a.detail,
                l = a.reason;
              return { detail: i, kind: "Failure", reason: l };
            }
            if (
              ((typeof a == "object" && a !== null) ||
                typeof a == "function") &&
              a.kind === "rejected" &&
              "detail" in a
            ) {
              var s = a.detail;
              return { detail: s, kind: "Rejected" };
            }
            if (
              ((typeof a == "object" && a !== null) ||
                typeof a == "function") &&
              a.kind === "unreadable" &&
              "detail" in a
            ) {
              var u = a.detail;
              return { detail: u, kind: "Unreadable" };
            }
            if (
              ((typeof a == "object" && a !== null) ||
                typeof a == "function") &&
              a.kind === "response" &&
              "body" in a &&
              "statusCode" in a
            ) {
              var c = a.body,
                d = a.statusCode;
              return d < 200 || d >= 300
                ? b("VM returned HTTP " + d, d)
                : { kind: "Ok", value: c };
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                a,
            );
          }
        }),
        (r.peerImage = function (t, n, r, a) {
          var e = o("WAWebHatchVmTransport").JarvisPaths.PEERS_IMAGE(t, n, r);
          return e == null ? Promise.resolve(y) : this.computerScreenshot(e, a);
        }),
        (r.peerConnectIntroImage = function (t, n) {
          return this.computerScreenshot(
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECT_INTRO_IMAGE(t),
            n,
          );
        }),
        (r.registerCapabilities = function (t) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CLIENT_REGISTER_CAPABILITIES,
            { body: L(t), responseShape: "flat-or-envelope" },
          );
        }),
        (r.connectors = function (t, n) {
          return (
            t === void 0 && (t = []),
            this.request(
              "GET",
              o("WAWebHatchVmTransport").JarvisPaths.CONNECTORS_LIST_SUPPORTING(
                t,
              ),
              n,
            )
          );
        }),
        (r.connectorsHomepage = function (t, n) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTORS_HOMEPAGE(t),
            n,
          );
        }),
        (r.categoryConnectors = function (t, n, r, a) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTORS_LIST_CATEGORY(
              t,
              n,
              r,
            ),
            a,
          );
        }),
        (r.connectedConnectors = function (t, n, r) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTORS_LIST_CONNECTED(
              t,
              n,
            ),
            r,
          );
        }),
        (r.settingsConnectors = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTORS_LIST_SETTINGS,
            t,
          );
        }),
        (r.connector = function (t, n) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_GET(t),
            n,
          );
        }),
        (r.connectorPermissions = function (t, n) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_PERMISSIONS(t),
            n,
          );
        }),
        (r.connectorSetPermissions = function (t, n) {
          return this.request(
            "PATCH",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_POLICY(t),
            { body: L({ connector: t, methods: n }), service: "sentinel" },
          );
        }),
        (r.connectorResetPermissions = function (t) {
          return this.request(
            "DELETE",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_POLICY(t),
            {
              body: L({ reason: "settings_permissions_connector_reset" }),
              service: "sentinel",
            },
          );
        }),
        (r.permissions = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS,
            babelHelpers.extends({}, t, { service: "sentinel" }),
          );
        }),
        (r.permissionSettings = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_SETTINGS,
            babelHelpers.extends({}, t, { service: "sentinel" }),
          );
        }),
        (r.permissionSetSettings = function (t) {
          return this.request(
            "PATCH",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_SETTINGS,
            { body: L(t), service: "sentinel" },
          );
        }),
        (r.activePermissions = function (t, n) {
          return this.request(
            "GET",
            t,
            babelHelpers.extends({}, n, { service: "sentinel" }),
          );
        }),
        (r.permissionInventory = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_INVENTORY,
            babelHelpers.extends({}, t, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.scopedPermissions = function (t, n, r, a) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_SCOPE(t, n, r),
            babelHelpers.extends({}, a, { service: "sentinel" }),
          );
        }),
        (r.scopedPermissionSetMode = function (t, n, r) {
          return this.request(
            "PATCH",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_SCOPE(t, n),
            { body: L(r), service: "sentinel" },
          );
        }),
        (r.activePermissionSetMode = function (t) {
          return this.request(
            "PATCH",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_ACTIVE,
            { body: L(t), service: "sentinel" },
          );
        }),
        (r.permissionRevoke = function (t, n) {
          return (
            n === void 0 && (n = "manage_approvals_revoke"),
            this.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_REVOKE,
              {
                body: L(
                  babelHelpers.extends({}, t, { actor: "web", reason: n }),
                ),
                service: "sentinel",
              },
            )
          );
        }),
        (r.permissionsReset = function () {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_RESET,
            {
              body: L({ reason: "settings_permissions_reset" }),
              service: "sentinel",
            },
          );
        }),
        (r.walletPreference = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.WALLET_PREFERENCE(t),
            { responseShape: "flat-or-envelope", service: "daemon" },
          );
        }),
        (r.walletPreferenceSave = function (t) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.WALLET_PREFERENCE_SAVE,
            {
              body: L(t),
              responseShape: "flat-or-envelope",
              service: "daemon",
            },
          );
        }),
        (r.connectorScopeLink = function (t, n, r) {
          var e = o(
            "WAWebHatchOAuthCallbackClient",
          ).getHatchOAuthCallbackClient();
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_SCOPE_LINK(t, n),
            {
              body: L(
                babelHelpers.extends(
                  {},
                  e == null ? {} : { callback_client: e },
                  R(r),
                ),
              ),
            },
          );
        }),
        (r.connectorConnectInfo = function (t, n, r) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_CONNECT_INFO(
              t,
              n,
              o("WAWebHatchOAuthCallbackClient").getHatchOAuthCallbackClient(),
            ),
            babelHelpers.extends({}, r, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.foaAccounts = function (t, n) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.FOA_ACCOUNTS(t),
            babelHelpers.extends({}, n, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.foaAuthCallback = function (t, n, r) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.FOA_AUTH_CALLBACK,
            babelHelpers.extends({}, r, {
              body: L({ account_ids: Array.from(new Set(n)), provider: t }),
              service: "authd",
            }),
          );
        }),
        (r.apiKeyAuthCallback = function (t, n, r, a) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.API_KEY_AUTH_CALLBACK,
            babelHelpers.extends({}, a, {
              body: L(
                r == null
                  ? { key: n, provider: t }
                  : { key: n, provider: t, session_id: r },
              ),
              service: "authd",
            }),
          );
        }),
        (r.consentAuthCallback = function (t, n, r) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CONSENT_AUTH_CALLBACK,
            babelHelpers.extends({}, r, {
              allowEmptySuccess: !0,
              body: L(
                n == null ? { provider: t } : { provider: t, session_id: n },
              ),
              responseShape: "flat-or-envelope",
            }),
          );
        }),
        (r.connectorConnect = function (t, n, r) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_CONNECT(t),
            babelHelpers.extends({}, r, {
              body: L(n == null ? {} : { session_id: n }),
              responseShape: "flat-or-envelope",
            }),
          );
        }),
        (r.connectorDisconnect = function (t, n) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_DISCONNECT(t),
            { body: L(n == null ? {} : { session_id: n }) },
          );
        }),
        (r.peerInviteOpen = function (t, n, r) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPEN,
            babelHelpers.extends({}, r, {
              body: L(babelHelpers.extends({ invitation_url: t }, R(n))),
              responseShape: "flat-or-envelope",
            }),
          );
        }),
        (r.peerInviteAccept = function (t, n, r) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_ACCEPT,
            babelHelpers.extends({}, r, {
              body: L(babelHelpers.extends({ fragment: t }, R(n))),
              responseShape: "flat-or-envelope",
            }),
          );
        }),
        (r.peerContacts = function (t, n, r) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACTS(t, n),
            babelHelpers.extends({}, r, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.chats = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CHATS_LIST,
            t,
          );
        }),
        (r.chatMessage = function (t, n, r) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CHATS_MESSAGE(t, n),
            babelHelpers.extends({}, r, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.chatHistory = function (t, n, r, a) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CHATS_HISTORY(t, n, r),
            babelHelpers.extends({}, a, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.circles = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CIRCLES,
            babelHelpers.extends({}, t, { responseShape: "flat-or-envelope" }),
          );
        }),
        (r.circleMemberAvatar = function (t, n, r) {
          var e = o("WAWebHatchVmTransport").JarvisPaths.CIRCLE_MEMBER_AVATAR(
            t,
            n,
          );
          return e == null ? Promise.resolve(y) : this.computerScreenshot(e, r);
        }),
        (r.openChatSubscription = function (t, n) {
          return this.$1.openStream(
            {
              accept: "application/x-ndjson",
              body: L({ chat_id: t }),
              method: "POST",
              path: o("WAWebHatchVmTransport").JarvisPaths.CHATS_SUBSCRIBE,
            },
            n,
          );
        }),
        (r.oauthCallback = function (t) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.OAUTH_CALLBACK,
            {
              body: L(babelHelpers.extends({ auth_intent: "connect" }, t)),
              responseShape: "flat-or-envelope",
              service: "authd",
            },
          );
        }),
        (r.credentialCatalog = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CREDENTIALS_CATALOG(t),
            { service: "authd", timeoutMs: u },
          );
        }),
        (r.credentialDetails = function (t) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CREDENTIALS_CATALOG_DETAILS(
              t,
            ),
            { service: "authd", timeoutMs: u },
          );
        }),
        (r.credentialCapture = function (t) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CREDENTIALS_CAPTURE,
            { body: L(t), service: "authd", timeoutMs: u },
          );
        }),
        (r.credentialUpdate = function (t) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CREDENTIALS_CATALOG_UPDATE,
            { body: L(t), service: "authd", timeoutMs: u },
          );
        }),
        (r.credentialDelete = function (t) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CREDENTIALS_CATALOG_DELETE,
            {
              body: L({ credential_type: "browser", id: t }),
              service: "authd",
              timeoutMs: u,
            },
          );
        }),
        (r.customConnectorRegister = async function (t) {
          var e = await this.exchange(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CUSTOM_CONNECTORS_REGISTER,
            { body: L(t), service: "authd", timeoutMs: u },
          );
          return S(e)
            ? b("custom connector name already registered", c, void 0, m)
            : E(e, "authd", "service-default", !1);
        }),
        (r.customConnectorList = function () {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CUSTOM_CONNECTORS_LIST,
            { body: L({}), service: "authd", timeoutMs: u },
          );
        }),
        (r.connectorAccounts = function (t, n) {
          return this.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_ACCOUNTS(t),
            n,
          );
        }),
        (r.connectorAccountsLink = function (t, n) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_ACCOUNTS_LINK(
              t,
              o("WAWebHatchOAuthCallbackClient").getHatchOAuthCallbackClient(),
              n,
            ),
            { body: L({}) },
          );
        }),
        (r.connectorAccountUnlink = function (t, n) {
          return this.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.CONNECTOR_ACCOUNT_UNLINK(
              t,
              n,
            ),
            { body: L({}) },
          );
        }),
        (r.openEventSubscription = function (t, n, r) {
          return (
            r === void 0 && (r = {}),
            this.$1.openStream(
              {
                accept: "application/x-ndjson",
                body: L(r),
                method: "POST",
                path: t,
              },
              n,
            )
          );
        }),
        (r.browserTaskPost = function (t, n, r) {
          return this.$1.send({
            body: r === void 0 ? void 0 : L(r),
            method: "POST",
            path: o("WAWebHatchVmTransport").JarvisPaths.BROWSER_TASK(t, n),
            timeoutMs: s,
          });
        }),
        (r.openBrowserTaskAttach = function (t, n) {
          return this.$1.openStream(
            {
              method: "POST",
              path: o("WAWebHatchVmTransport").JarvisPaths.BROWSER_TASK(
                t,
                "websockify?mode=attach",
              ),
            },
            n,
          );
        }),
        (r.request = async function (t, n, r) {
          var e,
            o,
            a = await this.exchange(t, n, r);
          return E(
            a,
            (e = r == null ? void 0 : r.service) != null ? e : "daemon",
            (o = r == null ? void 0 : r.responseShape) != null
              ? o
              : "service-default",
            (r == null ? void 0 : r.allowEmptySuccess) === !0,
          );
        }),
        (r.exchange = function (r, o, a) {
          var t,
            i = (t = a == null ? void 0 : a.timeoutMs) != null ? t : e,
            l = {
              body: a == null ? void 0 : a.body,
              method: r,
              path: o,
              service: a == null ? void 0 : a.service,
              timeoutMs: i,
            };
          if (!Number.isFinite(i) || i <= 0) {
            var s = {
              detail: "VM request timeout is invalid",
              kind: "failure",
              reason: "TRANSPORT",
            };
            return (
              n("cr:23103") == null || n("cr:23103").recordUnsent(l, s),
              Promise.resolve(s)
            );
          }
          return this.$1.send(l);
        }),
        t
      );
    })();
    function S(e) {
      return (
        e.kind === "response" &&
        e.statusCode === c &&
        new TextDecoder().decode(e.body).includes(d)
      );
    }
    function R(e) {
      return e != null ? { session_id: e } : {};
    }
    function L(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    function E(e, t, n, r) {
      e: {
        var o = e;
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.kind === "failure" &&
          "detail" in o &&
          "reason" in o
        ) {
          var a = o.detail,
            i = o.reason;
          return { detail: a, kind: "Failure", reason: i };
        }
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.kind === "rejected" &&
          "detail" in o
        ) {
          var l = o.detail;
          return { detail: l, kind: "Rejected" };
        }
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.kind === "unreadable" &&
          "detail" in o
        ) {
          var s = o.detail;
          return { detail: s, kind: "Unreadable" };
        }
        if (
          ((typeof o == "object" && o !== null) || typeof o == "function") &&
          o.kind === "response" &&
          "body" in o &&
          "statusCode" in o
        ) {
          var u = o.body,
            c = o.statusCode;
          return k(u, c, t, n, r);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            o,
        );
      }
    }
    function k(e, t, n, r, o) {
      var a = t < 200 || t >= 300,
        i = n !== "daemon";
      if (T(e, a, i, o)) return { kind: "Ok", value: null };
      var l;
      try {
        l = JSON.parse(new TextDecoder().decode(e));
      } catch (e) {
        return a
          ? b("VM returned HTTP " + t, t)
          : { detail: "VM returned malformed JSON", kind: "Unreadable" };
      }
      var s = i || r === "flat-or-envelope",
        u = s ? l : void 0;
      return D(l, i, r) ? x(l, t, u) : I(u, t, a);
    }
    function I(e, t, n) {
      return n
        ? b("VM returned HTTP " + t, t, e, N(e != null ? e : null))
        : e === void 0
          ? { detail: "VM returned an invalid envelope", kind: "Unreadable" }
          : { kind: "Ok", value: e };
    }
    function T(e, t, n, r) {
      return !t && e.length === 0 && (n || r);
    }
    function D(e, t, n) {
      var r;
      return (t && n !== "flat-or-envelope") ||
        !C(e) ||
        typeof e.ok != "boolean"
        ? !1
        : e.ok === !1 ||
            n === "service-default" ||
            e.result !== void 0 ||
            typeof e.error == "string" ||
            C((r = e.error) != null ? r : null);
    }
    function x(e, t, n) {
      if (e.ok !== !0) {
        var r;
        return b(P((r = e.error) != null ? r : null), t, $(e, n), N(e));
      }
      return t < 200 || t >= 300
        ? b("VM returned HTTP " + t, t, e.result)
        : e.result === void 0
          ? { detail: "VM envelope omitted result", kind: "Unreadable" }
          : { kind: "Ok", value: e.result };
    }
    function $(e, t) {
      return e.result === void 0 && e.error === void 0 ? t : e.result;
    }
    function P(e) {
      if (typeof e == "string") return e;
      var t = C(e) ? e.message : null;
      return typeof t == "string" ? t : p;
    }
    function N(e) {
      var t;
      if (C(e)) {
        var n = (t = e.error) != null ? t : null,
          r = C(n) ? n.code : null,
          o = typeof r == "string" && r !== "" ? r : e.code;
        return typeof o == "string" && o !== "" ? o : void 0;
      }
    }
    ((l.CUSTOM_CONNECTOR_NAME_TAKEN = m),
      (l.VM_REJECTED_DETAIL = p),
      (l.isVmPlaceholderDetail = f),
      (l.WAWebHatchVmApi = v));
  },
  98,
);
