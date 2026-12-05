import type { WorkflowPayload } from "#app/features/workflow-hero/types";

import {
    Clipboard,
    DatabaseZap,
    FileText,
    Gauge,
    PackageCheck,
    PenLine,
    Wand2,
} from "lucide-vue-next";

/** Deferred canvas payload for the query tuning workflow. */
export const queryTuningPayload: WorkflowPayload = {
    connectors: [
        {
            x: 226,
            y: 114,
            width: 137,
            height: 223,
            viewBox: "0 0 137 223",
            diamond: "M6 210.038L12 216.038L6 222.038L0 216.038L6 210.038Z",
            line: "M6 216.038V27.3579C6 16.3122 14.9543 7.3579 26 7.3579H135.712",
            arrow: "M129.329 1L135.712 7.35817L129.329 13.7158",
            delay: "middle",
        },
        {
            x: 687,
            y: 168,
            width: 71,
            height: 15,
            viewBox: "0 0 71 15",
            diamond: "M6 1.35791L12 7.35791L6 13.3579L0 7.35791L6 1.35791Z",
            line: "M6 7.35791H70",
            arrow: "M63.4941 1L69.8768 7.35817L63.4944 13.7158",
            delay: "late",
        },
        {
            x: 1031,
            y: 229,
            width: 93,
            height: 112,
            viewBox: "0 0 93 112",
            diamond: "M6 0L12 6L6 12L0 6L6 0Z",
            line: "M6 6H64.792C75.8377 6 84.792 14.9543 84.792 26V110.695",
            arrow: "M91.1494 104.312L84.7912 110.695L78.4336 104.313",
            delay: "final",
        },
    ],
    steps: [
        {
            id: "content-input",
            label: "Input",
            labelIcon: PenLine,
            icon: DatabaseZap,
            title: "Slow query signal",
            description: "Postgres or MySQL performance data exposes high-impact query paths.",
            details: [
                { text: "pg_stat_statements or performance schema" },
                { text: "Repository migration format" },
            ],
            time: "Local-first",
            delay: "early",
            position: "left",
        },
        {
            id: "content-action",
            label: "Diagnose",
            labelIcon: Wand2,
            icon: Gauge,
            title: "Explain and fix",
            description:
                "horu.sh automates the latency work Gustavo did by hand at Aspire and proposes conservative fixes as pull requests.",
            details: [
                { text: "EXPLAIN before and after" },
                { text: "Index or migration draft" },
                { text: "Expected impact and rollback" },
            ],
            chip: "PR-gated",
            time: "Year 2 agent",
            delay: "middle",
            position: "center",
        },
        {
            id: "content-pending",
            label: "Review",
            labelIcon: Clipboard,
            icon: Clipboard,
            title: "Engineer approval",
            description:
                "The agent has no write access to production data. It proposes a change for an engineer to review and never applies it itself.",
            details: [{ text: "Read-only database credentials" }, { text: "GitHub/GitLab PR" }],
            time: "Human gate",
            action: "Review PR",
            delay: "late",
            position: "right",
        },
        {
            id: "content-output",
            label: "Output",
            labelIcon: FileText,
            icon: PackageCheck,
            title: "Measured improvement",
            description:
                "The PR carries query evidence, migration code, rollback notes, and audit log context.",
            details: [{ text: "Before/after plan evidence" }, { text: "Migration + rollback" }],
            time: "Reviewable",
            delay: "final",
            position: "mobile-only",
        },
    ],
};
