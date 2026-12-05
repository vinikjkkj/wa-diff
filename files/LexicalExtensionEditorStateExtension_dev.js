__d(
  "LexicalExtensionEditorStateExtension.dev",
  ["LexicalExtensionWatchedSignal"],
  function $module_LexicalExtensionEditorStateExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var EditorStateExtension = {
      build: function build(editor) {
        return require("LexicalExtensionWatchedSignal").watchedSignal(
          function () {
            return editor.getEditorState();
          },
          function (editorStateSignal) {
            return editor.registerUpdateListener(function (payload) {
              editorStateSignal.value = payload.editorState;
            });
          },
        );
      },
      name: "@lexical/extension/EditorState",
    };

    exports.EditorStateExtension = EditorStateExtension;
  },
  null,
);
