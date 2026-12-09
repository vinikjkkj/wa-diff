__d(
  "WAWebOrgJoinGraphQL",
  [
    "WALogger",
    "WAWebGraphQLServerError",
    "WAWebOrgJoinGraphQLCheckDisplayNameQuery.graphql",
    "WAWebOrgJoinGraphQLCheckEmailQuery.graphql",
    "WAWebOrgJoinGraphQLInvitePreviewQuery.graphql",
    "WAWebOrgJoinGraphQLJoinMutation.graphql",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
      h =
        e !== void 0
          ? e
          : (e = n("WAWebOrgJoinGraphQLInvitePreviewQuery.graphql")),
      y =
        s !== void 0
          ? s
          : (s = n("WAWebOrgJoinGraphQLCheckEmailQuery.graphql")),
      C =
        u !== void 0
          ? u
          : (u = n("WAWebOrgJoinGraphQLCheckDisplayNameQuery.graphql")),
      b = c !== void 0 ? c : (c = n("WAWebOrgJoinGraphQLJoinMutation.graphql"));
    async function v(e) {
      var t, n, r, a, i, l, s, u;
      try {
        u = await o("WAWebRelayClient").fetchQuery(h, { linkToken: e }, g);
      } catch (e) {
        return (k("xwa_org_invite_link_preview", e), { status: "failed" });
      }
      var c = (t = u) == null ? void 0 : t.xwa_org_invite_link_preview,
        m = c == null ? void 0 : c.org_preview,
        p = m == null ? void 0 : m.name;
      return (c == null ? void 0 : c.status) !== "SUCCESS" ||
        m == null ||
        p == null
        ? (E(
            "xwa_org_invite_link_preview",
            c == null ? void 0 : c.error_reason,
          ),
          (c == null ? void 0 : c.error_reason) ===
            "NOT_FOUND_OR_UNAVAILABLE" ||
          (c == null ? void 0 : c.error_reason) === "INVITE_EXPIRED"
            ? { status: "not_found" }
            : { status: "failed" })
        : (o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[org-join] xwa_org_invite_link_preview ok member=",
                "",
              ])),
            String(c.org_id != null),
          ),
          {
            memberOrgId: (n = c.org_id) != null ? n : null,
            preview: {
              description: (r = m.description) != null ? r : null,
              iconUrl: (a = m.icon_url) != null ? a : null,
              memberCount: (i = m.member_count) != null ? i : 0,
              memberTagName: (l = m.member_tag_name) != null ? l : null,
              memberTagOptions: (s = m.member_tag_options) != null ? s : [],
              name: p,
            },
            status: "found",
          });
    }
    async function S(e, t) {
      var n, r;
      try {
        r = await o("WAWebRelayClient").fetchQuery(
          y,
          { email: t, linkToken: e },
          g,
        );
      } catch (e) {
        return (k("xwa_org_check_email_eligibility", e), "failed");
      }
      var a = (n = r) == null ? void 0 : n.xwa_org_check_email_eligibility;
      return (a == null ? void 0 : a.status) === "SUCCESS"
        ? "invited"
        : (E(
            "xwa_org_check_email_eligibility",
            a == null ? void 0 : a.error_reason,
          ),
          (function (e) {
            return e === "EMAIL_NOT_INVITED"
              ? "not_invited"
              : e === "INVITE_EXPIRED"
                ? "expired"
                : e === "NOT_FOUND_OR_UNAVAILABLE"
                  ? "unavailable"
                  : "failed";
          })(a == null ? void 0 : a.error_reason));
    }
    async function R(e) {
      var t, n, r;
      try {
        r = await o("WAWebRelayClient").fetchQuery(C, { displayName: e }, g);
      } catch (e) {
        return (k("xwa_org_check_display_name", e), { status: "failed" });
      }
      var a = (t = r) == null ? void 0 : t.xwa_org_check_display_name;
      return (a == null ? void 0 : a.status) === "SUCCESS" &&
        a.normalized_name != null
        ? { normalizedName: a.normalized_name, status: "valid" }
        : (a == null ? void 0 : a.error_reason) !== "INVALID_DISPLAY_NAME"
          ? (E(
              "xwa_org_check_display_name",
              a == null ? void 0 : a.error_reason,
            ),
            { status: "failed" })
          : (o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-join] xwa_org_check_display_name refused: ",
                  "",
                ])),
              (n = a.refusal_reason) != null ? n : "none",
            ),
            {
              refusal:
                a.refusal_reason === "EMOJI"
                  ? "emoji"
                  : a.refusal_reason === "SYMBOL"
                    ? "symbol"
                    : a.refusal_reason === "TOO_LONG"
                      ? "too_long"
                      : a.refusal_reason === "LEADING_AT"
                        ? "leading_at"
                        : a.refusal_reason === "NO_LETTER"
                          ? "no_letter"
                          : a.refusal_reason === "STYLED_TEXT"
                            ? "styled_text"
                            : "other",
              status: "refused",
            });
    }
    async function L(e) {
      var t, n;
      try {
        n = await o("WAWebRelayClient").commitMutation(
          b,
          {
            input: {
              email: e.email,
              link_token: e.linkToken,
              member_tag: e.memberTag,
              org_display_last_name: e.lastName,
              org_display_name: e.firstName,
            },
          },
          { environmentType: "whatsapp_web" },
        );
      } catch (e) {
        return (k("xwa_org_join", e), { error: "failed", status: "error" });
      }
      var r = (t = n) == null ? void 0 : t.xwa_org_join;
      return (r == null ? void 0 : r.status) === "SUCCESS" && r.org_id != null
        ? (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[org-join] xwa_org_join ok",
              ])),
          ),
          { orgId: r.org_id, status: "joined" })
        : (E("xwa_org_join", r == null ? void 0 : r.error_reason),
          {
            error: (function (e) {
              return e === "NOT_AUTHORIZED"
                ? "not_authorized"
                : e === "NOT_FOUND_OR_UNAVAILABLE"
                  ? "unavailable"
                  : e === "EMAIL_NOT_VERIFIED"
                    ? "email_not_verified"
                    : e === "NO_USERNAME"
                      ? "no_username"
                      : e === "INVALID_NAME"
                        ? "invalid_name"
                        : e === "INVALID_MEMBER_TAG"
                          ? "invalid_member_tag"
                          : "failed";
            })(r == null ? void 0 : r.error_reason),
            status: "error",
          });
    }
    function E(e, t) {
      o("WALogger").WARN(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "[org-join] ",
            " refused: ",
            "",
          ])),
        e,
        t != null ? t : "no_payload",
      );
    }
    function k(e, t) {
      var n =
        t instanceof o("WAWebGraphQLServerError").GraphQLServerError
          ? "codes=" +
            t.source.errors
              .map(function (e) {
                var t = e.code;
                return t;
              })
              .join(",")
          : "non_server_error";
      o("WALogger")
        .WARN(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[org-join] ",
              " request failed: ",
              "",
            ])),
          e,
          n,
        )
        .sendLogs("org-join-request-failed");
    }
    ((l.fetchOrgInvitePreview = v),
      (l.checkOrgInviteEmail = S),
      (l.checkOrgDisplayName = R),
      (l.joinOrg = L));
  },
  98,
);
