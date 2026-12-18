import { setupCanvas } from "../nodes/render/canvasManager.js"
import { resizeCanvas } from "../nodes/render/resizecanvas.js"

export class CanvasModule {
    constructor(engine) {
        this.engine = engine
        this.id = 'canvasModule'
        this.canvas = null
        this.ctx = null
        this._handleResize = this.handleResize.bind(this)
    }
    contextExports() {
        
    }
    attach() {
        const setup = setupCanvas()
        
        if (!setup) return
        const { ctx, canvas } = setup
        this.canvas = canvas
        this.ctx = ctx
        this.updateCanvasDimensions()
        window.addEventListener('resize', this._handleResize)

    }
    updateCanvasDimensions() {
        if (!this.canvas) return;

        this.ctx = resizeCanvas(
            this.canvas,
            window.innerWidth,
            window.innerHeight
        );

        this.engine.context.ctx = this.ctx;
        this.engine.context.canvas = this.canvas;
        this.engine.context.canvasWidth =
            this.canvas._logicalWidth;
        this.engine.context.canvasHeight =
            this.canvas._logicalHeight;
    }
    handleResize() {
        const previousWidth =
            this.engine.context.canvasWidth;
        const previousHeight =
            this.engine.context.canvasHeight;

        this.updateCanvasDimensions();

        const newWidth =
            this.engine.context.canvasWidth;
        const newHeight =
            this.engine.context.canvasHeight;

        // Don't rebuild if the logical size hasn't changed.
        if (
            previousWidth === newWidth &&
            previousHeight === newHeight
        ) {
            return;
        }

        // Rebuild the current screen using the new dimensions.
        this.engine.context
            .getLayoutManager()
            .layoutArticles();
    }
    detach() {
         window.removeEventListener(
            "resize",
            this._handleResize
        );
    }
    destroy() {
        this.detach()
    }
}