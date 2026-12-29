
import { compileNode } from "../general/nodeComplier.js";
import { measureNode } from "./measureNode.js";

export function buildVerticalLayout({
    children = [],
    layout = {},
    context,
    parent
}) {
    const gap = layout.rowGap ?? layout.gap ?? 0;

    // Measure children before compiling them.
    const measurements = children.map(child =>
        measureNode(child, {
            ...context,
            parent,
            direction: "vertical"
        })
    );

    // If a child type cannot yet be measured, preserve the
    // existing sequential layout behaviour.
    if (measurements.some(
        (measurement, index) =>
            children[index].visible !== false &&
            measurement === null
    )) {
        return buildSequentialLayout({
            children,
            gap,
            context,
            parent
        });
    }

    const visibleMeasurements = measurements.filter(Boolean);

    const totalFlex = visibleMeasurements.reduce(
    (total, measurement) =>
        total + (measurement.flex ?? 0),
    0
);

    const totalNaturalHeight = visibleMeasurements.reduce(
        (total, measurement) =>
            total + measurement.layoutAdvance,
        0
    );

    const totalGaps = Math.max(
        0,
        visibleMeasurements.length - 1
    ) * gap;

    const canDistribute =
        Number.isFinite(context.availableHeight) &&
        totalFlex > 0;

    const remainingHeight = canDistribute
        ? Math.max(
            0,
            context.availableHeight -
            totalNaturalHeight -
            totalGaps
        )
        : 0;

    const nodes = [];
    let currentY = context.currentY;
    let hasChild = false;

    for (let i = 0; i < children.length; i++) {
        const child = children[i];
        const measurement = measurements[i];

        if (!measurement) continue;

        const childY = hasChild
            ? currentY + gap
            : currentY;

        const allocatedHeight =
            canDistribute && measurement.flex > 0
                ? measurement.layoutAdvance +
                    remainingHeight *
                    (measurement.flex / totalFlex)
                : null;

        const childConfig =
            allocatedHeight == null
                ? child
                : {
                    ...child,
                    height: allocatedHeight
                };

        const result = compileNode(childConfig, {
            ...context,
            parent,
            currentY: childY,
            contentX: context.contentX,
            contentWidth: context.contentWidth,
            direction: "vertical"
        });

        if (!result) continue;

        nodes.push(...(result.nodes ?? []));
        currentY = result.currentY;
        hasChild = true;
    }

    return {
        nodes,
        currentY
    };
}

function buildSequentialLayout({
    children,
    gap,
    context,
    parent
}) {
    const nodes = [];
    let currentY = context.currentY;
    let hasChild = false;

    for (const child of children) {
        const childY = hasChild
            ? currentY + gap
            : currentY;

        const result = compileNode(child, {
            ...context,
            parent,
            currentY: childY,
            contentX: context.contentX,
            contentWidth: context.contentWidth,
            direction: "vertical"
        });

        if (!result) continue;

        nodes.push(...(result.nodes ?? []));
        currentY = result.currentY;
        hasChild = true;
    }

    return {
        nodes,
        currentY
    };
}
