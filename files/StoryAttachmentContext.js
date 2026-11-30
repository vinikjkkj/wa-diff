__d(
  "StoryAttachmentContext",
  ["CometRelay", "StoryAttachmentContext_story.graphql", "react", "uuidv4"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.useContext,
      m = c.useMemo,
      p = u.createContext({
        postId: null,
        storyActor: null,
        storyMessage: null,
        videoPlayerSessionID: null,
      });
    function _(t) {
      var a = t.children,
        i = t.story,
        l = o("CometRelay").useFragment(
          e !== void 0 ? e : (e = n("StoryAttachmentContext_story.graphql")),
          i,
        ),
        s = m(
          function () {
            var e, t, n, o;
            return {
              postId: (e = l == null ? void 0 : l.post_id) != null ? e : null,
              storyActor:
                (t = l == null || (n = l.actors) == null ? void 0 : n[0]) !=
                null
                  ? t
                  : null,
              storyMessage:
                (o = l == null ? void 0 : l.message) != null ? o : null,
              videoPlayerSessionID: r("uuidv4")(),
            };
          },
          [l],
        );
      return u.jsx(p.Provider, { value: s, children: a });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f() {
      return d(p);
    }
    ((l.StoryAttachmentContextProvider = _), (l.useStoryAttachmentContext = f));
  },
  98,
);
