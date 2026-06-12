import type { INodeProperties } from 'n8n-workflow';

export const jodDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Jod"
					]
				}
			},
			"options": [
				{
					"name": "GET Jod Categories",
					"value": "GET Jod Categories",
					"action": "GET Jod Categories",
					"description": "Gets a list of `Joke of the Day` Categories.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/jod/categories"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /jod/categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Jod"
					],
					"operation": [
						"GET Jod Categories"
					]
				}
			}
		},
];
