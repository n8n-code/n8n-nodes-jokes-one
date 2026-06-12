import type { INodeProperties } from 'n8n-workflow';

export const jokeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Joke"
					]
				}
			},
			"options": [
				{
					"name": "GET Joke Random",
					"value": "GET Joke Random",
					"action": "GET Joke Random",
					"description": "Gets a `Random Joke`. When you are in a hurry this is what you call to get a random famous joke.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/joke/random"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /joke/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Joke"
					],
					"operation": [
						"GET Joke Random"
					]
				}
			}
		},
];
