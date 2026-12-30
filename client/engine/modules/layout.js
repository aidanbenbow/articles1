

import { getResponsiveLayout } from "../constants/layoutConstants.js"
import { NodeQuery } from "./nodeQuery.js"
import { ReportLayoutFeature } from "./reportLayoutFeature.js"

import { ScrollManager } from "./scroll.js"
import { ScrollController } from "./scrollController.js"


export class Layout {
    constructor(engine) {
        this.engine = engine
        this.id = 'layout'
        this.nodes = this.engine.context.nodes
        this.responsiveMetrics = null
        this.nodeQuery = new NodeQuery(this.nodes)
        this.layoutNodes = new Map()
        this.width = null
        this.height = null
        this._unsubscribe = []
        this.reportFeature = new ReportLayoutFeature(this)
        
        this.viewState = {
            view: 'list',
                selectedArticleId: null,
        }

        this.scroll = new ScrollManager(this)

        this.scrollController = new ScrollController(
            {
                getCanvas: () => this.engine.context.canvas,
                onDelta: (delta) => {
                    this.scroll.scrollBy(-delta)
                 
                    this.engine.emit('layoutChanged', { layout: this.layoutNodes })
                }
            }
        )
      
    }
 
    contextExports() {
        return {
            getLayout: () => this.layoutNodes,
            getLayoutManager: () => this,
            applyReportFilter: this.reportFeature.applyFilter.bind(this.reportFeature),
           incrementArticleViews: this.incrementArticleViews.bind(this),
            scrollBy: this.scroll.scrollBy.bind(this.scroll),
            setScroll: this.scroll.setScroll.bind(this.scroll),
            getScroll: () => this.scroll.scrollY,
           getViewport: this.getViewPort.bind(this),
           resetScroll: this.scroll.reset.bind(this.scroll),
           getNode: (nodeId) => this.getNode(nodeId),
           getResponsiveMetrics: this.getResponsiveMetrics.bind(this)
        }
    }
    attach() {
      this.init()
this.scrollController.attach()
this._unsubscribe.push(() => this.scrollController.detach())

      this._unsubscribe.push(this.engine.on('articlesDataReady', () => this.init()))
    }
    getResponsiveMetrics() {
        const { canvasWidth, canvasHeight } = this.engine.context;

    if (
        !this.responsiveMetrics ||
        this.responsiveMetrics.screenWidth !== canvasWidth ||
        this.responsiveMetrics.screenHeight !== canvasHeight
    ) {
        this.responsiveMetrics = getResponsiveLayout(
            canvasWidth,
            canvasHeight
        );
    }

    return this.responsiveMetrics;
    }
    getNode(nodeId) {
    const findNode = (node) => {
        if (!node) return null;

        if (node.id === nodeId) {
            return node;
        }

        if (node.children) {
            const children = Array.isArray(node.children)
                ? node.children
                : Object.values(node.children).flat();

            for (const child of children) {
                const found = findNode(child);

                if (found) return found;
            }
        }

        return null;
    };

    for (const node of this.layoutNodes.values()) {
        const found = findNode(node);

        if (found) return found;
    }

    return null;
}
    
getViewPort() {
   
    return this.scroll.getViewport()
}

    init() {
       setTimeout(() => { 
      this.width = this.engine.context.canvasWidth
      this.height = this.engine.context.canvasHeight
      this.layoutArticles()
       }, 0)
    }
    layoutArticles() {
        this.width = this.engine.context.canvasWidth;
    this.height = this.engine.context.canvasHeight;
this.engine.context.getArticleLayoutFeature().layoutArticles()
    }

computeScrollBounds(rects) {
    let maxBottom = 0

    for (const rect of rects.values()) {
        const bottom = rect.worldY + rect.height
        if (bottom > maxBottom) {
            maxBottom = bottom
        }
    }

    this.scroll.updateBounds(maxBottom)
}
measureText(text, font) {
    const ctx = this.engine.context.ctx
    ctx.font = font
    const metrics = ctx.measureText(text)
    return {
        width: metrics.width,
        height: metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
    }
}
async incrementArticleViews(articleId) {
    
    if (!articleId) return;

    try {
       
        await fetch(`/api/articles/${articleId}/views`, {
            method: 'POST'
        });
    } catch (err) {
        console.error('Failed to increment article views', err);
    }
}


}

