import { h } from "vue";
import type { FunctionalComponent, SVGAttributes } from "vue";

type IconProps = SVGAttributes & { class?: string };

function icon(paths: string[]): FunctionalComponent<IconProps> {
    return (props) =>
        h(
            "svg",
            {
                ...props,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": 2,
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
            },
            paths.map((d) => h("path", { d })),
        );
}

export const DollarMinimalistic = icon([
    "M12 3v18",
    "M16 7.5c-.9-.9-2.3-1.5-4-1.5-2.2 0-4 1.1-4 3s1.8 2.6 4 3 4 .9 4 3-1.8 3-4 3c-1.7 0-3.1-.6-4-1.5",
]);

export const Card = icon([
    "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z",
    "M2 10h20",
    "M6 15h4",
]);

export const BillList = icon([
    "M7 4h10a2 2 0 0 1 2 2v14l-3-2-2 2-2-2-2 2-2-2-3 2V6a2 2 0 0 1 2-2Z",
    "M9 8h6",
    "M9 12h6",
    "M9 16h4",
]);

export const HamburgerMenu = icon(["M4 6h16", "M4 12h16", "M4 18h16"]);
