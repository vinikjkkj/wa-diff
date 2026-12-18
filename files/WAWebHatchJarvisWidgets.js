__d(
  "WAWebHatchJarvisWidgets",
  [
    "WALinkify",
    "WAWebHatchApiKeyGating",
    "WAWebHatchBrowserTask",
    "WAWebHatchJarvisMarkdownText",
    "WAWebHatchJarvisMedia",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerInviteUrl",
    "WAWebHatchSecureCredentialDecoder",
    "WAWebHatchSpaceRoute",
    "WAWebHatchUrl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 35,
      s = 1,
      u = 85.05112878,
      c = 180,
      d = new Set(["building", "failed", "pending"]),
      m = 1,
      p = "share";
    function _(e) {
      var t = e.rows.length === 1 ? e.rows[0].flight : null;
      return t != null &&
        ((t.bookingTitle != null && t.bookingMessage != null) ||
          t.detailsUrl != null)
        ? t
        : null;
    }
    function f(e) {
      var t = e.flight;
      if (t == null) return e.title;
      var n = [t.airline, t.price].filter(Boolean).join(" \xB7 ");
      return n !== "" ? n : e.title;
    }
    function g(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function h(e, t) {
      var n = g(o("WAWebHatchJsonReaders").readString(e, "type")),
        r =
          n === "connector" || n === "connector_reconnect"
            ? "CONNECT"
            : n === "connector_add_account"
              ? "ADD_ACCOUNT"
              : n === "connector_scope"
                ? "ADD_SCOPE"
                : null,
        a = o("WAWebHatchJsonReaders").readObject(e, "data"),
        i = g(o("WAWebHatchJsonReaders").readString(a, "connector_id")),
        l = g(o("WAWebHatchJsonReaders").readString(e, "title")),
        s = o("WAWebHatchUrl").toHttpsUrl(
          o("WAWebHatchJsonReaders").readString(a, "url"),
        );
      return n == null || r == null || i == null || l == null || s == null
        ? null
        : {
            __typename: "GenAIMuseConnectorActionCardPrimitive",
            account_id: g(
              o("WAWebHatchJsonReaders").readString(a, "account_id"),
            ),
            action: r,
            action_url: s,
            card_id: t != null ? t : n + "/" + i,
            connector_id: i,
            image_url: o("WAWebHatchUrl").toHttpsUrl(
              o("WAWebHatchJsonReaders").readString(e, "image_url"),
            ),
            scope_key:
              r === "ADD_SCOPE"
                ? g(o("WAWebHatchJsonReaders").readString(a, "scope_key"))
                : null,
            subtitle: g(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: l,
          };
    }
    function y(e, t) {
      var n = o("WAWebHatchUrl").getHatchConnectLinkConnectorId(e.linkUrl);
      return e.linkUrl == null ||
        n == null ||
        e.flight != null ||
        (o("WAWebHatchUrl").isHatchApiKeyConnectLink(e.linkUrl) &&
          !o("WAWebHatchApiKeyGating").isHatchApiKeyConnectEnabled())
        ? null
        : {
            __typename: "GenAIMuseConnectorActionCardPrimitive",
            action: "CONNECT",
            action_url: e.linkUrl,
            card_id: (t != null ? t : "list") + "/" + n,
            connector_id: n,
            image_url: o("WAWebHatchUrl").toWebUrl(e.imageUrl),
            subtitle: e.body,
            title: e.title,
          };
    }
    function C(e, t) {
      var n,
        r,
        a = g(o("WAWebHatchJsonReaders").readString(e, "title")),
        i = o(
          "WAWebHatchSecureCredentialDecoder",
        ).readHatchSecureCredentialCaptureLink(
          o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(e, "data"),
            "url",
          ),
        ),
        l = function (t) {
          return g(i == null ? void 0 : i.get(t));
        },
        s = o("WAWebHatchUrl").toHttpsUrl(l("page_url"));
      if (
        o("WAWebHatchJsonReaders").readString(e, "type") !==
          "credentials_vault" ||
        t == null ||
        a == null ||
        s == null
      )
        return null;
      var u = new URL(s),
        c = l("verification_code_label");
      return {
        __typename: "GenAISecureCredentialRequestPrimitive",
        capture_kind: c != null ? "VERIFICATION_CODE" : "SIGN_IN",
        fields:
          c != null
            ? [j("VERIFICATION_CODE", c, !0)]
            : [
                j("USERNAME", (n = l("username_label")) != null ? n : "", !1),
                j("PASSWORD", (r = l("password_label")) != null ? r : "", !0),
              ],
        host: u.hostname,
        page_url: s,
        request_id: t,
        status: "PENDING",
        subtitle: g(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        title: a,
      };
    }
    function b(e) {
      var t,
        n,
        r,
        a,
        i =
          (t = g(o("WAWebHatchJsonReaders").readString(e, "display_name"))) !=
          null
            ? t
            : g(o("WAWebHatchJsonReaders").readString(e, "name"));
      if (i == null) return null;
      var l =
          (n = g(o("WAWebHatchJsonReaders").readString(e, "space_slug"))) !=
          null
            ? n
            : g(o("WAWebHatchJsonReaders").readString(e, "slug")),
        s = d.has(
          (r =
            (a = g(
              o("WAWebHatchJsonReaders").readString(e, "construction_status"),
            )) == null
              ? void 0
              : a.toLowerCase()) != null
            ? r
            : "",
        );
      return {
        __typename: "GenAISpaceCardPrimitive",
        artifact_ref: l != null ? l : i,
        can_open: l != null && !s,
        display_name: i,
        slug: l,
        source: "LOCAL",
        status: s ? "CONSTRUCTING" : "READY",
      };
    }
    function v(e) {
      var t = g(o("WAWebHatchJsonReaders").readString(e, "title")),
        n = o("WAWebHatchJsonReaders").readObject(e, "content"),
        r = S(o("WAWebHatchJsonReaders").readString(n, "type"));
      if (t == null || r == null) return null;
      var a =
          r === "briefing"
            ? o("WAWebHatchJsonReaders").readObject(n, "data")
            : null,
        i = g(o("WAWebHatchJsonReaders").readString(a, "artifact_slug"));
      return {
        artifactSlug:
          i != null ? o("WAWebHatchSpaceRoute").toHatchSpaceSlug(i) : null,
        byline: g(o("WAWebHatchJsonReaders").readString(e, "byline")),
        contentType: r,
        emoji: g(o("WAWebHatchJsonReaders").readString(e, "emoji")),
        heroPath: R(o("WAWebHatchJsonReaders").readObject(e, "body_preview")),
        path: g(o("WAWebHatchJsonReaders").readString(a, "path")),
        title: t,
      };
    }
    function S(e) {
      return e === "briefing"
        ? "briefing"
        : e === "relationship_brief"
          ? "relationship_brief"
          : null;
    }
    function R(e) {
      return o("WAWebHatchJsonReaders").readString(e, "type") === "Image"
        ? g(
            o("WAWebHatchJsonReaders").readString(
              o("WAWebHatchJsonReaders").readObject(e, "data"),
              "path",
            ),
          )
        : null;
    }
    function L(e) {
      var t,
        n,
        r,
        a = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(e),
        i = g(a == null ? void 0 : a.browserTaskID);
      if (a == null || i == null) return null;
      var l = o("WAWebHatchJsonReaders").readObject(e, "current_site"),
        s = g(a.displayStatus),
        u = g(a.status);
      return {
        __typename: "GenAIBrowserTaskPrimitive",
        activity_title: g(a.activityTitle),
        browser_task_id: i,
        current_site:
          l != null
            ? {
                __typename: "GenAIBrowserTaskSite",
                domain: g(a.siteDomain),
                page_title: g(a.pageTitle),
                url: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(l, "url"),
                ),
              }
            : null,
        preview_available: a.previewAvailable === !0,
        state: H(u, s),
        status: u != null ? u : "",
        status_label: s,
        title:
          (t =
            (n = g(a.title)) != null
              ? n
              : g(
                  o("WAWebHatchJsonReaders").readString(
                    o("WAWebHatchJsonReaders").readObject(e, "latest_tab"),
                    "title",
                  ),
                )) != null
            ? t
            : g(a.pageTitle),
        updated_at_ms: a.updatedAtMs,
        version: (r = a.version) != null ? r : 0,
      };
    }
    function E(e, t) {
      return o("WAWebHatchJsonReaders")
        .readObjects(e, "products")
        .flatMap(function (e) {
          var n,
            r,
            a,
            i,
            l =
              (n = g(o("WAWebHatchJsonReaders").readString(e, "name"))) != null
                ? n
                : g(o("WAWebHatchJsonReaders").readString(e, "product_name")),
            s = o("WAWebHatchUrl").toWebUrl(
              o("WAWebHatchJsonReaders").readString(e, "url"),
            );
          return l == null || s == null
            ? []
            : [
                {
                  brand:
                    (r =
                      (a = g(
                        o("WAWebHatchJsonReaders").readString(
                          e,
                          "retailer_name",
                        ),
                      )) != null
                        ? a
                        : g(
                            o("WAWebHatchJsonReaders").readString(
                              e,
                              "merchant",
                            ),
                          )) != null
                      ? r
                      : I(s),
                  imageUrl: k(
                    o("WAWebHatchJsonReaders").readString(e, "image_url"),
                    t,
                  ),
                  price:
                    (i = g(
                      o("WAWebHatchJsonReaders").readString(e, "sale_price"),
                    )) != null
                      ? i
                      : g(o("WAWebHatchJsonReaders").readString(e, "price")),
                  productUrl: s,
                  title: l,
                },
              ];
        });
    }
    function k(e, t) {
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        t.has(e)
        ? e
        : null;
    }
    function I(e) {
      return new URL(e).hostname.replace(/^www\./, "");
    }
    function T(e, t) {
      var n,
        r = o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(e, "url"),
        );
      return r == null
        ? null
        : {
            description: g(
              o("WAWebHatchJsonReaders").readString(e, "description"),
            ),
            imageUrl: q(o("WAWebHatchJsonReaders").readString(e, "image_url")),
            siteName: g(o("WAWebHatchJsonReaders").readString(e, "site_name")),
            title:
              (n = g(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
                ? n
                : z(t, r),
            url: r,
          };
    }
    function D(t, n) {
      var r = o("WAWebHatchJsonReaders").readObject(t, "typed_data"),
        a = o("WAWebHatchJsonReaders").readObjects(r, "elements").filter($);
      if (
        o("WAWebHatchJsonReaders").readNumber(r, "schema_version") !== s ||
        !a.every(P)
      )
        return null;
      var i = a
        .map(function (e) {
          return M(e, n);
        })
        .filter(Boolean);
      return i.length > 0 && i.length <= e ? { places: i } : null;
    }
    function x(e) {
      var t,
        n,
        r = (n = o("WAWebHatchJsonReaders")).readString(e, "invitation_url"),
        a = g(n.readString(e, "button_label")),
        i = g(n.readString(e, "title")),
        l = g(n.readString(e, "body"));
      if (
        o("WAWebHatchJsonReaders").readNumber(e, "version") !== m ||
        o("WAWebHatchJsonReaders").readString(e, "action") !== p ||
        r == null ||
        !o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(r) ||
        a == null ||
        (i == null && l == null)
      )
        return null;
      var s =
        (t = g(o("WAWebHatchJsonReaders").readString(e, "share_text"))) != null
          ? t
          : r;
      return F(r, s)
        ? { body: l, buttonLabel: a, shareText: s, title: i }
        : null;
    }
    function $(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "kind");
      return t === "rich_place" || t === "marker";
    }
    function P(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "coordinate");
      return (
        N(o("WAWebHatchJsonReaders").readNumber(t, "latitude"), u) &&
        N(o("WAWebHatchJsonReaders").readNumber(t, "longitude"), c) &&
        (o("WAWebHatchJsonReaders").readString(e, "kind") === "marker" ||
          A(o("WAWebHatchJsonReaders").readString(e, "name")) != null)
      );
    }
    function N(e, t) {
      return e != null && Math.abs(e) <= t;
    }
    function M(e, t) {
      var n,
        r = (n = o("WAWebHatchJsonReaders")).readObject(e, "coordinate"),
        a = n.readNumber(r, "latitude"),
        i = n.readNumber(r, "longitude"),
        l = n.readString(e, "kind") === "rich_place",
        s = A(n.readString(e, l ? "name" : "title"));
      return a == null || i == null || s == null
        ? null
        : {
            category: l
              ? A(o("WAWebHatchJsonReaders").readString(e, "category"))
              : null,
            description: A(
              o("WAWebHatchJsonReaders").readString(
                e,
                l ? "description" : "subtitle",
              ),
            ),
            imageUrl: w(
              o("WAWebHatchJsonReaders").readString(
                e,
                l ? "photo_url" : "background_image_url",
              ),
              t,
            ),
            lat: a,
            lng: i,
            name: s,
          };
    }
    function w(e, t) {
      var n;
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        ((n = t.get(e)) == null ? void 0 : n.url) === e
        ? e
        : null;
    }
    function A(e) {
      return g(
        e != null
          ? o("WAWebHatchJarvisMarkdownText").getPlainTextFromJarvisMarkdown(e)
          : null,
      );
    }
    function F(e, t) {
      var n = o("WALinkify").findLinks(t);
      return n.length === 1 && n[0].url === e;
    }
    function O(e) {
      var t = o("WAWebHatchJsonReaders")
        .readObjects(e, "items")
        .map(W)
        .filter(Boolean);
      return t.length === 0
        ? null
        : {
            rows: t,
            subtitle: g(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: g(o("WAWebHatchJsonReaders").readString(e, "title")),
          };
    }
    function B(e) {
      return e.flatMap(function (e) {
        var t = g(o("WAWebHatchJsonReaders").readString(e, "label"));
        return t != null
          ? [
              {
                isDisabled:
                  o("WAWebHatchJsonReaders").readBool(e, "disabled") === !0,
                label: t,
                url: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(e, "url"),
                ),
              },
            ]
          : [];
      });
    }
    function W(e) {
      var t = g(o("WAWebHatchJsonReaders").readString(e, "title"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readString(e, "type"),
        r = o("WAWebHatchJsonReaders").readObject(e, "data");
      return {
        body: g(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        flight:
          n === "flight"
            ? U(o("WAWebHatchJsonReaders").readObject(r, "flight_data"))
            : null,
        imageUrl: q(o("WAWebHatchJsonReaders").readString(e, "image_url")),
        linkUrl:
          n === "link"
            ? o("WAWebHatchUrl").toWebUrl(
                o("WAWebHatchJsonReaders").readString(r, "url"),
              )
            : null,
        metaText: g(o("WAWebHatchJsonReaders").readString(e, "tertiary_title")),
        title: t,
      };
    }
    function q(e) {
      return e != null && o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e)
        ? e
        : o("WAWebHatchUrl").toWebUrl(e);
    }
    function U(e) {
      if (e == null) return null;
      var t = o("WAWebHatchJsonReaders").readObject(e, "bags");
      return {
        airline: g(o("WAWebHatchJsonReaders").readString(e, "airline")),
        bookingMessage: g(
          o("WAWebHatchJsonReaders").readString(e, "response_message"),
        ),
        bookingTitle: g(o("WAWebHatchJsonReaders").readString(e, "cta_text")),
        carryOnBags: o("WAWebHatchJsonReaders").readNumber(t, "carry_on"),
        checkedBags: o("WAWebHatchJsonReaders").readNumber(t, "checked"),
        detailsUrl: o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(e, "flight_link"),
        ),
        isChangeable: V(o("WAWebHatchJsonReaders").readString(e, "changeable")),
        isRefundable: V(o("WAWebHatchJsonReaders").readString(e, "refundable")),
        legs: o("WAWebHatchJsonReaders")
          .readObjects(e, "slices")
          .map(function (e) {
            var t;
            return {
              arriveTime: g(
                (t = o("WAWebHatchJsonReaders")).readString(
                  t.readObject(e, "arrive"),
                  "short_timestamp_string",
                ),
              ),
              cabin: g(t.readString(e, "cabin")),
              departTime: g(
                t.readString(
                  t.readObject(e, "depart"),
                  "short_timestamp_string",
                ),
              ),
              duration: g(t.readString(e, "duration")),
              from: g(t.readString(e, "from")),
              stops: t.readNumber(e, "stops"),
              to: g(t.readString(e, "to")),
            };
          }),
        price: g(o("WAWebHatchJsonReaders").readString(e, "price")),
      };
    }
    function V(e) {
      return e === "yes" ? !0 : e === "no" ? !1 : null;
    }
    function H(e, t) {
      var n = G(t);
      return n === "starting"
        ? "STARTING"
        : (function (e) {
            return e === "queued"
              ? "QUEUED"
              : e === "starting"
                ? "STARTING"
                : e === "awaiting_user_input"
                  ? "WAITING"
                  : e === "needs_user"
                    ? "NEEDS_USER"
                    : e === "user_controlled"
                      ? "PAUSED"
                      : e === "completed"
                        ? "COMPLETED"
                        : e === "failed"
                          ? "FAILED"
                          : e === "superseded"
                            ? n === "needs_you"
                              ? "NEEDS_USER"
                              : "STOPPED"
                            : "WORKING";
          })(G(e));
    }
    function G(e) {
      return (e != null ? e : "").toLowerCase().replace(/[- ]/g, "_");
    }
    function z(e, t) {
      var n = e.trim(),
        r = "](" + t + ")";
      if (!n.startsWith("[") || !n.endsWith(r)) return null;
      var o = n.slice(1, -r.length).trim();
      return o === "" || o === t || o.includes("](") ? null : o;
    }
    function j(e, t, n) {
      return {
        __typename: "GenAISecureCredentialField",
        is_secret: n,
        label: t,
        name: e,
      };
    }
    ((l.hatchJarvisSoleFlight = _),
      (l.hatchJarvisListRowTitle = f),
      (l.text = g),
      (l.connectorCard = h),
      (l.connectorCardForRow = y),
      (l.secureCredential = C),
      (l.spaceCard = b),
      (l.letter = v),
      (l.browserTask = L),
      (l.productCards = E),
      (l.siteName = I),
      (l.linkCard = T),
      (l.localMap = D),
      (l.pairingLauncher = x),
      (l.list = O),
      (l.actionButtons = B));
  },
  98,
);
