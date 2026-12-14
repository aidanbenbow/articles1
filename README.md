Basic app using a custom canvas engine to load reports up to a database.

server => index.html > index.js > main.js (bootstrap = create engine, call engine mount method)

engine mount calls attach methods on modules:

command -> log
render -> set canvas, layout done message
scene -> creates root, emits added
layout => nodeadded message, runlayout

runlayout:
root measure => create root behav inst


2. Add FlexContainer behavior

Parent assigns child rects.

3. Change _layout

From:

_layout(node)

To:

_layout(node, rect)
4. Store final child rects centrally
_layoutById.set(id, rect)
Minimal Future API
measure(node, constraints)

layout(node, rect)

render(node)

That becomes a real UI engine foundation.


<!-- registerModule(module)   // Publish module contextExports
addModule(module)        // Register and track a module
mount()                  // Attach all modules
destroy()                // Detach all modules
on/off/emit()            // Event bus
dispatch()               // Command entry point
registerCommand()        // Command handler registration
applyTransaction()       // Atomic node-state updates -->

<!-- BaseEngine construction
  -> create command registry
  -> register core behaviors
  -> register core commands
  -> add behaviorRegistry to context
  -> instantiate modules
  -> initialize lifecycle modules -->

  <!-- constructed
  -> registered in engine context
  -> lifecycle init() called, if lifecycle module
  -> engine.mount()
  -> attach() called
  -> engine.destroy()
  -> detach() called -->

  <!-- /**
 * Generic engine runtime shared by application modules.
 *
 * This class should remain independent of lesson, article,
 * survey, layout, rendering, and reporting behavior.
 */
export class BaseEngine {

    /**
 * Application engine specialization.
 *
 * Registers framework behaviors and commands before constructing
 * modules supplied through the options.modules array.
 */
export class Engine extends BaseEngine {

    /**
 * Base lifecycle and integration contract for engine modules.
 *
 * Subclasses receive the engine instance and may publish public
 * APIs through contextExports().
 */
export class baseModule { -->