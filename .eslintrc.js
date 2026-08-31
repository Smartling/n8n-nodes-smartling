module.exports = {
	root: true,
	parser: "@typescript-eslint/parser",
	parserOptions: {
		project: ["./tsconfig.json"],
		sourceType: "module",
		extraFileExtensions: [".json"],
	},
	ignorePatterns: [".eslintrc.js", "**/*.js", "**/node_modules/**", "**/dist/**", "**/*.spec.ts", "test/**"],
	overrides: [
		{
			files: ["package.json"],
			plugins: ["eslint-plugin-n8n-nodes-base"],
			extends: ["plugin:n8n-nodes-base/community"],
		},
		{
			files: ["./credentials/**/*.ts"],
			plugins: ["eslint-plugin-n8n-nodes-base"],
			extends: ["plugin:n8n-nodes-base/credentials"],
			rules: {
				"n8n-nodes-base/cred-class-field-documentation-url-missing": "off",
				"n8n-nodes-base/cred-class-field-documentation-url-miscased": "off",
			},
		},
		{
			files: ["./nodes/**/*.ts"],
			plugins: ["eslint-plugin-n8n-nodes-base"],
			extends: ["plugin:n8n-nodes-base/nodes"],
			rules: {
				"n8n-nodes-base/node-execute-block-missing-continue-on-fail": "off",
				"n8n-nodes-base/node-resource-description-filename-against-convention": "off",
				"n8n-nodes-base/node-param-fixed-collection-type-unsorted-items": "off",
				// Inputs and outputs can be enum instead of string "main" (required by
				// @n8n/community-nodes/node-connection-type-literal in the publish scan)
				"n8n-nodes-base/node-class-description-inputs-wrong-regular-node": "off",
				"n8n-nodes-base/node-class-description-outputs-wrong": "off",
			},
		},
	],
};
