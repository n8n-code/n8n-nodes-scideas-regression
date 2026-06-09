import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "POST Regression API",
					"value": "POST Regression API",
					"action": "Returns regression analysis.",
					"description": "Returns regression analysis.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/regression/api"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /regression/api",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Regression API"
					]
				}
			}
		},
		{
			"displayName": "Convert Date To",
			"name": "convert_date_to",
			"type": "string",
			"default": "month",
			"description": "convert dates to either month (1-12) or week (1-52)",
			"routing": {
				"send": {
					"property": "convert_date_to",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Regression API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "json",
			"default": "[\n  \"25,female,30.2,0,yes,southwest,33900.65\",\n  \"19,female,20.6,0,no,southwest,1731.677\"\n]",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Regression API"
					]
				}
			}
		},
		{
			"displayName": "Ignore Variables",
			"name": "ignore_variables",
			"type": "json",
			"default": "[\n  \"VAT\",\n  \"post code\"\n]",
			"routing": {
				"send": {
					"property": "ignore_variables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Regression API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "abc123",
			"description": "api key",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Regression API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outcome Variable",
			"name": "outcome_variable",
			"type": "string",
			"default": "sales",
			"description": "name of the desired outcome variable",
			"routing": {
				"send": {
					"property": "outcome_variable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Regression API"
					]
				}
			}
		},
];
