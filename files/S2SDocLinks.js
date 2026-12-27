__d(
  "S2SDocLinks",
  [
    "fbt",
    "ConstUriUtils",
    "URI",
    "XDeveloperDocumentationControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C = "us-central1",
      b = s._(/*BTDS*/ ""),
      v = new (y || (y = r("URI")))("https://www.facebook.com").setPath(
        "/business/help/1179210765468894?id=1205376682832142",
      ),
      S = new y("https://www.facebook.com").setPath(
        "/business/help/2041148702652965",
      ),
      R =
        (e =
          (u = r("XDeveloperDocumentationControllerRouteBuilder")
            .buildUri({
              path1: "marketing-api",
              path2: "businessmanager",
              path3: "systemuser",
            })
            .qualifyDomain(
              o("ConstUriUtils").getUri("https://developers.facebook.com/"),
            )) == null
            ? void 0
            : u.toString()) != null
          ? e
          : "",
      L =
        (c =
          (d = r("XDeveloperDocumentationControllerRouteBuilder")
            .buildUri({ path1: "apps" })
            .qualifyDomain(
              o("ConstUriUtils").getUri("https://developers.facebook.com/"),
            )) == null
            ? void 0
            : d.toString()) != null
          ? c
          : "",
      E = s._(/*BTDS*/ ""),
      k =
        (m =
          (p = r("XDeveloperDocumentationControllerRouteBuilder")
            .buildUri({
              path1: "marketing-api",
              path2: "facebook-pixel",
              path3: "server-side-api",
            })
            .qualifyDomain(
              o("ConstUriUtils").getUri("https://developers.facebook.com/"),
            )) == null
            ? void 0
            : p.toString()) != null
          ? m
          : "",
      I =
        (_ =
          (f = r("XDeveloperDocumentationControllerRouteBuilder")
            .buildUri({
              path1: "marketing-api",
              path2: "facebook-pixel",
              path3: "server-side-api",
            })
            .setFragment("facebook_app")) == null ||
          (f = f.qualifyDomain(
            o("ConstUriUtils").getUri("https://developers.facebook.com/"),
          )) == null
            ? void 0
            : f.toString()) != null
          ? _
          : "",
      T =
        (g =
          (h = r("XDeveloperDocumentationControllerRouteBuilder")
            .buildUri({
              path1: "marketing-api",
              path2: "facebook-pixel",
              path3: "server-side-api",
            })
            .setFragment("access-token")) == null ||
          (h = h.qualifyDomain(
            o("ConstUriUtils").getUri("https://developers.facebook.com/"),
          )) == null
            ? void 0
            : h.toString()) != null
          ? g
          : "";
    ((l.DEFAULT_GCP_REGION = C),
      (l.LEARN_MORE_TEXT = b),
      (l.PI_HELP_DOC_URI = v),
      (l.SSAPI_HELP_DOC_URI = S),
      (l.SYSTEM_USER_LINK_URI = R),
      (l.APP_DOC_LINK_URI = L),
      (l.CREATE_NEW_APP_HEADER_TEXT = E),
      (l.S2S_DOC_LINK_URI = k),
      (l.S2S_DOC_APP_LINK_URI = I),
      (l.S2S_TOKEN_DOC_LINK_URI = T));
  },
  226,
);
