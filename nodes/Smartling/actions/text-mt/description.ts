import type { INodeProperties } from "n8n-workflow";

export const textMtDescription: INodeProperties[] = [
    {
        displayName: "Source Locale Name or ID",
        name: "sourceLocale",
        type: "options",
        typeOptions: {
            loadOptionsMethod: "getMtSourceLocales"
        },
        default: "",
        description: "The language code of the text to be translated (e.g., \"en\" for English). Select \"Auto-Detect\" to detect the source language automatically. Choose from the list, or specify an ID using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>.",
        displayOptions: {
            show: {
                resource: ["machineTranslation"],
                operation: ["translateText"]
            }
        }
    },
    {
        displayName: "Target Locale Name or ID",
        name: "targetLocale",
        type: "options",
        typeOptions: {
            loadOptionsMethod: "getMtTargetLocales"
        },
        default: "",
        required: true,
        description: "The language code to which the text will be translated (e.g., \"es\" for Spanish). Choose from the list, or specify an ID using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>.",
        displayOptions: {
            show: {
                resource: ["machineTranslation"],
                operation: ["translateText"]
            }
        }
    },
    {
        displayName: "Text to Translate",
        name: "sourceText",
        type: "string",
        typeOptions: {
            rows: 4
        },
        default: "",
        required: true,
        description: "Text to translate. For multiple strings, separate with newlines.",
        displayOptions: {
            show: {
                resource: ["machineTranslation"],
                operation: ["translateText"]
            }
        }
    }
];
