__d(
  "LexicalExtensionNodeSelectionExtension.dev",
  [
    "Lexical",
    "LexicalExtensionEditorStateExtension",
    "LexicalExtensionSignals",
    "LexicalExtensionWatchedSignal",
  ],
  function $module_LexicalExtensionNodeSelectionExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var EMPTY_SET = new Set();

    var NodeSelectionExtension = {
      build: function build(editor, config, state) {
        var editorStateStore = state.getDependency(
          require("LexicalExtensionEditorStateExtension").EditorStateExtension,
        ).output;
        var watchedNodeStore = require("LexicalExtensionSignals").signal({
          watchedNodeKeys: new Map(),
        });
        var selectedNodeKeys =
          require("LexicalExtensionWatchedSignal").watchedSignal(
            function () {
              return undefined;
            },
            function () {
              return require("LexicalExtensionSignals").effect(function () {
                var prevSelectedNodeKeys = selectedNodeKeys.peek();
                var watchedNodeKeys = watchedNodeStore.value.watchedNodeKeys;
                var nextSelectedNodeKeys;
                var didChange = false;
                editor.read(editorStateStore.value, function () {
                  var selection = require("Lexical").$getSelection();
                  if (selection) {
                    for (var _ref2 of watchedNodeKeys.entries()) {
                      var key = _ref2[0];
                      var listeners = _ref2[1];
                      if (listeners.size === 0) {
                        watchedNodeKeys["delete"](key);
                        continue;
                      }
                      var node = require("Lexical").$getNodeByKey(key);
                      var isSelected = (node && node.isSelected()) || false;
                      didChange =
                        didChange ||
                        isSelected !==
                          (prevSelectedNodeKeys
                            ? prevSelectedNodeKeys.has(key)
                            : false);
                      if (isSelected) {
                        nextSelectedNodeKeys =
                          nextSelectedNodeKeys || new Set();
                        nextSelectedNodeKeys.add(key);
                      }
                    }
                  }
                });
                if (
                  !(
                    !didChange &&
                    nextSelectedNodeKeys &&
                    prevSelectedNodeKeys &&
                    nextSelectedNodeKeys.size === prevSelectedNodeKeys.size
                  )
                ) {
                  selectedNodeKeys.value = nextSelectedNodeKeys;
                }
              });
            },
          );
        function watchNodeKey(key) {
          var watcher = require("LexicalExtensionSignals").computed(
            function () {
              return (selectedNodeKeys.value || EMPTY_SET).has(key);
            },
          );
          var _watchedNodeStore$pee = watchedNodeStore.peek(),
            watchedNodeKeys = _watchedNodeStore$pee.watchedNodeKeys;
          var listeners = watchedNodeKeys.get(key);
          var hadListener = listeners !== undefined;
          listeners = listeners || new Set();
          listeners.add(watcher);
          if (!hadListener) {
            watchedNodeKeys.set(key, listeners);
            watchedNodeStore.value = {
              watchedNodeKeys: watchedNodeKeys,
            };
          }
          return watcher;
        }
        return {
          watchNodeKey: watchNodeKey,
        };
      },
      dependencies: [
        require("LexicalExtensionEditorStateExtension").EditorStateExtension,
      ],
      name: "@lexical/extension/NodeSelection",
    };

    exports.NodeSelectionExtension = NodeSelectionExtension;
  },
  null,
);
