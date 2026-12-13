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
      var t = e.flight;
      if (t == null) return e.title;
      var n = [t.airline, t.price].filter(Boolean).join(" \xB7 ");
      return n !== "" ? n : e.title;
    }
    function f(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function g(e, t) {
      var n = f(o("WAWebHatchJsonReaders").readString(e, "type")),
        r =
          n === "connector" || n === "connector_reconnect"
            ? "CONNECT"
            : n === "connector_add_account"
              ? "ADD_ACCOUNT"
              : n === "connector_scope"
                ? "ADD_SCOPE"
                : null,
        a = o("WAWebHatchJsonReaders").readObject(e, "data"),
        i = f(o("WAWebHatchJsonReaders").readString(a, "connector_id")),
        l = f(o("WAWebHatchJsonReaders").readString(e, "title")),
        s = o("WAWebHatchUrl").toHttpsUrl(
          o("WAWebHatchJsonReaders").readString(a, "url"),
        );
      return n == null || r == null || i == null || l == null || s == null
        ? null
        : {
            __typename: "GenAIMuseConnectorActionCardPrimitive",
            account_id: f(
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
                ? f(o("WAWebHatchJsonReaders").readString(a, "scope_key"))
                : null,
            subtitle: f(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: l,
          };
    }
    function h(e, t) {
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
    function y(e, t) {
      var n,
        r,
        a = f(o("WAWebHatchJsonReaders").readString(e, "title")),
        i = o(
          "WAWebHatchSecureCredentialDecoder",
        ).readHatchSecureCredentialCaptureLink(
          o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(e, "data"),
            "url",
          ),
        ),
        l = function (t) {
          return f(i == null ? void 0 : i.get(t));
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
            ? [z("VERIFICATION_CODE", c, !0)]
            : [
                z("USERNAME", (n = l("username_label")) != null ? n : "", !1),
                z("PASSWORD", (r = l("password_label")) != null ? r : "", !0),
              ],
        host: u.hostname,
        page_url: s,
        request_id: t,
        status: "PENDING",
        subtitle: f(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        title: a,
      };
    }
    function C(e) {
      var t,
        n,
        r,
        a,
        i =
          (t = f(o("WAWebHatchJsonReaders").readString(e, "display_name"))) !=
          null
            ? t
            : f(o("WAWebHatchJsonReaders").readString(e, "name"));
      if (i == null) return null;
      var l =
          (n = f(o("WAWebHatchJsonReaders").readString(e, "space_slug"))) !=
          null
            ? n
            : f(o("WAWebHatchJsonReaders").readString(e, "slug")),
        s = d.has(
          (r =
            (a = f(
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
    function b(e) {
      var t = f(o("WAWebHatchJsonReaders").readString(e, "title")),
        n = o("WAWebHatchJsonReaders").readObject(e, "content"),
        r = v(o("WAWebHatchJsonReaders").readString(n, "type"));
      if (t == null || r == null) return null;
      var a =
          r === "briefing"
            ? o("WAWebHatchJsonReaders").readObject(n, "data")
            : null,
        i = f(o("WAWebHatchJsonReaders").readString(a, "artifact_slug"));
      return {
        artifactSlug:
          i != null ? o("WAWebHatchSpaceRoute").toHatchSpaceSlug(i) : null,
        byline: f(o("WAWebHatchJsonReaders").readString(e, "byline")),
        contentType: r,
        emoji: f(o("WAWebHatchJsonReaders").readString(e, "emoji")),
        heroPath: S(o("WAWebHatchJsonReaders").readObject(e, "body_preview")),
        path: f(o("WAWebHatchJsonReaders").readString(a, "path")),
        title: t,
      };
    }
    function v(e) {
      return e === "briefing"
        ? "briefing"
        : e === "relationship_brief"
          ? "relationship_brief"
          : null;
    }
    function S(e) {
      return o("WAWebHatchJsonReaders").readString(e, "type") === "Image"
        ? f(
            o("WAWebHatchJsonReaders").readString(
              o("WAWebHatchJsonReaders").readObject(e, "data"),
              "path",
            ),
          )
        : null;
    }
    function R(e) {
      var t,
        n,
        r,
        a = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(e),
        i = f(a == null ? void 0 : a.browserTaskID);
      if (a == null || i == null) return null;
      var l = o("WAWebHatchJsonReaders").readObject(e, "current_site"),
        s = f(a.displayStatus),
        u = f(a.status);
      return {
        __typename: "GenAIBrowserTaskPrimitive",
        activity_title: f(a.activityTitle),
        browser_task_id: i,
        current_site:
          l != null
            ? {
                __typename: "GenAIBrowserTaskSite",
                domain: f(a.siteDomain),
                page_title: f(a.pageTitle),
                url: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(l, "url"),
                ),
              }
            : null,
        preview_available: a.previewAvailable === !0,
        state: V(u, s),
        status: u != null ? u : "",
        status_label: s,
        title:
          (t =
            (n = f(a.title)) != null
              ? n
              : f(
                  o("WAWebHatchJsonReaders").readString(
                    o("WAWebHatchJsonReaders").readObject(e, "latest_tab"),
                    "title",
                  ),
                )) != null
            ? t
            : f(a.pageTitle),
        updated_at_ms: a.updatedAtMs,
        version: (r = a.version) != null ? r : 0,
      };
    }
    function L(e, t) {
      return o("WAWebHatchJsonReaders")
        .readObjects(e, "products")
        .flatMap(function (e) {
          var n,
            r,
            a,
            i,
            l =
              (n = f(o("WAWebHatchJsonReaders").readString(e, "name"))) != null
                ? n
                : f(o("WAWebHatchJsonReaders").readString(e, "product_name")),
            s = o("WAWebHatchUrl").toWebUrl(
              o("WAWebHatchJsonReaders").readString(e, "url"),
            );
          return l == null || s == null
            ? []
            : [
                {
                  brand:
                    (r =
                      (a = f(
                        o("WAWebHatchJsonReaders").readString(
                          e,
                          "retailer_name",
                        ),
                      )) != null
                        ? a
                        : f(
                            o("WAWebHatchJsonReaders").readString(
                              e,
                              "merchant",
                            ),
                          )) != null
                      ? r
                      : k(s),
                  imageUrl: E(
                    o("WAWebHatchJsonReaders").readString(e, "image_url"),
                    t,
                  ),
                  price:
                    (i = f(
                      o("WAWebHatchJsonReaders").readString(e, "sale_price"),
                    )) != null
                      ? i
                      : f(o("WAWebHatchJsonReaders").readString(e, "price")),
                  productUrl: s,
                  title: l,
                },
              ];
        });
    }
    function E(e, t) {
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        t.has(e)
        ? e
        : null;
    }
    function k(e) {
      return new URL(e).hostname.replace(/^www\./, "");
    }
    function I(e, t) {
      var n,
        r = o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(e, "url"),
        );
      return r == null
        ? null
        : {
            description: f(
              o("WAWebHatchJsonReaders").readString(e, "description"),
            ),
            imageUrl: W(o("WAWebHatchJsonReaders").readString(e, "image_url")),
            siteName: f(o("WAWebHatchJsonReaders").readString(e, "site_name")),
            title:
              (n = f(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
                ? n
                : G(t, r),
            url: r,
          };
    }
    function T(t, n) {
      var r = o("WAWebHatchJsonReaders").readObject(t, "typed_data"),
        a = o("WAWebHatchJsonReaders").readObjects(r, "elements").filter(x);
      if (
        o("WAWebHatchJsonReaders").readNumber(r, "schema_version") !== s ||
        !a.every($)
      )
        return null;
      var i = a
        .map(function (e) {
          return N(e, n);
        })
        .filter(Boolean);
      return i.length > 0 && i.length <= e ? { places: i } : null;
    }
    function D(e) {
      var t,
        n,
        r = (n = o("WAWebHatchJsonReaders")).readString(e, "invitation_url"),
        a = f(n.readString(e, "button_label")),
        i = f(n.readString(e, "title")),
        l = f(n.readString(e, "body"));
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
        (t = f(o("WAWebHatchJsonReaders").readString(e, "share_text"))) != null
          ? t
          : r;
      return A(r, s)
        ? { body: l, buttonLabel: a, shareText: s, title: i }
        : null;
    }
    function x(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "kind");
      return t === "rich_place" || t === "marker";
    }
    function $(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "coordinate");
      return (
        P(o("WAWebHatchJsonReaders").readNumber(t, "latitude"), u) &&
        P(o("WAWebHatchJsonReaders").readNumber(t, "longitude"), c) &&
        (o("WAWebHatchJsonReaders").readString(e, "kind") === "marker" ||
          w(o("WAWebHatchJsonReaders").readString(e, "name")) != null)
      );
    }
    function P(e, t) {
      return e != null && Math.abs(e) <= t;
    }
    function N(e, t) {
      var n,
        r = (n = o("WAWebHatchJsonReaders")).readObject(e, "coordinate"),
        a = n.readNumber(r, "latitude"),
        i = n.readNumber(r, "longitude"),
        l = n.readString(e, "kind") === "rich_place",
        s = w(n.readString(e, l ? "name" : "title"));
      return a == null || i == null || s == null
        ? null
        : {
            category: l
              ? w(o("WAWebHatchJsonReaders").readString(e, "category"))
              : null,
            description: w(
              o("WAWebHatchJsonReaders").readString(
                e,
                l ? "description" : "subtitle",
              ),
            ),
            imageUrl: M(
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
    function M(e, t) {
      var n;
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        ((n = t.get(e)) == null ? void 0 : n.url) === e
        ? e
        : null;
    }
    function w(e) {
      return f(
        e != null
          ? o("WAWebHatchJarvisMarkdownText").getPlainTextFromJarvisMarkdown(e)
          : null,
      );
    }
    function A(e, t) {
      var n = o("WALinkify").findLinks(t);
      return n.length === 1 && n[0].url === e;
    }
    function F(e) {
      var t = o("WAWebHatchJsonReaders")
        .readObjects(e, "items")
        .map(B)
        .filter(Boolean);
      return t.length === 0
        ? null
        : {
            rows: t,
            subtitle: f(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: f(o("WAWebHatchJsonReaders").readString(e, "title")),
          };
    }
    function O(e) {
      return e.flatMap(function (e) {
        var t = f(o("WAWebHatchJsonReaders").readString(e, "label"));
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
    function B(e) {
      var t = f(o("WAWebHatchJsonReaders").readString(e, "title"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readString(e, "type"),
        r = o("WAWebHatchJsonReaders").readObject(e, "data");
      return {
        body: f(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        flight:
          n === "flight"
            ? q(o("WAWebHatchJsonReaders").readObject(r, "flight_data"))
            : null,
        imageUrl: W(o("WAWebHatchJsonReaders").readString(e, "image_url")),
        linkUrl:
          n === "link"
            ? o("WAWebHatchUrl").toWebUrl(
                o("WAWebHatchJsonReaders").readString(r, "url"),
              )
            : null,
        metaText: f(o("WAWebHatchJsonReaders").readString(e, "tertiary_title")),
        title: t,
      };
    }
    function W(e) {
      return e != null && o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e)
        ? e
        : o("WAWebHatchUrl").toWebUrl(e);
    }
    function q(e) {
      if (e == null) return null;
      var t = o("WAWebHatchJsonReaders").readObject(e, "bags");
      return {
        airline: f(o("WAWebHatchJsonReaders").readString(e, "airline")),
        bookingMessage: f(
          o("WAWebHatchJsonReaders").readString(e, "response_message"),
        ),
        bookingTitle: f(o("WAWebHatchJsonReaders").readString(e, "cta_text")),
        carryOnBags: o("WAWebHatchJsonReaders").readNumber(t, "carry_on"),
        checkedBags: o("WAWebHatchJsonReaders").readNumber(t, "checked"),
        detailsUrl: o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(e, "flight_link"),
        ),
        isChangeable: U(o("WAWebHatchJsonReaders").readString(e, "changeable")),
        isRefundable: U(o("WAWebHatchJsonReaders").readString(e, "refundable")),
        legs: o("WAWebHatchJsonReaders")
          .readObjects(e, "slices")
          .map(function (e) {
            var t;
            return {
              arriveTime: f(
                (t = o("WAWebHatchJsonReaders")).readString(
                  t.readObject(e, "arrive"),
                  "short_timestamp_string",
                ),
              ),
              cabin: f(t.readString(e, "cabin")),
              departTime: f(
                t.readString(
                  t.readObject(e, "depart"),
                  "short_timestamp_string",
                ),
              ),
              duration: f(t.readString(e, "duration")),
              from: f(t.readString(e, "from")),
              stops: t.readNumber(e, "stops"),
              to: f(t.readString(e, "to")),
            };
          }),
        price: f(o("WAWebHatchJsonReaders").readString(e, "price")),
      };
    }
    function U(e) {
      return e === "yes" ? !0 : e === "no" ? !1 : null;
    }
    function V(e, t) {
      var n = H(t);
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
          })(H(e));
    }
    function H(e) {
      return (e != null ? e : "").toLowerCase().replace(/[- ]/g, "_");
    }
    function G(e, t) {
      var n = e.trim(),
        r = "](" + t + ")";
      if (!n.startsWith("[") || !n.endsWith(r)) return null;
      var o = n.slice(1, -r.length).trim();
      return o === "" || o === t || o.includes("](") ? null : o;
    }
    function z(e, t, n) {
      return {
        __typename: "GenAISecureCredentialField",
        is_secret: n,
        label: t,
        name: e,
      };
    }
    ((l.hatchJarvisListRowTitle = _),
      (l.text = f),
      (l.connectorCard = g),
      (l.connectorCardForRow = h),
      (l.secureCredential = y),
      (l.spaceCard = C),
      (l.letter = b),
      (l.browserTask = R),
      (l.productCards = L),
      (l.siteName = k),
      (l.linkCard = I),
      (l.localMap = T),
      (l.pairingLauncher = D),
      (l.list = F),
      (l.actionButtons = O));
  },
  98,
);
